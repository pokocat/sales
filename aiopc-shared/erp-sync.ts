/**
 * ERP 双向同步 · A+方案 类型契约
 *
 * 规则 ⑬ direct SSOT：本系统永远是真相源（Single Source of Truth），直收通道永远在线
 * 规则 ⑭ ERP 双向：与小亚通 ERP 通过 Webhook 双向同步；关 ERP 零迁移成本
 *
 * 设计原则：
 * 1. direct 通道（直收）永远在线，作为主通道与兜底
 * 2. ERP 通道可选绑定（买了 ERP 功能才绑定小亚通）
 * 3. 本系统是 SSOT，所有业务数据以本系统为准
 * 4. 关闭 ERP 后，direct 通道继续工作，零数据迁移
 * 5. UI 完全隐藏 ERP/direct 技术细节（规则：技术路由对用户透明）
 */

// ─── 收单通道 ───────────────────────────────────────────
/**
 * 收单通道类型
 * - direct：直收通道（本系统直收，永远在线，兜底）
 * - erp：ERP 通道（小亚通 ERP 代收，可选绑定）
 *
 * 与 SupplyOffer.settlementType 的关系：
 *   settlementType 'direct'  → channel = 'direct'
 *   settlementType 'official' → channel = 'erp'（走小亚通收单）
 *   settlementType 'both'    → direct 为主 + erp 可选
 */
export type SettlementChannel = 'direct' | 'erp';

// ─── ERP 连接状态 ───────────────────────────────────────
export type ErpConnectionStatus = 'connected' | 'disconnected' | 'error';

export type ErpType = 'xiaoyatong' | 'other';

/**
 * ERP 连接配置（每个租户独立）
 * 一个租户可绑定一个 ERP（小亚通），未绑定时只走 direct 通道
 */
export interface ErpConnection {
  tenantId: string;
  status: ErpConnectionStatus;
  erpType: ErpType;
  webhookEndpoint?: string;      // ERP 接收 webhook 的地址
  secret: string;                // 签名密钥（HMAC）
  boundAt?: string;              // 绑定时间
  lastSyncAt?: string;           // 最近一次同步时间
  lastError?: string;            // 最近错误（status=error 时）
}

// ─── Webhook 事件（双向同步） ────────────────────────────
/**
 * 双向同步事件类型
 * - system_to_erp：本系统→ERP（订单/库存变更）
 * - erp_to_system：ERP→本系统（发货/物流/对账）
 */
export type ErpEventType =
  | 'order_created'           // 系统→ERP：订单创建
  | 'order_status_changed'    // 系统→ERP：订单状态变更
  | 'inventory_changed'       // 系统→ERP：库存变更
  | 'payment_received'        // 双向：支付到账
  | 'shipment_updated'        // ERP→系统：发货状态更新
  | 'logistics_updated'       // ERP→系统：物流单号更新
  | 'reconciliation';         // ERP→系统：对账数据

export type WebhookDirection = 'system_to_erp' | 'erp_to_system';

export type WebhookDeliveryStatus = 'pending' | 'delivered' | 'failed';

/**
 * Webhook 事件载荷
 * 本系统作为 SSOT，所有事件以本系统数据为准
 */
export interface ErpWebhookEvent {
  id: string;
  type: ErpEventType;
  direction: WebhookDirection;
  tenantId: string;
  payload: Record<string, unknown>;
  occurredAt: string;           // ISO 时间
  status: WebhookDeliveryStatus;
  retries: number;              // 重试次数
  deliveredAt?: string;
  errorMessage?: string;
}

// ─── SSOT 数据快照 ──────────────────────────────────────
/**
 * 本系统作为真相源的数据快照
 * 关 ERP 时以快照为准，零迁移
 */
export interface SsotSnapshot {
  tenantId: string;
  orders: number;               // 订单总数
  inventorySkus: number;        // 库存 SKU 数
  pendingShipments: number;     // 待发货数
  lastSnapshotAt: string;
}

// ─── 同步结果 ───────────────────────────────────────────
/**
 * 单次同步操作的结果
 * fallback=true 表示 ERP 不可用，走了 direct 通道兜底
 */
export interface SyncResult {
  success: boolean;
  channel: SettlementChannel;   // 实际使用的通道
  eventId: string;
  message: string;
  fallback: boolean;            // 是否走了 direct 兜底
  timestamp: string;
}

// ─── A+方案核心接口契约 ──────────────────────────────────
/**
 * A+方案：本系统=SSOT 的核心行为契约
 * 实现方（后端服务）需保证：
 *  - direct 通道永远可用（isDirectAlive 恒为 true）
 *  - ERP 通道断开时不影响 direct 收单
 *  - 关闭 ERP 后所有数据在本系统内闭环，无迁移
 */
export interface IErpSyncService {
  /** 查询租户的 ERP 连接状态（未绑定返回 disconnected） */
  getConnection(tenantId: string): ErpConnection;

  /** 绑定 ERP（买了小亚通功能后调用） */
  bindErp(tenantId: string, config: { erpType: ErpType; webhookEndpoint: string; secret: string }): ErpConnection;

  /** 解绑 ERP（关 ERP，零迁移，direct 通道继续工作） */
  unbindErp(tenantId: string): { disconnected: true; fallbackChannel: 'direct' };

  /** 本系统→ERP 发送事件（订单/库存变更）；ERP 不可用时走 direct 兜底 */
  emitToErp(tenantId: string, event: Omit<ErpWebhookEvent, 'id' | 'direction' | 'status' | 'retries'>): SyncResult;

  /** ERP→本系统 接收事件（发货/物流/对账）；以本系统 SSOT 为准写入 */
  receiveFromErp(tenantId: string, event: Omit<ErpWebhookEvent, 'id' | 'direction' | 'status' | 'retries'>): SyncResult;

  /** 查询 SSOT 快照（关 ERP 时以此为准） */
  getSsotSnapshot(tenantId: string): SsotSnapshot;

  /** 列出近期 Webhook 事件（运维/排查） */
  listEvents(tenantId: string, limit?: number): ErpWebhookEvent[];
}

// ─── 默认常量 ───────────────────────────────────────────
/** direct 通道永远在线（规则 ⑬ 硬约束） */
export const DIRECT_CHANNEL_ALWAYS_ALIVE = true;

/** Webhook 最大重试次数 */
export const WEBHOOK_MAX_RETRIES = 5;

/** 默认 ERP 类型 */
export const DEFAULT_ERP_TYPE: ErpType = 'xiaoyatong';
