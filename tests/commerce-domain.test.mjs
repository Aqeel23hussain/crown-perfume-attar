import test from 'node:test';
import assert from 'node:assert/strict';

import {
  Money,
  Product,
  Variant,
  Cart,
  CartItem,
  Order,
  validateIndianPincode,
  validateIndianMobile,
  PAN_INDIA_FREE_SHIPPING_THRESHOLD_PAISE,
  PAN_INDIA_STANDARD_SHIPPING_PAISE,
  SIGNATURE_FRAGRANCES,
  InMemoryProductRepository,
  InMemoryInventoryRepository,
  InMemoryOrderRepository,
} from '../packages/commerce-domain/src/index.ts';

import {
  SQLiteCrownDatabase,
  SQLiteProductRepository,
  SQLiteOrderRepository,
  SQLiteInventoryRepository,
} from '../packages/commerce-domain/src/server.ts';

test('Product & Variant Entities: Invariants and data models', () => {
  const prod = new Product({
    id: 'test_prod_1',
    slug: 'test-oud',
    name: 'Test Oud',
    arabicName: 'عود تجريبي',
    subtitle: 'Sample Oud for Testing',
    description: 'Long description of oud',
    story: 'Heritage story',
    category: 'pure_dehn_oud',
    olfactoryFamily: 'Spicy Oud',
    notes: { top: ['Smoke'], heart: ['Leather'], base: ['Wood'] },
    longevityHours: 24,
    sillage: 'Royal Majestic',
    origin: 'Cambodia',
    applicationRitual: 'Apply on wrists',
    imageUrl: '/test.webp',
    isSignature: true,
    featuredOrder: 1,
    isActive: true,
  });

  assert.equal(prod.slug, 'test-oud');
  assert.equal(prod.longevityHours, 24);
  assert.throws(() => new Product({ ...prod.toJSON(), id: '' }), /Product id is required/);

  const variant = new Variant({
    id: 'var_1',
    productId: 'test_prod_1',
    sku: 'TEST-SKU-1',
    title: '1 Tola 12ml',
    format: 'tola_oil',
    capacityMl: 12,
    priceInPaise: 1499900, // ₹14,999
    stockQuantity: 10,
    weightGrams: 100,
    isAvailable: true,
  });

  assert.equal(variant.priceInPaise, 1499900);
  assert.equal(variant.isInStock(), true);
  assert.equal(variant.canFulfill(5), true);
  assert.equal(variant.canFulfill(15), false);

  variant.decrementStock(3);
  assert.equal(variant.stockQuantity, 7);
  assert.throws(() => variant.decrementStock(10), /Insufficient stock/);
});

test('Cart Calculation: Integer arithmetic & PAN-India shipping thresholds', () => {
  const cart = new Cart();

  // Add 1 item of ₹1,199 (119,900 paise)
  cart.addItem({
    productId: 'prod_musk',
    variantId: 'var_musk_03',
    productSlug: 'musk-tahara-al-safwa',
    productName: 'Musk Tahara Al-Safwa',
    variantTitle: '1/4 Tola (3ml)',
    format: 'tola_oil',
    unitPriceInPaise: 119900,
    quantity: 1,
  });

  let summary = cart.getSummary();
  assert.equal(summary.subtotalInPaise, 119900);
  assert.equal(summary.isEligibleForFreeShipping, false);
  // Under ₹1,999 threshold -> standard shipping ₹150 (15,000 paise)
  assert.equal(summary.shippingInPaise, 15000);
  assert.equal(summary.totalInPaise, 134900); // 119900 + 15000 = 134900 (₹1,349)
  assert.equal(summary.freeShippingGapInPaise, 80000); // 199900 - 119900 = 80000 (₹800)

  // Add another item of ₹1,799 (179,900 paise) -> Subtotal becomes 299,800 paise (> ₹1,999)
  cart.addItem({
    productId: 'prod_amb',
    variantId: 'var_amb_03',
    productSlug: 'amber-al-haramain',
    productName: 'Amber Al-Haramain',
    variantTitle: '1/4 Tola (3ml)',
    format: 'tola_oil',
    unitPriceInPaise: 179900,
    quantity: 1,
  });

  summary = cart.getSummary();
  assert.equal(summary.subtotalInPaise, 299800); // ₹2,998
  assert.equal(summary.isEligibleForFreeShipping, true);
  assert.equal(summary.shippingInPaise, 0); // Free shipping
  assert.equal(summary.totalInPaise, 299800);
  assert.equal(summary.freeShippingGapInPaise, 0);

  // Apply Coupon MADINA10 (10% off)
  const applied = cart.applyCoupon('MADINA10');
  assert.equal(applied, true);

  summary = cart.getSummary();
  // 10% of 299,800 = 29,980 paise discount
  assert.equal(summary.discountInPaise, 29980);
  // Net subtotal = 299800 - 29980 = 269820 paise (still > 199900 paise, so free shipping remains)
  assert.equal(summary.shippingInPaise, 0);
  assert.equal(summary.totalInPaise, 269820); // ₹2,698.20
});

test('Indian Address & Phone Validation: Pincode and 10-digit mobile', () => {
  // Pincode
  assert.equal(validateIndianPincode('560001'), true);
  assert.equal(validateIndianPincode('110001'), true);
  assert.equal(validateIndianPincode('400001'), true);
  assert.equal(validateIndianPincode('012345'), false); // Cannot start with 0
  assert.equal(validateIndianPincode('56001'), false); // 5 digits
  assert.equal(validateIndianPincode('5600010'), false); // 7 digits
  assert.equal(validateIndianPincode('ABCDEF'), false);

  // Mobile
  assert.equal(validateIndianMobile('9876543210'), true);
  assert.equal(validateIndianMobile('+91 9876543210'), true);
  assert.equal(validateIndianMobile('919876543210'), true);
  assert.equal(validateIndianMobile('8123456789'), true);
  assert.equal(validateIndianMobile('7123456789'), true);
  assert.equal(validateIndianMobile('6123456789'), true);
  assert.equal(validateIndianMobile('5123456789'), false); // Cannot start with 5
  assert.equal(validateIndianMobile('98765'), false); // Too short
});

test('WhatsApp Assisted Order: Cryptographic tamper-proofing with HMAC-SHA256', async () => {
  const secret = 'super-secret-crown-hmac-key';
  const order = new Order({
    id: 'ord_123',
    orderNumber: 'CRN-2026-001',
    idempotencyKey: 'idemp_abc_123',
    customerName: 'Ahmad Al-Mansur',
    customerPhone: '9876543210',
    shippingAddress: {
      fullName: 'Ahmad Al-Mansur',
      phone: '9876543210',
      addressLine1: 'B-14 Al-Huda Heights, MG Road',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560001',
    },
    items: [
      {
        productId: 'prod_mkh',
        variantId: 'var_mkh_12',
        productSlug: 'mukhallat-madina',
        productName: 'Mukhallat Madina',
        variantTitle: '1 Tola',
        format: 'tola_oil',
        unitPriceInPaise: 649900,
        quantity: 1,
      },
    ],
    subtotalInPaise: 649900,
    discountInPaise: 0,
    shippingInPaise: 0,
    totalInPaise: 649900,
    status: 'PENDING',
    paymentMethod: 'WHATSAPP_ASSISTED',
  });

  const signature = await order.generateWhatsAppSignature(secret);
  assert.ok(signature.length === 64, 'HMAC-SHA256 signature must be 64 hex characters');

  // Verification succeeds with unaltered data
  const isValid = await Order.verifyWhatsAppSignature(
    order.orderNumber,
    order.total.amount,
    order.customerPhone,
    order.idempotencyKey,
    signature,
    secret
  );
  assert.equal(isValid, true, 'Original signature must be verified as valid');

  // Verification fails if customer maliciously alters price from ₹6,499 to ₹100
  const isTamperedTotal = await Order.verifyWhatsAppSignature(
    order.orderNumber,
    10000, // tampered total
    order.customerPhone,
    order.idempotencyKey,
    signature,
    secret
  );
  assert.equal(isTamperedTotal, false, 'Tampered price must be rejected');

  // Verification fails if phone number is altered
  const isTamperedPhone = await Order.verifyWhatsAppSignature(
    order.orderNumber,
    order.total.amount,
    '9876543211', // tampered phone
    order.idempotencyKey,
    signature,
    secret
  );
  assert.equal(isTamperedPhone, false, 'Tampered phone must be rejected');
});

test('SQLite Database & Repositories: Drizzle schema, seeding, and atomic transactions', async () => {
  const dbWrapper = new SQLiteCrownDatabase(':memory:');
  dbWrapper.seed();

  const productRepo = new SQLiteProductRepository(dbWrapper.db);
  const inventoryRepo = new SQLiteInventoryRepository(dbWrapper.db);
  const orderRepo = new SQLiteOrderRepository(dbWrapper.db);

  // 1. Verify 21 Products (11 perfumes, 9 attars, 1 combo) seeded
  const allProds = await productRepo.listAll();
  assert.equal(allProds.length, 21, 'Exactly 21 official products must be present');

  const crownImperial = await productRepo.findBySlug('crown-imperial-786-perfume-50ml');
  assert.ok(crownImperial !== null, 'Crown Imperial 786 must be found by slug');
  assert.equal(crownImperial.arabicName, 'عطر كراون امبريال 786');
  assert.equal(crownImperial.notes.top.includes('Kashmiri Saffron Threads'), true);

  // 2. Verify variants retrieval
  const variants = await productRepo.getVariantsByProductId(crownImperial.id);
  assert.equal(variants.length, 1, 'Crown Imperial 786 has 1 flacon variant');

  // 3. Test Atomic Inventory Reservations
  const tolaVariant = variants[0];
  assert.ok(tolaVariant !== undefined);

  const initialStock = await inventoryRepo.getStock(tolaVariant.id);
  assert.equal(initialStock, 50);

  // Reserve 5
  const reserved = await inventoryRepo.reserveStock(tolaVariant.id, 5);
  assert.equal(reserved, true);
  assert.equal(await inventoryRepo.getStock(tolaVariant.id), 45);

  // Attempting to reserve 50 when only 45 available fails
  const overReserve = await inventoryRepo.reserveStock(tolaVariant.id, 50);
  assert.equal(overReserve, false);
  assert.equal(await inventoryRepo.getStock(tolaVariant.id), 45, 'Stock must not decrement on failed reservation');

  // Test Batch Atomic Reservation (rolls back if one item fails)
  const cr7Variants = await productRepo.getVariantsByProductId('prod_cr7');
  const otherVariantId = cr7Variants[0]?.id ?? '';
  const batchSuccess = await inventoryRepo.batchReserve([
    { variantId: tolaVariant.id, quantity: 2 },
    { variantId: otherVariantId, quantity: 9999 }, // impossible quantity
  ]);
  assert.equal(batchSuccess, false, 'Batch must fail atomically if any item cannot be fulfilled');
  assert.equal(await inventoryRepo.getStock(tolaVariant.id), 45, 'tolaVariant stock must roll back cleanly');

  // 4. Test Orders and Idempotency
  const testOrder = new Order({
    id: 'ord_sql_1',
    orderNumber: 'CRN-2026-SQL01',
    idempotencyKey: 'idemp_key_999',
    customerName: 'Fatima Al-Zahra',
    customerPhone: '9825140115',
    shippingAddress: {
      fullName: 'Fatima Al-Zahra',
      phone: '9825140115',
      addressLine1: 'Villa 7, Green Glen',
      city: 'Ahmedabad',
      state: 'Gujarat',
      pincode: '380001',
    },
    items: [
      {
        productId: crownImperial.id,
        variantId: tolaVariant.id,
        productSlug: crownImperial.slug,
        productName: crownImperial.name,
        variantTitle: tolaVariant.title,
        format: tolaVariant.format,
        unitPriceInPaise: tolaVariant.priceInPaise,
        quantity: 1,
      },
    ],
    subtotalInPaise: tolaVariant.priceInPaise,
    discountInPaise: 0,
    shippingInPaise: 0,
    totalInPaise: tolaVariant.priceInPaise,
    status: 'PENDING',
    paymentMethod: 'ONLINE_GATEWAY',
  });

  await orderRepo.save(testOrder);

  // Retrieve by idempotency key
  const fetched = await orderRepo.findByIdempotencyKey('idemp_key_999');
  assert.ok(fetched !== null);
  assert.equal(fetched.orderNumber, 'CRN-2026-SQL01');
  assert.equal(fetched.status, 'PENDING');

  // Transition status to PAID
  await orderRepo.updateStatus(fetched.id, 'PAID', 'pay_rzp_test_12345');
  const paidOrder = await orderRepo.findById(fetched.id);
  assert.ok(paidOrder !== null);
  assert.equal(paidOrder.status, 'PAID');
  assert.equal(paidOrder.paymentId, 'pay_rzp_test_12345');

  dbWrapper.close();
});
