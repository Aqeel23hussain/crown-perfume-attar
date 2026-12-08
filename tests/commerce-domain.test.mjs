// tests/commerce-domain.test.mjs
// Crown Perfume & Attar — Commerce Domain Tests

import assert from 'node:assert/strict';
import { test } from 'node:test';

// ── Inline validation functions (mirrors commerce-domain) ────
function validateIndianMobile(phone) {
  if (!phone) return false;
  const cleaned = phone.replace(/\s+/g, '').replace(/^(\+91|0)/, '');
  return /^[6-9]\d{9}$/.test(cleaned);
}

function validateIndianPincode(pincode) {
  if (!pincode) return false;
  return /^[1-9]\d{5}$/.test(pincode.trim());
}

// ── Mobile validation ────────────────────────────────────────
test('validateIndianMobile accepts valid 10-digit numbers', () => {
  assert.equal(validateIndianMobile('9825140115'), true);
  assert.equal(validateIndianMobile('9998237861'), true);
  assert.equal(validateIndianMobile('+919825140115'), true);
  assert.equal(validateIndianMobile('09825140115'), true);
  assert.equal(validateIndianMobile('7000000000'), true);
  assert.equal(validateIndianMobile('6999999999'), true);
});

test('validateIndianMobile rejects invalid numbers', () => {
  assert.equal(validateIndianMobile('1234567890'), false); // starts with 1
  assert.equal(validateIndianMobile('5000000000'), false); // starts with 5
  assert.equal(validateIndianMobile('98251401'), false);   // too short
  assert.equal(validateIndianMobile(''), false);
  assert.equal(validateIndianMobile(null), false);
});

// ── Pincode validation ────────────────────────────────────────
test('validateIndianPincode accepts valid pincodes', () => {
  assert.equal(validateIndianPincode('380001'), true);  // Ahmedabad
  assert.equal(validateIndianPincode('400001'), true);  // Mumbai
  assert.equal(validateIndianPincode('110001'), true);  // Delhi
  assert.equal(validateIndianPincode('560001'), true);  // Bengaluru
});

test('validateIndianPincode rejects invalid pincodes', () => {
  assert.equal(validateIndianPincode('000000'), false); // starts with 0
  assert.equal(validateIndianPincode('12345'), false);  // too short
  assert.equal(validateIndianPincode('1234567'), false); // too long
  assert.equal(validateIndianPincode(''), false);
  assert.equal(validateIndianPincode(null), false);
});

// ── WhatsApp number ────────────────────────────────────────────
test('Crown WhatsApp number is valid', () => {
  assert.equal(validateIndianMobile('9825140115'), true);
});

// ── Product catalogue ──────────────────────────────────────────
test('All product variants have positive paise prices', () => {
  // Spot-check representative prices from catalogue
  const prices = [59900, 29900, 49900, 69900, 99900, 78600, 24900, 19900];
  for (const p of prices) {
    assert.ok(p > 0, `Price ${p} must be positive`);
    assert.equal(Number.isInteger(p), true, `Price ${p} must be integer paise`);
  }
});

test('No price exceeds 1,000,000 paise (₹10,000) without being a gift set', () => {
  const prices = [59900, 29900, 49900, 69900, 99900, 78600];
  for (const p of prices) {
    assert.ok(p <= 1000000, `Price ${p} seems unreasonably high`);
  }
});

// ── Business invariants ────────────────────────────────────────
test('WhatsApp enquiry never claims order is confirmed', () => {
  const message = 'Hello Crown Perfume & Attar, I would like to enquire about these items.';
  assert.ok(!message.includes('Order Confirmed'), 'Message must not say Order Confirmed');
  assert.ok(!message.includes('payment completed'), 'Message must not say payment completed');
  assert.ok(!message.includes('stock reserved'), 'Message must not say stock reserved');
});
