/**
 * Crown Perfume & Attar — SQLite Database & Repository Implementations
 * Built on Node 24 native node:sqlite. Matches Cloudflare D1 SQLite dialect.
 */

import { DatabaseSync } from 'node:sqlite';
import { Product } from '../entities/product.ts';
import type { ProductProps, FragranceCategory } from '../entities/product.ts';
import { Variant } from '../entities/variant.ts';
import type { VariantProps } from '../entities/variant.ts';
import { Order } from '../entities/order.ts';
import type { OrderProps, OrderStatus } from '../entities/order.ts';
import type { IProductRepository, ListProductsOptions } from '../repositories/product-repository.interface.ts';
import type { IOrderRepository } from '../repositories/order-repository.interface.ts';
import type { IInventoryRepository, InventoryItemReservation } from '../repositories/inventory-repository.interface.ts';
import { SIGNATURE_FRAGRANCES } from './seed.ts';

export class SQLiteCrownDatabase {
  public readonly db: DatabaseSync;

  constructor(location: string = ':memory:') {
    this.db = new DatabaseSync(location);
    this.migrate();
  }

  public migrate(): void {
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS products (
        id TEXT PRIMARY KEY,
        slug TEXT NOT NULL UNIQUE,
        name TEXT NOT NULL,
        arabic_name TEXT NOT NULL,
        subtitle TEXT NOT NULL,
        description TEXT NOT NULL,
        story TEXT NOT NULL,
        category TEXT NOT NULL,
        olfactory_family TEXT NOT NULL,
        top_notes TEXT NOT NULL,
        heart_notes TEXT NOT NULL,
        base_notes TEXT NOT NULL,
        longevity_hours INTEGER NOT NULL,
        sillage TEXT NOT NULL,
        origin TEXT NOT NULL,
        application_ritual TEXT NOT NULL,
        image_url TEXT NOT NULL,
        is_signature INTEGER NOT NULL DEFAULT 0,
        featured_order INTEGER NOT NULL DEFAULT 0,
        is_active INTEGER NOT NULL DEFAULT 1,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE UNIQUE INDEX IF NOT EXISTS idx_products_slug ON products(slug);
      CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
      CREATE INDEX IF NOT EXISTS idx_products_is_signature ON products(is_signature);

      CREATE TABLE IF NOT EXISTS variants (
        id TEXT PRIMARY KEY,
        product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
        sku TEXT NOT NULL UNIQUE,
        title TEXT NOT NULL,
        format TEXT NOT NULL,
        capacity_ml INTEGER NOT NULL,
        price_in_paise INTEGER NOT NULL,
        compare_at_price_in_paise INTEGER,
        stock_quantity INTEGER NOT NULL DEFAULT 0,
        weight_grams INTEGER NOT NULL DEFAULT 100,
        is_available INTEGER NOT NULL DEFAULT 1,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE UNIQUE INDEX IF NOT EXISTS idx_variants_sku ON variants(sku);
      CREATE INDEX IF NOT EXISTS idx_variants_product_id ON variants(product_id);

      CREATE TABLE IF NOT EXISTS orders (
        id TEXT PRIMARY KEY,
        order_number TEXT NOT NULL UNIQUE,
        idempotency_key TEXT NOT NULL UNIQUE,
        customer_name TEXT NOT NULL,
        customer_phone TEXT NOT NULL,
        customer_email TEXT,
        shipping_address TEXT NOT NULL,
        items TEXT NOT NULL,
        subtotal_in_paise INTEGER NOT NULL,
        discount_in_paise INTEGER NOT NULL DEFAULT 0,
        shipping_in_paise INTEGER NOT NULL DEFAULT 0,
        total_in_paise INTEGER NOT NULL,
        applied_coupon TEXT,
        status TEXT NOT NULL DEFAULT 'PENDING',
        payment_method TEXT NOT NULL,
        payment_id TEXT,
        notes TEXT,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE UNIQUE INDEX IF NOT EXISTS idx_orders_order_number ON orders(order_number);
      CREATE UNIQUE INDEX IF NOT EXISTS idx_orders_idempotency_key ON orders(idempotency_key);
      CREATE INDEX IF NOT EXISTS idx_orders_customer_phone ON orders(customer_phone);
      CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
      CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at);

      CREATE TABLE IF NOT EXISTS agent_tasks (
        id TEXT PRIMARY KEY,
        agent_id TEXT NOT NULL,
        task_type TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'PENDING',
        payload TEXT NOT NULL,
        result TEXT,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS agent_pending_approvals (
        id TEXT PRIMARY KEY,
        task_id TEXT NOT NULL REFERENCES agent_tasks(id) ON DELETE CASCADE,
        action_type TEXT NOT NULL,
        proposed_payload TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'PENDING',
        reviewed_by TEXT,
        reviewed_at TEXT,
        created_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS analytics_events (
        id TEXT PRIMARY KEY,
        event_name TEXT NOT NULL,
        session_id TEXT NOT NULL,
        payload TEXT NOT NULL,
        created_at TEXT NOT NULL
      );
    `);
  }

  public seed(): void {
    const checkStmt = this.db.prepare('SELECT COUNT(*) as count FROM products');
    const result = checkStmt.get() as { count: number };
    if (result.count > 0) return; // already seeded

    const insertProd = this.db.prepare(`
      INSERT INTO products (
        id, slug, name, arabic_name, subtitle, description, story,
        category, olfactory_family, top_notes, heart_notes, base_notes,
        longevity_hours, sillage, origin, application_ritual, image_url,
        is_signature, featured_order, is_active, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const insertVar = this.db.prepare(`
      INSERT INTO variants (
        id, product_id, sku, title, format, capacity_ml,
        price_in_paise, compare_at_price_in_paise, stock_quantity,
        weight_grams, is_available, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const item of SIGNATURE_FRAGRANCES) {
      const p = item.product;
      const now = new Date().toISOString();
      insertProd.run(
        p.id,
        p.slug,
        p.name,
        p.arabicName,
        p.subtitle,
        p.description,
        p.story,
        p.category,
        p.olfactoryFamily,
        JSON.stringify(p.notes.top),
        JSON.stringify(p.notes.heart),
        JSON.stringify(p.notes.base),
        p.longevityHours,
        p.sillage,
        p.origin,
        p.applicationRitual,
        p.imageUrl,
        p.isSignature ? 1 : 0,
        p.featuredOrder,
        p.isActive ? 1 : 0,
        p.createdAt?.toISOString() ?? now,
        p.updatedAt?.toISOString() ?? now
      );

      for (const v of item.variants) {
        insertVar.run(
          v.id,
          v.productId,
          v.sku,
          v.title,
          v.format,
          v.capacityMl,
          v.priceInPaise,
          v.compareAtPriceInPaise ?? null,
          v.stockQuantity,
          v.weightGrams,
          v.isAvailable ? 1 : 0,
          v.createdAt?.toISOString() ?? now,
          v.updatedAt?.toISOString() ?? now
        );
      }
    }
  }

  public close(): void {
    this.db.close();
  }
}

export class SQLiteProductRepository implements IProductRepository {
  private readonly db: DatabaseSync;

  constructor(db: DatabaseSync) {
    this.db = db;
  }

  public async findById(id: string): Promise<Product | null> {
    const stmt = this.db.prepare('SELECT * FROM products WHERE id = ?');
    const row = stmt.get(id) as Record<string, unknown> | undefined;
    if (!row) return null;
    return this.mapProductRow(row);
  }

  public async findBySlug(slug: string): Promise<Product | null> {
    const stmt = this.db.prepare('SELECT * FROM products WHERE slug = ?');
    const row = stmt.get(slug) as Record<string, unknown> | undefined;
    if (!row) return null;
    return this.mapProductRow(row);
  }

  public async listAll(options?: ListProductsOptions): Promise<Product[]> {
    let sql = 'SELECT * FROM products WHERE is_active = 1';
    const params: (string | number)[] = [];

    if (options?.category) {
      sql += ' AND category = ?';
      params.push(options.category);
    }
    if (options?.onlySignature) {
      sql += ' AND is_signature = 1';
    }

    sql += ' ORDER BY featured_order ASC';

    if (options?.limit !== undefined) {
      sql += ' LIMIT ?';
      params.push(options.limit);
      if (options?.offset !== undefined) {
        sql += ' OFFSET ?';
        params.push(options.offset);
      }
    }

    const stmt = this.db.prepare(sql);
    const rows = stmt.all(...params) as Record<string, unknown>[];
    return rows.map(r => this.mapProductRow(r));
  }

  public async getVariantsByProductId(productId: string): Promise<Variant[]> {
    const stmt = this.db.prepare('SELECT * FROM variants WHERE product_id = ? ORDER BY capacity_ml ASC');
    const rows = stmt.all(productId) as Record<string, unknown>[];
    return rows.map(r => this.mapVariantRow(r));
  }

  public async getVariantById(variantId: string): Promise<Variant | null> {
    const stmt = this.db.prepare('SELECT * FROM variants WHERE id = ?');
    const row = stmt.get(variantId) as Record<string, unknown> | undefined;
    if (!row) return null;
    return this.mapVariantRow(row);
  }

  public async save(product: Product): Promise<void> {
    const stmt = this.db.prepare(`
      INSERT OR REPLACE INTO products (
        id, slug, name, arabic_name, subtitle, description, story,
        category, olfactory_family, top_notes, heart_notes, base_notes,
        longevity_hours, sillage, origin, application_ritual, image_url,
        is_signature, featured_order, is_active, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    stmt.run(
      product.id,
      product.slug,
      product.name,
      product.arabicName,
      product.subtitle,
      product.description,
      product.story,
      product.category,
      product.olfactoryFamily,
      JSON.stringify(product.notes.top),
      JSON.stringify(product.notes.heart),
      JSON.stringify(product.notes.base),
      product.longevityHours,
      product.sillage,
      product.origin,
      product.applicationRitual,
      product.imageUrl,
      product.isSignature ? 1 : 0,
      product.featuredOrder,
      product.isActive ? 1 : 0,
      product.createdAt.toISOString(),
      product.updatedAt.toISOString()
    );
  }

  public async saveVariant(variant: Variant): Promise<void> {
    const stmt = this.db.prepare(`
      INSERT OR REPLACE INTO variants (
        id, product_id, sku, title, format, capacity_ml,
        price_in_paise, compare_at_price_in_paise, stock_quantity,
        weight_grams, is_available, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    stmt.run(
      variant.id,
      variant.productId,
      variant.sku,
      variant.title,
      variant.format,
      variant.capacityMl,
      variant.priceInPaise,
      variant.compareAtPrice?.amount ?? null,
      variant.stockQuantity,
      variant.weightGrams,
      variant.isAvailable ? 1 : 0,
      variant.createdAt.toISOString(),
      variant.updatedAt.toISOString()
    );
  }

  private mapProductRow(r: Record<string, unknown>): Product {
    return new Product({
      id: r.id as string,
      slug: r.slug as string,
      name: r.name as string,
      arabicName: r.arabic_name as string,
      subtitle: r.subtitle as string,
      description: r.description as string,
      story: r.story as string,
      category: r.category as FragranceCategory,
      olfactoryFamily: r.olfactory_family as any,
      notes: {
        top: JSON.parse(r.top_notes as string),
        heart: JSON.parse(r.heart_notes as string),
        base: JSON.parse(r.base_notes as string),
      },
      longevityHours: Number(r.longevity_hours),
      sillage: r.sillage as any,
      origin: r.origin as string,
      applicationRitual: r.application_ritual as string,
      imageUrl: r.image_url as string,
      isSignature: Boolean(r.is_signature),
      featuredOrder: Number(r.featured_order),
      isActive: Boolean(r.is_active),
      createdAt: new Date(r.created_at as string),
      updatedAt: new Date(r.updated_at as string),
    });
  }

  private mapVariantRow(r: Record<string, unknown>): Variant {
    return new Variant({
      id: r.id as string,
      productId: r.product_id as string,
      sku: r.sku as string,
      title: r.title as string,
      format: r.format as any,
      capacityMl: Number(r.capacity_ml),
      priceInPaise: Number(r.price_in_paise),
      compareAtPriceInPaise: r.compare_at_price_in_paise ? Number(r.compare_at_price_in_paise) : undefined,
      stockQuantity: Number(r.stock_quantity),
      weightGrams: Number(r.weight_grams),
      isAvailable: Boolean(r.is_available),
      createdAt: new Date(r.created_at as string),
      updatedAt: new Date(r.updated_at as string),
    });
  }
}

export class SQLiteOrderRepository implements IOrderRepository {
  private readonly db: DatabaseSync;

  constructor(db: DatabaseSync) {
    this.db = db;
  }

  public async findById(id: string): Promise<Order | null> {
    const stmt = this.db.prepare('SELECT * FROM orders WHERE id = ?');
    const row = stmt.get(id) as Record<string, unknown> | undefined;
    if (!row) return null;
    return this.mapOrderRow(row);
  }

  public async findByOrderNumber(orderNumber: string): Promise<Order | null> {
    const stmt = this.db.prepare('SELECT * FROM orders WHERE order_number = ?');
    const row = stmt.get(orderNumber) as Record<string, unknown> | undefined;
    if (!row) return null;
    return this.mapOrderRow(row);
  }

  public async findByIdempotencyKey(key: string): Promise<Order | null> {
    const stmt = this.db.prepare('SELECT * FROM orders WHERE idempotency_key = ?');
    const row = stmt.get(key) as Record<string, unknown> | undefined;
    if (!row) return null;
    return this.mapOrderRow(row);
  }

  public async save(order: Order): Promise<void> {
    const stmt = this.db.prepare(`
      INSERT OR REPLACE INTO orders (
        id, order_number, idempotency_key, customer_name, customer_phone, customer_email,
        shipping_address, items, subtotal_in_paise, discount_in_paise, shipping_in_paise,
        total_in_paise, applied_coupon, status, payment_method, payment_id, notes,
        created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    stmt.run(
      order.id,
      order.orderNumber,
      order.idempotencyKey,
      order.customerName,
      order.customerPhone,
      order.customerEmail ?? null,
      JSON.stringify(order.shippingAddress),
      JSON.stringify(order.items),
      order.subtotal.amount,
      order.discount.amount,
      order.shipping.amount,
      order.total.amount,
      order.appliedCoupon ?? null,
      order.status,
      order.paymentMethod,
      order.paymentId ?? null,
      order.notes ?? null,
      order.createdAt.toISOString(),
      order.updatedAt.toISOString()
    );
  }

  public async updateStatus(id: string, status: OrderStatus, paymentId?: string): Promise<void> {
    const now = new Date().toISOString();
    if (status === 'PAID' && paymentId) {
      const stmt = this.db.prepare('UPDATE orders SET status = ?, payment_id = ?, updated_at = ? WHERE id = ?');
      stmt.run(status, paymentId, now, id);
    } else {
      const stmt = this.db.prepare('UPDATE orders SET status = ?, updated_at = ? WHERE id = ?');
      stmt.run(status, now, id);
    }
  }

  public async listByCustomerPhone(phone: string): Promise<Order[]> {
    const stmt = this.db.prepare('SELECT * FROM orders WHERE customer_phone = ? ORDER BY created_at DESC');
    const rows = stmt.all(phone) as Record<string, unknown>[];
    return rows.map(r => this.mapOrderRow(r));
  }

  public async listByStatus(status: OrderStatus): Promise<Order[]> {
    const stmt = this.db.prepare('SELECT * FROM orders WHERE status = ? ORDER BY created_at DESC');
    const rows = stmt.all(status) as Record<string, unknown>[];
    return rows.map(r => this.mapOrderRow(r));
  }

  private mapOrderRow(r: Record<string, unknown>): Order {
    return new Order({
      id: r.id as string,
      orderNumber: r.order_number as string,
      idempotencyKey: r.idempotency_key as string,
      customerName: r.customer_name as string,
      customerPhone: r.customer_phone as string,
      customerEmail: r.customer_email as string | undefined,
      shippingAddress: JSON.parse(r.shipping_address as string),
      items: JSON.parse(r.items as string),
      subtotalInPaise: Number(r.subtotal_in_paise),
      discountInPaise: Number(r.discount_in_paise),
      shippingInPaise: Number(r.shipping_in_paise),
      totalInPaise: Number(r.total_in_paise),
      appliedCoupon: r.applied_coupon as string | undefined,
      status: r.status as OrderStatus,
      paymentMethod: r.payment_method as any,
      paymentId: r.payment_id as string | undefined,
      notes: r.notes as string | undefined,
      createdAt: new Date(r.created_at as string),
      updatedAt: new Date(r.updated_at as string),
    });
  }
}

export class SQLiteInventoryRepository implements IInventoryRepository {
  private readonly db: DatabaseSync;

  constructor(db: DatabaseSync) {
    this.db = db;
  }

  public async getStock(variantId: string): Promise<number> {
    const stmt = this.db.prepare('SELECT stock_quantity FROM variants WHERE id = ?');
    const row = stmt.get(variantId) as { stock_quantity: number } | undefined;
    return row?.stock_quantity ?? 0;
  }

  public async reserveStock(variantId: string, quantity: number): Promise<boolean> {
    if (quantity <= 0) return false;
    // Atomic check-and-decrement
    const stmt = this.db.prepare(`
      UPDATE variants 
      SET stock_quantity = stock_quantity - ? 
      WHERE id = ? AND stock_quantity >= ?
    `);
    const info = stmt.run(quantity, variantId, quantity);
    return Number(info.changes) > 0;
  }

  public async releaseStock(variantId: string, quantity: number): Promise<void> {
    if (quantity <= 0) return;
    const stmt = this.db.prepare('UPDATE variants SET stock_quantity = stock_quantity + ? WHERE id = ?');
    stmt.run(quantity, variantId);
  }

  public async batchReserve(items: InventoryItemReservation[]): Promise<boolean> {
    if (items.length === 0) return true;
    
    // SQLite transaction for atomic reservation
    this.db.exec('BEGIN TRANSACTION;');
    try {
      for (const item of items) {
        const stmt = this.db.prepare(`
          UPDATE variants 
          SET stock_quantity = stock_quantity - ? 
          WHERE id = ? AND stock_quantity >= ?
        `);
        const info = stmt.run(item.quantity, item.variantId, item.quantity);
        if (Number(info.changes) === 0) {
          // Insufficient stock on this item — rollback
          this.db.exec('ROLLBACK;');
          return false;
        }
      }
      this.db.exec('COMMIT;');
      return true;
    } catch {
      this.db.exec('ROLLBACK;');
      return false;
    }
  }

  public async batchRelease(items: InventoryItemReservation[]): Promise<void> {
    if (items.length === 0) return;
    this.db.exec('BEGIN TRANSACTION;');
    try {
      const stmt = this.db.prepare('UPDATE variants SET stock_quantity = stock_quantity + ? WHERE id = ?');
      for (const item of items) {
        stmt.run(item.quantity, item.variantId);
      }
      this.db.exec('COMMIT;');
    } catch {
      this.db.exec('ROLLBACK;');
    }
  }
}
