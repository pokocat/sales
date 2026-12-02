export const supplySources = ["platform", "supplier", "self"] as const;
export type SupplySource = (typeof supplySources)[number];

export const supplyLifecycleStatuses = [
  "candidate",
  "pending_audit",
  "approved",
  "pending_configuration",
  "published",
  "off_shelf",
] as const;
export type SupplyLifecycleStatus = (typeof supplyLifecycleStatuses)[number];

export type SupplyMethod =
  | "dropship"
  | "bulk"
  | "cps"
  | "exclusive"
  | "oem"
  | "service";

export const platformSupplierStatuses = ["pending", "approved", "rejected", "blacklist"] as const;
export type PlatformSupplierStatus = (typeof platformSupplierStatuses)[number];

export interface PlatformSupplierRecord {
  id: string;
  companyName: string;
  shortName?: string;
  contact: string;
  phone: string;
  email: string;
  address: string;
  category: string;
  productType?: string;
  purchaseType?: string | string[];
  status: PlatformSupplierStatus;
  submittedDate: string;
  approvedDate?: string;
  wechatName?: string;
  wechatId?: string;
  wechatAvatar?: string;
  referrerName?: string;
  referrerId?: string;
  referrerAvatar?: string;
  auditStage?: string;
  auditStatus?: string;
  rejectReason?: string;
  uploadCount?: number;
  supplyCount?: number;
  listedCount?: number;
  onSaleCount?: number;
}

export interface SupplyOffer {
  offerId: string;
  supplierId: string;
  supplierName: string;
  source: SupplySource;
  supplyMethods: SupplyMethod[];
  bulkPrice: number;
  dropshipPrice: number;
  minBulkQty: number;
  stockAvailable: number;
  presaleStock: number;
  shippingSpeed: string;
  settlementType: "official" | "direct" | "both";
}

export interface SupplyProductRecord {
  productId: string;
  skuId: string;
  projectId: string;
  projectName: string;
  name: string;
  category: string;
  productMode: string;
  image?: string;
  suggestedRetailPrice: number;
  tags: string[];
  aiScore: number;
  lifecycleStatus: SupplyLifecycleStatus;
  selectedOfferId?: string;
  authStatus: "authorized" | "not_authorized" | "applying";
  officialChannels: string[];
  offers: SupplyOffer[];
}

export interface SupplyLifecycleEvent {
  productId: string;
  from: SupplyLifecycleStatus;
  to: SupplyLifecycleStatus;
  occurredAt: string;
}

const allowedTransitions: Record<SupplyLifecycleStatus, SupplyLifecycleStatus[]> = {
  candidate: ["pending_audit"],
  pending_audit: ["approved", "candidate"],
  approved: ["pending_configuration"],
  pending_configuration: ["published", "approved"],
  published: ["off_shelf"],
  off_shelf: ["published"],
};

export function canTransitionSupplyLifecycle(
  from: SupplyLifecycleStatus,
  to: SupplyLifecycleStatus,
) {
  return allowedTransitions[from].includes(to);
}

export function transitionSupplyProduct(
  product: SupplyProductRecord,
  to: SupplyLifecycleStatus,
) {
  if (!canTransitionSupplyLifecycle(product.lifecycleStatus, to)) {
    throw new Error(`Invalid supply lifecycle transition: ${product.lifecycleStatus} -> ${to}`);
  }

  return {
    ...product,
    lifecycleStatus: to,
  };
}

export function getSupplyLifecycleLabel(status: SupplyLifecycleStatus) {
  const labels: Record<SupplyLifecycleStatus, string> = {
    candidate: "待审核",
    pending_audit: "审核中",
    approved: "审核通过",
    pending_configuration: "待配置",
    published: "已上架",
    off_shelf: "已下架",
  };

  return labels[status];
}

export function getSelectedSupplyOffer(product: SupplyProductRecord) {
  return (
    product.offers.find((offer) => offer.offerId === product.selectedOfferId) ??
    product.offers[0]
  );
}
