export type PlatformSupplierStatus = "pending" | "approved" | "rejected" | "blacklist";

export interface MiniProgramSupplierPayload {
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

export interface PlatformSupplierSyncFields {
  supplierId: string;
  contact: string;
  supplyMethods: string[];
  auditStatus: string;
  rejectReason?: string;
  uploadCount: number;
  supplyCount: number;
  listedCount: number;
  onSaleCount: number;
  isFrozen: boolean;
}

type SupplierLike = {
  id: string;
  contact?: string;
  contactPerson?: string;
  purchaseType?: string | string[];
  auditStatus?: string;
  rejectReason?: string;
  rejectionReason?: string;
  uploadCount?: number;
  supplyCount?: number;
  listedCount?: number;
  onSaleCount?: number;
  productCount?: number;
  status: PlatformSupplierStatus;
};

export function normalizePlatformSupplierRecord<T extends SupplierLike>(supplier: T): T & PlatformSupplierSyncFields {
  const uploadCount = supplier.uploadCount ?? supplier.productCount ?? 0;
  const supplyCount = supplier.supplyCount ?? Math.floor(uploadCount * 0.72);
  const listedCount = supplier.listedCount ?? Math.floor(supplyCount * 0.68);
  const onSaleCount = supplier.onSaleCount ?? Math.floor(listedCount * 0.64);
  const purchaseType = supplier.purchaseType ?? [];

  return {
    ...supplier,
    supplierId: supplier.id,
    contact: supplier.contact ?? supplier.contactPerson ?? "",
    supplyMethods: Array.isArray(purchaseType) ? purchaseType : purchaseType.split(/[+、,，]/).filter(Boolean),
    auditStatus: supplier.auditStatus ?? ({
      pending: "待审核",
      approved: "已通过",
      rejected: "已拒绝",
      blacklist: "黑名单"
    } satisfies Record<PlatformSupplierStatus, string>)[supplier.status],
    rejectReason: supplier.rejectReason ?? supplier.rejectionReason,
    uploadCount,
    supplyCount,
    listedCount,
    onSaleCount,
    isFrozen: supplier.status === "blacklist"
  };
}

export function normalizePlatformSupplierRecords<T extends SupplierLike>(suppliers: T[]) {
  return suppliers.map(normalizePlatformSupplierRecord);
}
