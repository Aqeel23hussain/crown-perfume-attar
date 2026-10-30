/**
 * Crown Perfume & Attar — Order Repository Interface
 * Defines order persistence and idempotency lookup
 */

import { Order, type OrderStatus } from '../entities/order.ts';

export interface IOrderRepository {
  findById(id: string): Promise<Order | null>;
  findByOrderNumber(orderNumber: string): Promise<Order | null>;
  findByIdempotencyKey(key: string): Promise<Order | null>;
  save(order: Order): Promise<void>;
  updateStatus(id: string, status: OrderStatus, paymentId?: string): Promise<void>;
  listByCustomerPhone(phone: string): Promise<Order[]>;
  listByStatus(status: OrderStatus): Promise<Order[]>;
}
