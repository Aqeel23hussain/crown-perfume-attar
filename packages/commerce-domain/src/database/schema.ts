/**
 * Crown Perfume & Attar — Drizzle ORM Schema (SQLite / Cloudflare D1)
 * Hexagonal Persistence Layer: Strictly integer paise for currency values.
 */

import { sqliteTable, text, integer, index, uniqueIndex } from 'drizzle-orm/sqlite-core';

export const products = sqliteTable('products', {
  id: text('id').primaryKey(),
  slug: text('slug').notNull(),
  name: text('name').notNull(),
  arabicName: text('arabic_name').notNull(),
  subtitle: text('subtitle').notNull(),
  description: text('description').notNull(),
  story: text('story').notNull(),
  category: text('category').notNull(),
  olfactoryFamily: text('olfactory_family').notNull(),
  topNotes: text('top_notes').notNull(), // JSON array string
  heartNotes: text('heart_notes').notNull(), // JSON array string
  baseNotes: text('base_notes').notNull(), // JSON array string
  longevityHours: integer('longevity_hours').notNull(),
  sillage: text('sillage').notNull(),
  origin: text('origin').notNull(),
  applicationRitual: text('application_ritual').notNull(),
  imageUrl: text('image_url').notNull(),
  isSignature: integer('is_signature', { mode: 'boolean' }).notNull().default(false),
  featuredOrder: integer('featured_order').notNull().default(0),
  isActive: integer('is_active', { mode: 'boolean' }).notNull().default(true),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
}, (table) => [
  uniqueIndex('idx_products_slug').on(table.slug),
  index('idx_products_category').on(table.category),
  index('idx_products_is_signature').on(table.isSignature),
]);

export const variants = sqliteTable('variants', {
  id: text('id').primaryKey(),
  productId: text('product_id').notNull().references(() => products.id, { onDelete: 'cascade' }),
  sku: text('sku').notNull(),
  title: text('title').notNull(),
  format: text('format').notNull(),
  capacityMl: integer('capacity_ml').notNull(),
  priceInPaise: integer('price_in_paise').notNull(),
  compareAtPriceInPaise: integer('compare_at_price_in_paise'),
  stockQuantity: integer('stock_quantity').notNull().default(0),
  weightGrams: integer('weight_grams').notNull().default(100),
  isAvailable: integer('is_available', { mode: 'boolean' }).notNull().default(true),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
}, (table) => [
  uniqueIndex('idx_variants_sku').on(table.sku),
  index('idx_variants_product_id').on(table.productId),
]);

export const orders = sqliteTable('orders', {
  id: text('id').primaryKey(),
  orderNumber: text('order_number').notNull(),
  idempotencyKey: text('idempotency_key').notNull(),
  customerName: text('customer_name').notNull(),
  customerPhone: text('customer_phone').notNull(),
  customerEmail: text('customer_email'),
  shippingAddress: text('shipping_address').notNull(), // JSON
  items: text('items').notNull(), // JSON
  subtotalInPaise: integer('subtotal_in_paise').notNull(),
  discountInPaise: integer('discount_in_paise').notNull().default(0),
  shippingInPaise: integer('shipping_in_paise').notNull().default(0),
  totalInPaise: integer('total_in_paise').notNull(),
  appliedCoupon: text('applied_coupon'),
  status: text('status').notNull().default('PENDING'),
  paymentMethod: text('payment_method').notNull(),
  paymentId: text('payment_id'),
  notes: text('notes'),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
}, (table) => [
  uniqueIndex('idx_orders_order_number').on(table.orderNumber),
  uniqueIndex('idx_orders_idempotency_key').on(table.idempotencyKey),
  index('idx_orders_customer_phone').on(table.customerPhone),
  index('idx_orders_status').on(table.status),
  index('idx_orders_created_at').on(table.createdAt),
]);

export const agentTasks = sqliteTable('agent_tasks', {
  id: text('id').primaryKey(),
  agentId: text('agent_id').notNull(),
  taskType: text('task_type').notNull(),
  status: text('status').notNull().default('PENDING'),
  payload: text('payload').notNull(),
  result: text('result'),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
}, (table) => [
  index('idx_agent_tasks_status').on(table.status),
  index('idx_agent_tasks_created_at').on(table.createdAt),
]);

export const agentPendingApprovals = sqliteTable('agent_pending_approvals', {
  id: text('id').primaryKey(),
  taskId: text('task_id').notNull().references(() => agentTasks.id, { onDelete: 'cascade' }),
  actionType: text('action_type').notNull(),
  proposedPayload: text('proposed_payload').notNull(),
  status: text('status').notNull().default('PENDING'),
  reviewedBy: text('reviewed_by'),
  reviewedAt: text('reviewed_at'),
  createdAt: text('created_at').notNull(),
}, (table) => [
  index('idx_agent_pending_approvals_status').on(table.status),
]);

export const analyticsEvents = sqliteTable('analytics_events', {
  id: text('id').primaryKey(),
  eventName: text('event_name').notNull(),
  sessionId: text('session_id').notNull(),
  payload: text('payload').notNull(),
  createdAt: text('created_at').notNull(),
}, (table) => [
  index('idx_analytics_events_name').on(table.eventName),
  index('idx_analytics_events_created_at').on(table.createdAt),
]);
