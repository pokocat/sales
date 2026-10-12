export function getRequiredPurchaseQuantity(shortage, minPurchase) {
  return shortage > 0 ? Math.max(shortage, minPurchase) : 0;
}

export function getOrderPurchaseQuantity(shortage, extraQuantity, minPurchase) {
  if (shortage > 0) return Math.max(shortage + extraQuantity, minPurchase);
  return extraQuantity;
}

export function getExtraQuantityForTier(shortage, minPurchase, tierQuantity) {
  return Math.max(0, Math.max(shortage, minPurchase, tierQuantity) - shortage);
}
