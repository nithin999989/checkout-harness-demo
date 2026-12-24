import { v4 as randomUUID } from 'uuid';

export function checkout(items) {
  if (!Array.isArray(items) || !items.length) throw new RangeError('Empty cart');
  let totalCents = 0;
  for (const { priceCents, quantity } of items) {
    if (!Number.isSafeInteger(priceCents) || priceCents < 0 ||
        !Number.isSafeInteger(quantity) || quantity < 1) {
      throw new RangeError('Invalid price or quantity');
    }
    totalCents += priceCents * quantity;
    if (!Number.isSafeInteger(totalCents)) throw new RangeError('Total too large');
  }
  return { orderId: randomUUID(), totalCents };
}
