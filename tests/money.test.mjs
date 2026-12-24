// Crown Perfume & Attar — actual money and enquiry-domain tests.

import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  Cart,
  composeEnquiryWhatsAppMessage,
  formatINR,
  paiseToINR,
  toPaise,
} from '../packages/commerce-domain/src/index.ts';

const sampleItem = {
  variantId: 'variant-test-50ml',
  productSlug: 'test-fragrance',
  productName: 'Test Fragrance',
  variantTitle: '50ml Spray',
  unitPriceInPaise: 59900,
  quantity: 2,
};

test('INR to paise conversion rounds correctly', () => {
  assert.equal(toPaise(599.99), 59999);
  assert.equal(paiseToINR(toPaise(599.99)), 599.99);
});

test('formatINR uses Indian currency formatting', () => {
  assert.match(formatINR(59900), /599/);
  assert.match(formatINR(59900), /₹/);
});

test('enquiry bag subtotal uses displayed item prices only', () => {
  const cart = new Cart([sampleItem]);
  const summary = cart.getSummary();

  assert.equal(summary.itemCount, 2);
  assert.equal(summary.subtotalInPaise, 119800);
  assert.deepEqual(Object.keys(summary).sort(), ['itemCount', 'items', 'subtotalInPaise']);
});

test('different custom gift-set selections remain separate enquiry lines', () => {
  const cart = new Cart();
  cart.addItem({ ...sampleItem, variantId: 'combo:attar-a-attar-b-attar-c', productName: 'Three-Attar Gift Set' });
  cart.addItem({ ...sampleItem, variantId: 'combo:attar-a-attar-b-attar-d', productName: 'Three-Attar Gift Set' });

  const summary = cart.getSummary();
  assert.equal(summary.items.length, 2);
  assert.notEqual(summary.items[0].variantId, summary.items[1].variantId);
});

test('enquiry bag rejects malformed persisted items and clamps quantities', () => {
  const cart = new Cart([
    sampleItem,
    { ...sampleItem, variantId: 'negative-price', unitPriceInPaise: -1 },
    { ...sampleItem, variantId: 'fractional-price', unitPriceInPaise: 10.5 },
    { ...sampleItem, variantId: 'invalid-quantity', quantity: Number.NaN },
    null,
    'not-an-item',
  ]);

  const summary = cart.getSummary();
  assert.equal(summary.items.length, 1);
  assert.equal(summary.subtotalInPaise, 119800);

  cart.addItem({ ...sampleItem, variantId: 'too-many', quantity: 500 });
  assert.equal(cart.getSummary().items.find((item) => item.variantId === 'too-many')?.quantity, 99);

  cart.addItem({ ...sampleItem, variantId: 'invalid-add', unitPriceInPaise: 0 });
  assert.equal(cart.getSummary().items.some((item) => item.variantId === 'invalid-add'), false);
});

test('enquiry message does not invent shipping, discount or payable totals', () => {
  const message = composeEnquiryWhatsAppMessage(new Cart([sampleItem]).getSummary());

  assert.match(message, /Displayed item subtotal/);
  assert.match(message, /delivery options and charges/);
  assert.match(message, /no order or payment is confirmed/i);
  assert.doesNotMatch(message, /shipping estimate|free delivery|coupon|total payable/i);
});
