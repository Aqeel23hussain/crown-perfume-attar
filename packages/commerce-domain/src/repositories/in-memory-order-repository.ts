/**
 * Crown Perfume & Attar — In-Memory Order Repository
 * Enforces order idempotency lookup and status transitions
 */

import { Order } from '../entities/order.ts';
import type { OrderStatus } from '../entities/order.ts';
import type { IOrderRepository } from './order-repository.interface.ts';

export class InMemoryOrderRepository implements IOrderRepository {
  private orders: Map<string, Order> = new Map();
  private idempotencyIndex: Map<string, string> = new Map(); // idempotencyKey -> orderId
  private orderNumberIndex: Map<string, string> = new Map(); // orderNumber -> orderId

  public async findById(id: string): Promise<Order | null> {
    const order = this.orders.get(id);
    return order ?? null;
  }

  public async findByOrderNumber(orderNumber: string): Promise<Order | null> {
    const orderId = this.orderNumberIndex.get(orderNumber);
    if (!orderId) return null;
    return this.findById(orderId);
  }

  public async findByIdempotencyKey(key: string): Promise<Order | null> {
    const orderId = this.idempotencyIndex.get(key);
    if (!orderId) return null;
    return this.findById(orderId);
  }

  public async save(order: Order): Promise<void> {
    const existingByIdempotency = this.idempotencyIndex.get(order.idempotencyKey);
    if (existingByIdempotency && existingByIdempotency !== order.id) {
      throw new Error(`Order idempotency violation: key ${order.idempotencyKey} already used for order ${existingByIdempotency}`);
    }

    this.orders.set(order.id, order);
    this.idempotencyIndex.set(order.idempotencyKey, order.id);
    this.orderNumberIndex.set(order.orderNumber, order.id);
  }

  public async updateStatus(id: string, status: OrderStatus, paymentId?: string): Promise<void> {
    const order = this.orders.get(id);
    if (!order) {
      throw new Error(`Order ${id} not found`);
    }

    if (status === 'PAID') {
      if (!paymentId) throw new Error('paymentId is required for PAID status');
      order.markAsPaid(paymentId);
    } else if (status === 'DISPATCHED') {
      order.markAsDispatched();
    } else if (status === 'DELIVERED') {
      order.markAsDelivered();
    } else if (status === 'CANCELLED') {
      order.cancel('Status update requested');
    }
  }

  public async listByCustomerPhone(phone: string): Promise<Order[]> {
    return Array.from(this.orders.values()).filter(o => o.customerPhone === phone);
  }

  public async listByStatus(status: OrderStatus): Promise<Order[]> {
    return Array.from(this.orders.values()).filter(o => o.status === status);
  }
}
