import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getExtraQuantityForTier,
  getOrderPurchaseQuantity,
  getRequiredPurchaseQuantity,
} from './orderPurchaseMath.mjs';

test('order shortage is purchased even when it is below supplier MOQ', () => {
  assert.equal(getRequiredPurchaseQuantity(4, 10), 10);
  assert.equal(getOrderPurchaseQuantity(4, 0, 10), 10);
});

test('extra stock is separate from the order shortage', () => {
  assert.equal(getOrderPurchaseQuantity(32, 8, 10), 40);
  assert.equal(getExtraQuantityForTier(32, 10, 50), 18);
});

test('optional stock does not silently inflate to MOQ', () => {
  assert.equal(getRequiredPurchaseQuantity(0, 10), 0);
  assert.equal(getOrderPurchaseQuantity(0, 0, 10), 0);
  assert.equal(getOrderPurchaseQuantity(0, 4, 10), 4);
});

test('selecting a tier respects both the MOQ and current order shortage', () => {
  assert.equal(getExtraQuantityForTier(0, 10, 50), 50);
  assert.equal(getExtraQuantityForTier(42, 10, 30), 0);
  assert.equal(getExtraQuantityForTier(42, 10, 50), 8);
});
