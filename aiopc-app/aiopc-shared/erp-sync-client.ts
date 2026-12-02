/**
 * ERP 双向同步 · A+方案 前端客户端
 *
 * 规则 ⑬⑭：direct 通道永远在线兜底 + ERP 可选绑定双向 Webhook + 关 ERP 零迁移
 *
 * 设计原则：
 * - 调用"fire and forget"：不阻塞 UI，失败静默（direct 通道兜底保证业务不中断）
 * - 前端对用户完全隐藏 ERP/direct 技术细节
 * - 订单创建/支付成功等关键事件通过本客户端后台同步
 */
import type {
  ErpConnection,
  ErpEventType,
  ErpWebhookEvent,
  SsotSnapshot,
  SyncResult,
} from "./erp-sync";

const apiBaseUrl = import.meta.env.VITE_SUPPLY_API_URL ?? "http://127.0.0.1:8787";

/** 默认租户（与 supply-workflow-client 保持一致） */
const DEFAULT_TENANT = "demo-platform";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${apiBaseUrl}${path}`, {
    headers: { "Content-Type": "application/json", ...init?.headers },
    ...init,
  });
  const body = await response.json();
  if (!response.ok) throw new Error(body.error ?? "ERP sync request failed");
  return body;
}

// ─── 查询类 ───────────────────────────────────────────
export interface ErpStatusResponse {
  connection: ErpConnection;
  snapshot: SsotSnapshot;
  directAlive: boolean; // 规则 ⑬：恒为 true
}

export function getErpStatus(tenantId: string = DEFAULT_TENANT) {
  return request<ErpStatusResponse>(`/api/erp/status?tenantId=${encodeURIComponent(tenantId)}`);
}

export function getErpEvents(tenantId: string = DEFAULT_TENANT, limit = 50) {
  return request<{ events: ErpWebhookEvent[] }>(
    `/api/erp/events?tenantId=${encodeURIComponent(tenantId)}&limit=${limit}`,
  );
}

// ─── 绑定类 ───────────────────────────────────────────
export function bindErp(input: {
  tenantId?: string;
  erpType?: "xiaoyatong" | "other";
  webhookEndpoint: string;
  secret: string;
}) {
  const { tenantId = DEFAULT_TENANT, ...body } = input;
  return request<{ connection: ErpConnection; message: string }>(
    `/api/erp/bind?tenantId=${encodeURIComponent(tenantId)}`,
    { method: "POST", body: JSON.stringify(body) },
  );
}

export function unbindErp(tenantId: string = DEFAULT_TENANT) {
  return request<{ disconnected: true; fallbackChannel: "direct"; message: string }>(
    `/api/erp/unbind?tenantId=${encodeURIComponent(tenantId)}`,
    { method: "POST" },
  );
}

// ─── 双向同步类（核心） ─────────────────────────────────
/**
 * 本系统→ERP 发送事件（订单/库存变更）
 * ERP 未绑定时后端自动走 direct 兜底，业务不中断（规则 ⑬）
 */
export function emitToErp(input: {
  tenantId?: string;
  type: ErpEventType;
  payload?: Record<string, unknown>;
  occurredAt?: string;
}) {
  const { tenantId = DEFAULT_TENANT, ...body } = input;
  return request<{ result: SyncResult }>(
    `/api/erp/sync?tenantId=${encodeURIComponent(tenantId)}`,
    { method: "POST", body: JSON.stringify(body) },
  );
}

/**
 * ERP→本系统 接收事件（发货/物流/对账，以 SSOT 为准）
 */
export function receiveFromErp(input: {
  tenantId?: string;
  type: ErpEventType;
  payload?: Record<string, unknown>;
  occurredAt?: string;
}) {
  const { tenantId = DEFAULT_TENANT, ...body } = input;
  return request<{ result: SyncResult }>(
    `/api/erp/webhook?tenantId=${encodeURIComponent(tenantId)}`,
    { method: "POST", body: JSON.stringify(body) },
  );
}

// ─── 业务快捷调用（fire and forget，不阻塞 UI） ─────────
/**
 * 订单创建时同步（订单提交流程调用）
 * 失败静默 —— direct 通道兜底，不影响用户体验
 */
export function notifyOrderCreated(order: {
  orderId: string;
  productId?: string;
  quantity?: number;
  amount?: number;
  flow?: "cps" | "dropship" | "stock";
  tenantId?: string;
}) {
  return emitToErp({
    tenantId: order.tenantId,
    type: "order_created",
    payload: order,
  }).catch(() => {
    // direct 通道兜底，失败静默（规则 ⑬ 业务不中断）
  });
}

/**
 * 支付到账时同步（支付成功后调用）
 */
export function notifyPaymentReceived(payment: {
  orderId: string;
  amount?: number;
  method?: string;
  tenantId?: string;
}) {
  return emitToErp({
    tenantId: payment.tenantId,
    type: "payment_received",
    payload: payment,
  }).catch(() => {});
}

/**
 * 库存变更时同步
 */
export function notifyInventoryChanged(change: {
  productId: string;
  delta?: number;
  newStock?: number;
  tenantId?: string;
}) {
  return emitToErp({
    tenantId: change.tenantId,
    type: "inventory_changed",
    payload: change,
  }).catch(() => {});
}
