import assert from "node:assert/strict";
import test from "node:test";
import {
  allocateSettlementAmount,
  calculateCommission,
  evaluateChannelCommission,
  getPurchaseFinancials,
  getSupplierBillFinancials,
} from "./settlementMath.mjs";

test("purchase lines and supplier bills reconcile from the same costs", () => {
  const orders = [
    { settlementId: "S1", products: [{ name: "A", quantity: "2件" }], refund: "−¥10", freight: "+¥6", adjustment: "¥0" },
    { settlementId: "S1", products: [{ name: "B", quantity: "1件" }], refund: "¥0", freight: "+¥4", adjustment: "补发 ¥3" },
  ];
  const prices = { S1: { A: 40, B: 30 } };
  const lines = orders.map((order) => getPurchaseFinancials(order, prices.S1));
  const bill = getSupplierBillFinancials(orders, prices).S1;
  assert.equal(bill.purchaseOrderCount, 2);
  assert.equal(bill.goodsAmount, 110);
  assert.equal(bill.payableAmount, 113);
  assert.equal(lines.reduce((sum, line) => sum + line.payableAmount, 0), bill.payableAmount);
});

test("allocated fees retain exact purchase order totals", () => {
  for (const amount of [440, -1080, 360]) {
    assert.equal(allocateSettlementAmount(amount, [1800, 3900, 4200, 1800, 5700]).reduce((sum, part) => sum + part, 0), amount);
  }
});

test("commission follows its displayed rate and cannot exceed profit", () => {
  assert.deepEqual(calculateCommission(12000, 0.1, 2640), { requestedAmount: 1200, amount: 1200, eligible: true });
  assert.deepEqual(calculateCommission(12000, 0.1, 500), { requestedAmount: 1200, amount: 0, eligible: false });
});

test("channel commission requires payment, completed delivery, and closed after-sales", () => {
  assert.deepEqual(evaluateChannelCommission("已签收", true, true, 1860, 0.03), { status: "可计佣", amount: 56 });
  assert.deepEqual(evaluateChannelCommission("已发货", true, true, 1860, 0.03), { status: "待条件", amount: 0 });
  assert.deepEqual(evaluateChannelCommission("已签收", false, true, 1860, 0.03), { status: "待条件", amount: 0 });
  assert.deepEqual(evaluateChannelCommission("退款", true, true, 1860, 0.03), { status: "不计佣", amount: 0 });
});
