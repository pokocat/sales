export const parseSettlementAmount = (value) => {
  const text = String(value ?? "");
  const amount = Number(text.replace(/[^\d.]/g, "")) || 0;
  return /[-−]/.test(text) ? -amount : amount;
};

export const formatSettlementAmount = (value) =>
  `${value < 0 ? "−" : ""}¥${Math.abs(value).toLocaleString("zh-CN")}`;

export function allocateSettlementAmount(amount, weights) {
  const totalWeight = weights.reduce((sum, weight) => sum + weight, 0);
  if (weights.length === 0) return [];
  if (totalWeight <= 0) return weights.map((_, index) => index === weights.length - 1 ? amount : 0);
  let allocated = 0;
  return weights.map((weight, index) => {
    const part = index === weights.length - 1
      ? amount - allocated
      : Math.round(amount * weight / totalWeight);
    allocated += part;
    return part;
  });
}

export function getPurchaseFinancials(order, unitPrices) {
  const products = order.products.map((product) => {
    const quantity = Number.parseInt(product.quantity, 10) || 0;
    const unitPrice = typeof product.unitPrice === "number" && Number.isFinite(product.unitPrice)
      ? product.unitPrice
      : unitPrices[product.name] ?? 0;
    return { name: product.name, quantity, unitPrice, amount: Math.round(quantity * unitPrice) };
  });
  const goodsAmount = products.reduce((sum, product) => sum + product.amount, 0);
  const refundAmount = parseSettlementAmount(order.refund);
  const freightAmount = parseSettlementAmount(order.freight);
  const adjustmentAmount = parseSettlementAmount(order.adjustment);
  return {
    products,
    goodsAmount,
    refundAmount,
    freightAmount,
    adjustmentAmount,
    payableAmount: goodsAmount + refundAmount + freightAmount + adjustmentAmount,
  };
}

export function getSupplierBillFinancialKey(settlementId, supplierId) {
  return supplierId == null ? settlementId : JSON.stringify([settlementId, supplierId]);
}

export function getSupplierBillFinancials(orders, pricingBySettlement) {
  return orders.reduce((bills, order) => {
    const financials = getPurchaseFinancials(order, pricingBySettlement[order.settlementId] ?? {});
    const key = getSupplierBillFinancialKey(order.settlementId, order.supplierId);
    const bill = bills[key] ?? {
      settlementId: order.settlementId,
      supplierId: order.supplierId,
      purchaseOrderCount: 0,
      goodsAmount: 0,
      refundAmount: 0,
      freightAmount: 0,
      adjustmentAmount: 0,
      payableAmount: 0,
    };
    bill.purchaseOrderCount += 1;
    for (const key of ["goodsAmount", "refundAmount", "freightAmount", "adjustmentAmount", "payableAmount"]) {
      bill[key] += financials[key];
    }
    bills[key] = bill;
    return bills;
  }, {});
}

export function getSupplierBillProductSummary(bill, orders, pricingBySettlement) {
  const selectedOrders = orders.filter((order) =>
    order.settlementId === bill.id && order.supplierId === bill.supplierId,
  );
  const products = new Map();
  let totalQuantity = 0;
  for (const order of selectedOrders) {
    const financials = getPurchaseFinancials(order, pricingBySettlement[bill.id] ?? {});
    order.products.forEach((product, index) => {
      const line = financials.products[index];
      const key = JSON.stringify([product.productId ?? product.name, product.sku, line.unitPrice]);
      const current = products.get(key);
      totalQuantity += line.quantity;
      if (current) {
        current.quantity += line.quantity;
        current.purchaseAmount += line.amount;
      } else {
        products.set(key, { ...product, quantity: line.quantity, unitPrice: line.unitPrice, purchaseAmount: line.amount });
      }
    });
  }
  const productKindCount = new Set([...products.values()].map((product) =>
    JSON.stringify([product.productId ?? product.name, product.sku]),
  )).size;
  return { purchaseOrderCount: selectedOrders.length, productKindCount, totalQuantity, products: [...products.values()] };
}

export function calculateCommission(baseAmount, rate, profitAmount) {
  const requestedAmount = Math.round(baseAmount * rate);
  const eligible = baseAmount > 0 && rate >= 0 && profitAmount >= requestedAmount;
  return { requestedAmount, amount: eligible ? requestedAmount : 0, eligible };
}

export function evaluateChannelCommission(orderStatus, hasPayment, hasClosedAfterSales, baseAmount, rate) {
  if (["退款", "已取消", "售后调整"].includes(orderStatus)) {
    return { status: "不计佣", amount: 0 };
  }
  if (orderStatus !== "已签收" || !hasPayment || !hasClosedAfterSales || baseAmount <= 0 || rate <= 0) {
    return { status: "待条件", amount: 0 };
  }
  return { status: "可计佣", amount: Math.round(baseAmount * rate) };
}
