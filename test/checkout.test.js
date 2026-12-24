import test from 'node:test';
import assert from 'node:assert/strict';
import { checkout } from '../src/checkout.js';

test('sums line items in integer cents', () => {
  const order = checkout([{priceCents: 125, quantity: 2}, {priceCents: 99, quantity: 1}]);
  assert.equal(order.totalCents, 349);
  assert.match(order.orderId, /^[a-f0-9-]{36}$/);
});

test('rejects an empty cart', () => assert.throws(() => checkout([]), /Empty cart/));
test('rejects fractional quantities', () => {
  assert.throws(() => checkout([{priceCents: 5, quantity: 1.5}]), /Invalid/);
});
test('rejects unsafe totals', () => {
  assert.throws(() => checkout([{priceCents: Number.MAX_SAFE_INTEGER, quantity: 2}]), /too large/);
});
