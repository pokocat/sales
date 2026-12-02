import { strict as assert } from "node:assert";
import { test } from "node:test";
import { isChannelOrderOverdue } from "./channelOrderStatus.mjs";

test("only active orders with an elapsed valid deadline are overdue", () => {
  const now = Date.parse("2026-10-20T12:00:00+08:00");
  const order = { status: "待发货", actionDueAt: "2026-10-20T11:00:00+08:00" };
  assert.equal(isChannelOrderOverdue(order, now), true);
  assert.equal(isChannelOrderOverdue({ ...order, status: "已完成" }, now), false);
  assert.equal(isChannelOrderOverdue({ ...order, cancellation: {} }, now), false);
  assert.equal(isChannelOrderOverdue({ ...order, actionDueAt: undefined }, now), false);
  assert.equal(isChannelOrderOverdue({ ...order, actionDueAt: "invalid" }, now), false);
  assert.equal(isChannelOrderOverdue({ ...order, actionDueAt: "2026-10-20T12:00:00+08:00" }, now), false);
});
