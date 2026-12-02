/**
 * ERP 双向同步 · A+方案 后端模拟实现（内存态）
 *
 * 规则 ⑬ direct SSOT：直收通道永远在线，作为主通道与兜底
 * 规则 ⑭ ERP 双向：与小亚通 ERP 双向 Webhook 同步；关 ERP 零迁移
 *
 * 实现要点：
 * 1. direct 通道恒为可用（DIRECT_CHANNEL_ALWAYS_ALIVE）
 * 2. ERP 未绑定时，所有事件走 direct 兜底，不阻塞业务
 * 3. ERP 绑定后，emitToErp 尝试 HTTP 投递；失败回退 direct
 * 4. receiveFromErp 以本系统 SSOT 为准写入（不覆盖本系统真相）
 * 5. unbindErp 后 direct 通道继续工作，零数据迁移
 *
 * 对应类型契约：aiopc-shared/erp-sync.ts (IErpSyncService)
 */

const DIRECT_CHANNEL_ALWAYS_ALIVE = true; // 规则 ⑬ 硬约束
const WEBHOOK_MAX_RETRIES = 5;

/**
 * 创建内存态 ERP 同步服务（模拟 A+方案）
 * @returns {object} IErpSyncService 实现
 */
export function createErpSyncService() {
  // 租户级连接与事件存储（内存态，进程重启即清空，符合模拟环境）
  /** @type {Map<string, object>} tenantId -> ErpConnection */
  const connections = new Map();
  /** @type {Map<string, object[]>} tenantId -> ErpWebhookEvent[] */
  const events = new Map();
  /** @type {Map<string, object>} tenantId -> SsotSnapshot */
  const snapshots = new Map();

  const genId = () => `evt_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const now = () => new Date().toISOString();

  /** 默认未绑定 ERP 的连接状态 */
  const defaultDisconnected = (tenantId) => ({
    tenantId,
    status: 'disconnected',
    erpType: 'xiaoyatong',
    secret: '',
  });

  /** 获取租户事件列表（惰性初始化） */
  const getEvents = (tenantId) => {
    if (!events.has(tenantId)) events.set(tenantId, []);
    return events.get(tenantId);
  };

  /** 记录事件 */
  const recordEvent = (tenantId, event) => {
    const list = getEvents(tenantId);
    list.unshift(event);
    // 保留最近 200 条（与 supply workflow events 一致）
    if (list.length > 200) list.length = 200;
    return event;
  };

  /** 模拟向 ERP 投递 webhook（真实环境用 fetch；此处尝试 HTTP，失败回退 direct） */
  const deliverToErp = async (connection, event) => {
    if (!connection.webhookEndpoint) {
      return { delivered: false, reason: 'no webhook endpoint configured' };
    }
    try {
      // Node 18+ 全局 fetch；模拟环境可能无真实 ERP，失败即回退
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 2000);
      const res = await fetch(connection.webhookEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Tenant': connection.tenantId },
        body: JSON.stringify(event),
        signal: controller.signal,
      });
      clearTimeout(timer);
      return { delivered: res.ok, reason: res.ok ? '' : `http ${res.status}` };
    } catch (error) {
      return { delivered: false, reason: error?.message || 'fetch failed' };
    }
  };

  /** 更新 SSOT 快照（以本系统数据为准） */
  const bumpSnapshot = (tenantId) => {
    const snap = snapshots.get(tenantId) ?? {
      tenantId,
      orders: 0,
      inventorySkus: 0,
      pendingShipments: 0,
      lastSnapshotAt: now(),
    };
    snap.lastSnapshotAt = now();
    snapshots.set(tenantId, snap);
    return snap;
  };

  return {
    getConnection(tenantId) {
      return connections.get(tenantId) ?? defaultDisconnected(tenantId);
    },

    bindErp(tenantId, config) {
      const conn = {
        tenantId,
        status: 'connected',
        erpType: config.erpType ?? 'xiaoyatong',
        webhookEndpoint: config.webhookEndpoint,
        secret: config.secret,
        boundAt: now(),
        lastSyncAt: now(),
      };
      connections.set(tenantId, conn);
      bumpSnapshot(tenantId);
      return conn;
    },

    unbindErp(tenantId) {
      connections.delete(tenantId);
      // 关 ERP 后：direct 通道继续工作，数据在本系统内闭环（零迁移）
      bumpSnapshot(tenantId);
      return { disconnected: true, fallbackChannel: 'direct' };
    },

    async emitToErp(tenantId, eventInput) {
      const conn = connections.get(tenantId) ?? defaultDisconnected(tenantId);
      const baseEvent = {
        id: genId(),
        type: eventInput.type,
        direction: 'system_to_erp',
        tenantId,
        payload: eventInput.payload ?? {},
        occurredAt: eventInput.occurredAt ?? now(),
        status: 'pending',
        retries: 0,
      };

      // direct 通道永远可用 —— 业务不阻塞
      const fallbackResult = {
        success: true,
        channel: 'direct',
        eventId: baseEvent.id,
        message: 'direct 通道兜底收单（规则 ⑬）',
        fallback: true,
        timestamp: now(),
      };

      // ERP 未绑定 → 走 direct 兜底
      if (conn.status !== 'connected') {
        baseEvent.status = 'failed';
        baseEvent.errorMessage = 'erp not connected, fallback to direct';
        recordEvent(tenantId, baseEvent);
        bumpSnapshot(tenantId);
        return fallbackResult;
      }

      // ERP 已绑定 → 尝试投递
      const { delivered, reason } = await deliverToErp(conn, baseEvent);
      if (delivered) {
        baseEvent.status = 'delivered';
        baseEvent.deliveredAt = now();
        recordEvent(tenantId, baseEvent);
        const snap = bumpSnapshot(tenantId);
        snap.lastSyncAt = now();
        return {
          success: true,
          channel: 'erp',
          eventId: baseEvent.id,
          message: '已同步至 ERP',
          fallback: false,
          timestamp: now(),
        };
      }

      // 投递失败 → 回退 direct 兜底（规则 ⑬ 兜底，业务不中断）
      baseEvent.status = 'failed';
      baseEvent.retries = 1;
      baseEvent.errorMessage = `deliver failed: ${reason}, fallback to direct`;
      recordEvent(tenantId, baseEvent);
      bumpSnapshot(tenantId);
      return fallbackResult;
    },

    receiveFromErp(tenantId, eventInput) {
      // ERP→本系统：以本系统 SSOT 为准写入（不覆盖本系统真相，仅记录 ERP 侧更新）
      const conn = connections.get(tenantId) ?? defaultDisconnected(tenantId);
      const event = {
        id: genId(),
        type: eventInput.type,
        direction: 'erp_to_system',
        tenantId,
        payload: eventInput.payload ?? {},
        occurredAt: eventInput.occurredAt ?? now(),
        status: 'delivered', // ERP→系统侧视为已接收（SSOT 以本系统后续写入为准）
        retries: 0,
        deliveredAt: now(),
      };
      recordEvent(tenantId, event);
      const snap = bumpSnapshot(tenantId);
      snap.lastSyncAt = now();
      return {
        success: true,
        channel: conn.status === 'connected' ? 'erp' : 'direct',
        eventId: event.id,
        message: 'ERP 事件已接收，以本系统 SSOT 为准',
        fallback: conn.status !== 'connected',
        timestamp: now(),
      };
    },

    getSsotSnapshot(tenantId) {
      return bumpSnapshot(tenantId);
    },

    listEvents(tenantId, limit = 50) {
      const list = getEvents(tenantId);
      return list.slice(0, limit);
    },
  };
}
