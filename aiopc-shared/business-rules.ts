/** Shared, UI-independent S2B2C business rules. */
export type InventoryStatus = "danger" | "warning" | "normal" | "abundant";

export function getInventoryStatus(stock: number, lastOutboundDays?: number): InventoryStatus {
  const value = Number.isFinite(Number(stock)) ? Number(stock) : 0;
  if (value < 20 || (lastOutboundDays != null && lastOutboundDays > 30)) return "danger";
  if (value < 100) return "warning";
  if (value > 500) return "abundant";
  return "normal";
}

export function getInventoryStatusLabel(status: InventoryStatus) {
  return ({ danger: "库存紧张", warning: "库存偏低", normal: "库存正常", abundant: "库存充足" } as const)[status];
}

export type FulfillmentFlow = "cps" | "dropship" | "stock";
export function resolveFulfillmentFlow(activeMode: "cps" | "wholesale", autoShip: boolean): FulfillmentFlow {
  return activeMode === "cps" ? "cps" : autoShip ? "dropship" : "stock";
}

export function calculateWholesaleAmount(params: { unitPrice: number; quantity: number; shippingFee?: number; shippingIncluded?: boolean }) {
  const unitPrice = Math.max(0, Number(params.unitPrice) || 0);
  const quantity = Math.max(0, Math.floor(Number(params.quantity) || 0));
  const shippingFee = params.shippingIncluded ? 0 : Math.max(0, Number(params.shippingFee) || 0);
  return { goodsAmount: unitPrice * quantity, shippingFee, totalAmount: unitPrice * quantity + shippingFee };
}

export function calculateConversionSettlement(params: { fulfillmentAmount: number; paidCpsCommission?: number }) {
  const fulfillmentAmount = Math.max(0, Number(params.fulfillmentAmount) || 0);
  const paidCpsCommission = Math.max(0, Number(params.paidCpsCommission) || 0);
  return { fulfillmentAmount, paidCpsCommission, amountDue: Math.max(0, fulfillmentAmount - paidCpsCommission) };
}

export function canConvertCpsToWholesale(params: { isPureCps: boolean; hasWholesaleOffer: boolean }) {
  return !params.isPureCps && params.hasWholesaleOffer;
}

export function canEnterCpsPromotion(params: { isPlatformFlagshipStore: boolean; hasCpsOffer: boolean }) {
  return params.isPlatformFlagshipStore && params.hasCpsOffer;
}
