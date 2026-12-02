import { createServer } from "node:http";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { supplyCatalog } from "./catalog.mjs";
import { createPlatformSupplierSeeds } from "./suppliers.mjs";
import { createErpSyncService } from "./erp-sync.mjs";

// ERP 双向同步 · A+方案（规则 ⑬⑭）：direct 通道永远在线，ERP 可选绑定，关 ERP 零迁移
const erpSync = createErpSyncService();

const port = Number(process.env.PORT ?? 8787);
const dataPath = join(dirname(fileURLToPath(import.meta.url)), "data", "supply-workflow.json");
const lifecycleStatuses = new Set([
  "candidate",
  "pending_audit",
  "approved",
  "pending_configuration",
  "published",
  "off_shelf",
]);
const allowedTransitions = {
  candidate: ["pending_audit"],
  pending_audit: ["approved", "candidate"],
  approved: ["pending_configuration"],
  pending_configuration: ["published", "approved"],
  published: ["off_shelf"],
  off_shelf: ["published"],
};

function writeJson(response, statusCode, body) {
  response.writeHead(statusCode, {
    "Access-Control-Allow-Origin": "*",
    "Content-Type": "application/json; charset=utf-8",
  });
  response.end(JSON.stringify(body));
}

async function readStore() {
  try {
    return JSON.parse(await readFile(dataPath, "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return { tenants: {} };
    throw error;
  }
}

async function saveStore(store) {
  await mkdir(dirname(dataPath), { recursive: true });
  const temporaryPath = `${dataPath}.tmp`;
  await writeFile(temporaryPath, JSON.stringify(store, null, 2));
  await rename(temporaryPath, dataPath);
}

function isSafeIdentifier(value) {
  return typeof value === "string" && /^[A-Za-z0-9_-]{1,100}$/.test(value);
}

async function readRequestBody(request) {
  let body = "";
  for await (const chunk of request) body += chunk;
  return body ? JSON.parse(body) : {};
}

function getTenantSuppliers(tenant) {
  return tenant.suppliers ?? createPlatformSupplierSeeds();
}

function summarizePlatformSuppliers(suppliers) {
  return suppliers.reduce((metrics, supplier) => {
    const uploadCount = Number(supplier.uploadCount) || 0;
    const supplyCount = Number(supplier.supplyCount) || 0;
    const listedCount = Number(supplier.listedCount) || 0;
    const onSaleCount = Number(supplier.onSaleCount) || 0;
    metrics.totalSuppliers += 1;
    metrics.pendingAudit += supplier.status === "pending" ? 1 : 0;
    metrics.activeSuppliers += supplier.status === "approved" ? 1 : 0;
    metrics.rejectedSuppliers += supplier.status === "rejected" ? 1 : 0;
    metrics.blacklistedSuppliers += supplier.status === "blacklist" ? 1 : 0;
    metrics.listedSuppliers += listedCount > 0 ? 1 : 0;
    metrics.sellingSuppliers += onSaleCount > 0 ? 1 : 0;
    metrics.totalProducts += uploadCount;
    metrics.suppliedProducts += supplyCount;
    metrics.listedProducts += listedCount;
    metrics.sellingProducts += onSaleCount;
    return metrics;
  }, {
    totalSuppliers: 0,
    pendingAudit: 0,
    activeSuppliers: 0,
    rejectedSuppliers: 0,
    blacklistedSuppliers: 0,
    listedSuppliers: 0,
    sellingSuppliers: 0,
    totalProducts: 0,
    suppliedProducts: 0,
    listedProducts: 0,
    sellingProducts: 0,
  });
}

const server = createServer(async (request, response) => {
  if (request.method === "OPTIONS") {
    response.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, PUT, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    });
    response.end();
    return;
  }

  const url = new URL(request.url, `http://${request.headers.host}`);
  if (request.method === "GET" && url.pathname === "/health") {
    writeJson(response, 200, { status: "ok" });
    return;
  }

  const tenantId = url.searchParams.get("tenantId") ?? "demo-platform";
  if (!isSafeIdentifier(tenantId)) {
    writeJson(response, 400, { error: "Invalid tenantId" });
    return;
  }

  if (request.method === "GET" && url.pathname === "/api/supply/lifecycle") {
    const store = await readStore();
    const tenant = store.tenants[tenantId] ?? { products: {}, events: [] };
    writeJson(response, 200, { products: tenant.products, events: tenant.events });
    return;
  }

  if (request.method === "GET" && url.pathname === "/api/supply/catalog") {
    writeJson(response, 200, { products: supplyCatalog });
    return;
  }

  if (request.method === "GET" && url.pathname === "/api/supply/suppliers") {
    const store = await readStore();
    const tenant = store.tenants[tenantId] ?? { products: {}, events: [] };
    writeJson(response, 200, {
      suppliers: getTenantSuppliers(tenant),
      events: tenant.supplierEvents ?? [],
    });
    return;
  }

  if (request.method === "GET" && url.pathname === "/api/supply/supplier-metrics") {
    const store = await readStore();
    const tenant = store.tenants[tenantId] ?? { products: {}, events: [] };
    writeJson(response, 200, { metrics: summarizePlatformSuppliers(getTenantSuppliers(tenant)) });
    return;
  }

  const supplierReviewMatch = url.pathname.match(/^\/api\/supply\/suppliers\/([A-Za-z0-9_-]{1,100})\/review$/);
  if (request.method === "PUT" && supplierReviewMatch) {
    const supplierId = supplierReviewMatch[1];
    const body = await readRequestBody(request);
    const decision = body.decision;
    if (!new Set(["approve", "reject", "blacklist"]).has(decision)) {
      writeJson(response, 400, { error: "Invalid supplier review decision" });
      return;
    }

    const store = await readStore();
    const tenant = store.tenants[tenantId] ?? { products: {}, events: [] };
    tenant.suppliers = getTenantSuppliers(tenant);
    const index = tenant.suppliers.findIndex((supplier) => supplier.id === supplierId);
    if (index < 0) {
      writeJson(response, 404, { error: "Supplier not found" });
      return;
    }
    const current = tenant.suppliers[index];
    if (current.status !== "pending") {
      writeJson(response, 409, { error: "Only pending suppliers can be reviewed", supplier: current });
      return;
    }

    const reviewedAt = new Date().toISOString();
    const next = {
      ...current,
      status: decision === "approve" ? "approved" : decision === "reject" ? "rejected" : "blacklist",
      auditStage: decision === "blacklist" ? "风控" : "公司",
      auditStatus: decision === "approve" ? "已通过" : decision === "reject" ? "已拒绝" : "黑名单",
      rejectReason: decision === "approve" ? undefined : typeof body.reason === "string" ? body.reason.slice(0, 500) : "平台审核处理",
      approvedDate: decision === "approve" ? reviewedAt.slice(0, 10) : undefined,
      supplyCount: decision === "approve" ? current.supplyCount : 0,
      listedCount: decision === "approve" ? current.listedCount : 0,
      onSaleCount: decision === "approve" ? current.onSaleCount : 0,
    };
    tenant.suppliers[index] = next;
    tenant.supplierEvents = [{ supplierId, from: current.status, to: next.status, decision, occurredAt: reviewedAt }, ...(tenant.supplierEvents ?? [])].slice(0, 200);
    store.tenants[tenantId] = tenant;
    await saveStore(store);
    writeJson(response, 200, { supplier: next, events: tenant.supplierEvents });
    return;
  }

  const match = url.pathname.match(/^\/api\/supply\/products\/([A-Za-z0-9_-]{1,100})\/lifecycle$/);
  if (request.method === "PUT" && match) {
    const productId = match[1];
    const body = await readRequestBody(request);
    const { from, to, selectedOfferId } = body;
    if (!lifecycleStatuses.has(from) || !lifecycleStatuses.has(to)) {
      writeJson(response, 400, { error: "Invalid lifecycle status" });
      return;
    }
    if (!allowedTransitions[from].includes(to)) {
      writeJson(response, 409, { error: `Invalid transition: ${from} -> ${to}` });
      return;
    }

    const store = await readStore();
    const tenant = store.tenants[tenantId] ?? { products: {}, events: [] };
    const current = tenant.products[productId];
    if (current && current.lifecycleStatus !== from) {
      writeJson(response, 409, { error: "Lifecycle state has changed", product: current });
      return;
    }
    if (to === "published" && !current?.selectedOfferId) {
      writeJson(response, 409, { error: "A configured supplier offer is required before publishing" });
      return;
    }

    const product = {
      lifecycleStatus: to,
      selectedOfferId: isSafeIdentifier(selectedOfferId) ? selectedOfferId : current?.selectedOfferId,
      updatedAt: new Date().toISOString(),
    };
    tenant.products[productId] = product;
    tenant.events.unshift({ productId, from, to, occurredAt: product.updatedAt });
    tenant.events = tenant.events.slice(0, 200);
    store.tenants[tenantId] = tenant;
    await saveStore(store);
    writeJson(response, 200, { product });
    return;
  }

  const auditMatch = url.pathname.match(/^\/api\/supply\/products\/([A-Za-z0-9_-]{1,100})\/audit$/);
  if (request.method === "PUT" && auditMatch) {
    const productId = auditMatch[1];
    const body = await readRequestBody(request);
    const store = await readStore();
    const tenant = store.tenants[tenantId] ?? { products: {}, events: [] };
    const current = tenant.products[productId];
    if (!current || current.lifecycleStatus !== "pending_audit") {
      writeJson(response, 409, { error: "Only products pending audit can be approved" });
      return;
    }

    const product = {
      ...current,
      lifecycleStatus: body.approved === false ? "candidate" : "approved",
      auditNotes: typeof body.notes === "string" ? body.notes.slice(0, 500) : "",
      updatedAt: new Date().toISOString(),
    };
    tenant.products[productId] = product;
    tenant.events.unshift({
      productId,
      from: "pending_audit",
      to: product.lifecycleStatus,
      occurredAt: product.updatedAt,
    });
    store.tenants[tenantId] = tenant;
    await saveStore(store);
    writeJson(response, 200, { product });
    return;
  }

  const configurationMatch = url.pathname.match(/^\/api\/supply\/products\/([A-Za-z0-9_-]{1,100})\/configuration$/);
  if (request.method === "PUT" && configurationMatch) {
    const productId = configurationMatch[1];
    const body = await readRequestBody(request);
    const catalogProduct = supplyCatalog.find((product) => product.id === productId);
    const selectedOffer = catalogProduct?.suppliers.find((offer) => offer.id === body.selectedOfferId);
    const store = await readStore();
    const tenant = store.tenants[tenantId] ?? { products: {}, events: [] };
    const current = tenant.products[productId];
    if (!current || current.lifecycleStatus !== "approved") {
      writeJson(response, 409, { error: "Only approved products can be configured" });
      return;
    }
    if (!selectedOffer) {
      writeJson(response, 400, { error: "A valid supplier offer is required" });
      return;
    }

    const product = {
      ...current,
      lifecycleStatus: "pending_configuration",
      selectedOfferId: selectedOffer.id,
      suggestedRetailPrice: Number.isFinite(body.suggestedRetailPrice)
        ? body.suggestedRetailPrice
        : catalogProduct.price,
      updatedAt: new Date().toISOString(),
    };
    tenant.products[productId] = product;
    tenant.events.unshift({ productId, from: "approved", to: "pending_configuration", occurredAt: product.updatedAt });
    store.tenants[tenantId] = tenant;
    await saveStore(store);
    writeJson(response, 200, { product });
    return;
  }

  // ─── ERP 双向同步 · A+方案 端点（规则 ⑬⑭） ───
  // direct 通道永远在线；ERP 可选绑定；关 ERP 零迁移

  // GET /api/erp/status — 查询 ERP 连接状态 + SSOT 快照
  if (request.method === "GET" && url.pathname === "/api/erp/status") {
    const connection = erpSync.getConnection(tenantId);
    const snapshot = erpSync.getSsotSnapshot(tenantId);
    writeJson(response, 200, { connection, snapshot, directAlive: true });
    return;
  }

  // GET /api/erp/events — 列出近期 Webhook 事件（运维排查）
  if (request.method === "GET" && url.pathname === "/api/erp/events") {
    const limit = Math.min(200, Math.max(1, Number(url.searchParams.get("limit") ?? 50)));
    const events = erpSync.listEvents(tenantId, limit);
    writeJson(response, 200, { events });
    return;
  }

  // POST /api/erp/bind — 绑定 ERP（买了小亚通功能后调用）
  if (request.method === "POST" && url.pathname === "/api/erp/bind") {
    const body = await readRequestBody(request);
    if (!body.webhookEndpoint || !body.secret) {
      writeJson(response, 400, { error: "webhookEndpoint and secret are required" });
      return;
    }
    const connection = erpSync.bindErp(tenantId, {
      erpType: body.erpType === "other" ? "other" : "xiaoyatong",
      webhookEndpoint: String(body.webhookEndpoint).slice(0, 500),
      secret: String(body.secret).slice(0, 200),
    });
    writeJson(response, 200, { connection, message: "ERP 绑定成功，direct 通道仍为主通道兜底" });
    return;
  }

  // POST /api/erp/unbind — 解绑 ERP（关 ERP，零迁移，direct 通道继续工作）
  if (request.method === "POST" && url.pathname === "/api/erp/unbind") {
    const result = erpSync.unbindErp(tenantId);
    writeJson(response, 200, { ...result, message: "ERP 已解绑，direct 通道兜底，零数据迁移" });
    return;
  }

  // POST /api/erp/sync — 本系统→ERP 发送事件（订单/库存变更；ERP 不可用走 direct 兜底）
  if (request.method === "POST" && url.pathname === "/api/erp/sync") {
    const body = await readRequestBody(request);
    if (!body.type) {
      writeJson(response, 400, { error: "event type is required" });
      return;
    }
    const result = await erpSync.emitToErp(tenantId, {
      type: String(body.type),
      payload: body.payload ?? {},
      occurredAt: body.occurredAt,
    });
    writeJson(response, 200, { result });
    return;
  }

  // POST /api/erp/webhook — ERP→本系统 接收事件（发货/物流/对账，以 SSOT 为准）
  if (request.method === "POST" && url.pathname === "/api/erp/webhook") {
    const body = await readRequestBody(request);
    if (!body.type) {
      writeJson(response, 400, { error: "event type is required" });
      return;
    }
    const result = erpSync.receiveFromErp(tenantId, {
      type: String(body.type),
      payload: body.payload ?? {},
      occurredAt: body.occurredAt,
    });
    writeJson(response, 200, { result });
    return;
  }

  writeJson(response, 404, { error: "Not found" });
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Supply workflow API listening on http://127.0.0.1:${port}`);
});
