// Crown Perfume & Attar — tests against the actual commerce-domain module.

import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  SIGNATURE_FRAGRANCES,
  buildWhatsAppEnquiryURL,
  composeEnquiryWhatsAppMessage,
  validateIndianMobile,
  validateIndianPincode,
  validateAttarComboSelection,
} from '../packages/commerce-domain/src/index.ts';

test('validateIndianMobile accepts valid Indian mobile numbers', () => {
  for (const phone of ['9825140115', '9998237861', '+919825140115', '09825140115']) {
    assert.equal(validateIndianMobile(phone), true, phone);
  }
});

test('validateIndianMobile rejects invalid numbers', () => {
  for (const phone of ['1234567890', '5000000000', '98251401', '', null]) {
    assert.equal(validateIndianMobile(phone), false);
  }
});

test('validateIndianPincode accepts valid six-digit pincodes', () => {
  for (const pincode of ['380001', '400001', '110001', '560001']) {
    assert.equal(validateIndianPincode(pincode), true, pincode);
  }
});

test('validateIndianPincode rejects invalid pincodes', () => {
  for (const pincode of ['000000', '12345', '1234567', '', null]) {
    assert.equal(validateIndianPincode(pincode), false);
  }
});

test('catalogue contains products with positive integer paise prices', () => {
  assert.equal(SIGNATURE_FRAGRANCES.length, 25);
  for (const item of SIGNATURE_FRAGRANCES) {
    assert.ok(item.product.id);
    assert.ok(item.product.slug);
    assert.ok(item.variants.length > 0);
    for (const variant of item.variants) {
      assert.ok(Number.isSafeInteger(variant.priceInPaise));
      assert.ok(variant.priceInPaise > 0);
    }
  }
});

test('custom gift set requires exactly three distinct eligible attars', () => {
  const eligibleIds = SIGNATURE_FRAGRANCES
    .filter((item) =>
      item.product.category === 'attar_10ml' &&
      (item.variants[0]?.priceInPaise ?? Number.POSITIVE_INFINITY) <= 35000
    )
    .slice(0, 3)
    .map((item) => item.product.id);

  assert.equal(eligibleIds.length, 3, 'catalogue must provide at least three eligible attars');
  assert.equal(validateAttarComboSelection(eligibleIds), true);
  assert.equal(validateAttarComboSelection(eligibleIds.slice(0, 2)), false);
  assert.equal(validateAttarComboSelection([eligibleIds[0], eligibleIds[0], eligibleIds[2]]), false);
  assert.equal(
    validateAttarComboSelection([eligibleIds[0], eligibleIds[1], SIGNATURE_FRAGRANCES.find((item) => item.product.category === 'perfume_50ml')?.product.id ?? 'not-a-product']),
    false
  );
  assert.equal(validateAttarComboSelection(['missing-1', 'missing-2', 'missing-3']), false);
});

test('WhatsApp enquiry is not represented as a confirmed order', () => {
  const summary = {
    items: [{
      variantId: 'test-variant',
      productSlug: 'test-fragrance',
      productName: 'Test Fragrance',
      variantTitle: '50ml Spray',
      unitPriceInPaise: 59900,
      quantity: 1,
    }],
    itemCount: 1,
    subtotalInPaise: 59900,
  };
  const message = composeEnquiryWhatsAppMessage(summary);
  const url = buildWhatsAppEnquiryURL(summary);

  assert.match(message, /enquire about the following items/i);
  assert.match(message, /final price, delivery options and charges/i);
  assert.match(message, /no order or payment is confirmed/i);
  assert.match(url, /^https:\/\/wa\.me\/919825140115\?text=/);
  assert.doesNotMatch(message, /Order Confirmed|payment completed|stock reserved/i);
});
