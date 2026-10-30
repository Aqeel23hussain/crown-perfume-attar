import test from 'node:test';
import assert from 'node:assert/strict';
import { Money } from '../packages/commerce-domain/src/value-objects/money.ts';

test('Money Value Object: Initializes from integer paise correctly', () => {
  const price = Money.fromPaise(149900); // ₹1,499.00
  assert.equal(price.amount, 149900);
  assert.equal(price.inRupees, 1499);
});

test('Money Value Object: Converts rupees to integer paise without floating point drift', () => {
  const price = Money.fromRupees(1499);
  assert.equal(price.amount, 149900);
});

test('Money Value Object: Arithmetic operations maintain integer paise precision', () => {
  const item1 = Money.fromPaise(189900); // ₹1,899
  const item2 = Money.fromPaise(429900); // ₹4,299
  const total = item1.add(item2);

  assert.equal(total.amount, 619800);
  assert.equal(total.inRupees, 6198);

  const discounted = total.applyDiscountPercent(10); // 10% off 6198 = 5578.20 -> 557820 paise
  assert.equal(discounted.amount, 557820);
});

test('Money Value Object: Rejects negative values and non-integers', () => {
  assert.throws(() => Money.fromPaise(100.55), TypeError);
  assert.throws(() => Money.fromPaise(-500), RangeError);
});
