import type { PlatformSupplierRecord, SupplyLifecycleEvent, SupplyLifecycleStatus } from "./supply-domain";

const apiBaseUrl = import.meta.env.VITE_SUPPLY_API_URL ?? "http://127.0.0.1:8787";

export interface SupplyLifecycleSnapshot {
  products: Record<string, {
    lifecycleStatus: SupplyLifecycleStatus;
    selectedOfferId?: string;
    updatedAt: string;
  }>;
  events: SupplyLifecycleEvent[];
}

export interface SupplyCatalogProduct {
  id: string;
  name: string;
  supplier: string;
  category: string;
  price: number;
  marketPrice: number;
  costPrice: number;
  images: number;
  addedDate: string;
  aiScore: number;
  completeness: number;
  productType: string;
  productMode: string;
  tags: string[];
  source: "platform" | "supplier" | "self";
  expectedSales: number;
  profitMargin: number;
  difficulty: "easy" | "medium" | "hard";
  marketTrend: "up" | "stable" | "down";
  competition: "low" | "medium" | "high";
  totalSales: number;
  monthlySales: number;
  shareCount: number;
  conversionRate: number;
  suppliers: Array<Record<string, unknown>>;
  stockAvailable: number;
  preorderStock: number;
  shippingSpeed: string;
  preorderDelivery: string;
}

export interface PlatformSupplierMetrics {
  totalSuppliers: number;
  pendingAudit: number;
  activeSuppliers: number;
  rejectedSuppliers: number;
  blacklistedSuppliers: number;
  listedSuppliers: number;
  sellingSuppliers: number;
  totalProducts: number;
  suppliedProducts: number;
  listedProducts: number;
  sellingProducts: number;
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${apiBaseUrl}${path}`, {
    headers: { "Content-Type": "application/json", ...init?.headers },
    ...init,
  });
  const body = await response.json();
  if (!response.ok) throw new Error(body.error ?? "Supply workflow request failed");
  return body;
}

export function getSupplyLifecycleSnapshot(tenantId: string) {
  return request<SupplyLifecycleSnapshot>(`/api/supply/lifecycle?tenantId=${encodeURIComponent(tenantId)}`);
}

export function getSupplyCatalog() {
  return request<{ products: SupplyCatalogProduct[] }>("/api/supply/catalog");
}

export function getPlatformSuppliers(tenantId: string) {
  return request<{ suppliers: PlatformSupplierRecord[]; events: Array<Record<string, unknown>> }>(
    `/api/supply/suppliers?tenantId=${encodeURIComponent(tenantId)}`,
  );
}

export function getPlatformSupplierMetrics(tenantId: string) {
  return request<{ metrics: PlatformSupplierMetrics }>(
    `/api/supply/supplier-metrics?tenantId=${encodeURIComponent(tenantId)}`,
  );
}

export function reviewPlatformSupplier(input: {
  tenantId: string;
  supplierId: string;
  decision: "approve" | "reject" | "blacklist";
  reason?: string;
}) {
  const { tenantId, supplierId, ...body } = input;
  return request<{ supplier: PlatformSupplierRecord; events: Array<Record<string, unknown>> }>(
    `/api/supply/suppliers/${encodeURIComponent(supplierId)}/review?tenantId=${encodeURIComponent(tenantId)}`,
    { method: "PUT", body: JSON.stringify(body) },
  );
}

export function transitionSupplyLifecycle(input: {
  tenantId: string;
  productId: string;
  from: SupplyLifecycleStatus;
  to: SupplyLifecycleStatus;
  selectedOfferId?: string;
}) {
  const { tenantId, productId, ...body } = input;
  return request<{ product: SupplyLifecycleSnapshot["products"][string] }>(
    `/api/supply/products/${encodeURIComponent(productId)}/lifecycle?tenantId=${encodeURIComponent(tenantId)}`,
    { method: "PUT", body: JSON.stringify(body) },
  );
}

export function auditSupplyProduct(input: {
  tenantId: string;
  productId: string;
  approved: boolean;
  notes?: string;
}) {
  const { tenantId, productId, ...body } = input;
  return request<{ product: SupplyLifecycleSnapshot["products"][string] }>(
    `/api/supply/products/${encodeURIComponent(productId)}/audit?tenantId=${encodeURIComponent(tenantId)}`,
    { method: "PUT", body: JSON.stringify(body) },
  );
}

export function configureSupplyProduct(input: {
  tenantId: string;
  productId: string;
  selectedOfferId: string;
  suggestedRetailPrice: number;
}) {
  const { tenantId, productId, ...body } = input;
  return request<{ product: SupplyLifecycleSnapshot["products"][string] }>(
    `/api/supply/products/${encodeURIComponent(productId)}/configuration?tenantId=${encodeURIComponent(tenantId)}`,
    { method: "PUT", body: JSON.stringify(body) },
  );
}
