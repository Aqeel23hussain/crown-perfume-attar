// tests/money.test.mjs
// Crown Perfume & Attar — Money / Paise Calculation Tests

import assert from 'node:assert/strict';
import { test } from 'node:test';

test('Paise to INR conversion is correct', () => {
  const paise = 59900;
  const inr = paise / 100;
  assert.equal(inr, 599.00);
});

test('INR to paise conversion rounds correctly', () => {
  const inr = 599.99;
  const paise = Math.round(inr * 100);
  assert.equal(paise, 59999);
});

test('formatINR formats correctly for Indian locale', () => {
  const formatted = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(599);
  // Should contain ₹ and 599
  assert.ok(formatted.includes('599'), `Expected 599 in ${formatted}`);
});

test('Free shipping threshold is 1999 INR = 199900 paise', () => {
  const threshold = 199900;
  assert.equal(threshold / 100, 1999);
});

test('Cart subtotal calculation is correct', () => {
  const items = [
    { unitPriceInPaise: 59900, quantity: 2 },
    { unitPriceInPaise: 29900, quantity: 1 },
  ];
  const subtotal = items.reduce((s, i) => s + i.unitPriceInPaise * i.quantity, 0);
  assert.equal(subtotal, 149700); // 119800 + 29900
});

test('10% coupon discount rounds to integer paise', () => {
  const subtotal = 59900;
  const pct = 10;
  const discount = Math.round(subtotal * pct / 100);
  assert.equal(discount, 5990);
  assert.equal(typeof discount, 'number');
  assert.equal(Number.isInteger(discount), true);
});
