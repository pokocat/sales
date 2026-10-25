export function isChannelOrderOverdue(order, now = Date.now()) {
  if (order.cancellation || !["待处理", "处理中", "待发货"].includes(order.status) || !order.actionDueAt) return false;
  const dueAt = Date.parse(order.actionDueAt);
  return Number.isFinite(dueAt) && dueAt < now;
}
