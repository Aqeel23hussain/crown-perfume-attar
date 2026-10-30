/**
 * Crown Perfume & Attar — Order Entity & Cryptographic WhatsApp Tamper-Proofing
 * Enforces server-authoritative integrity and strict Indian shipping address validation.
 */

import { Money, type Paise } from '../value-objects/money.ts';
import { type CartItemProps } from './cart.ts';
import { createHmac, timingSafeEqual } from 'node:crypto';

export type OrderStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'PAID'
  | 'DISPATCHED'
  | 'DELIVERED'
  | 'CANCELLED';

export type PaymentMethod =
  | 'ONLINE_GATEWAY'
  | 'WHATSAPP_ASSISTED';

export interface ShippingAddress {
  fullName: string;
  phone: string;
  email?: string;
  addressLine1: string;
  addressLine2?: string;
  landmark?: string;
  city: string;
  state: string;
  pincode: string;
}

export function validateIndianPincode(pincode: string): boolean {
  // Indian PIN codes are strictly 6 digits, first digit 1-9
  return /^[1-9][0-9]{5}$/.test(pincode.trim());
}

export function validateIndianMobile(phone: string): boolean {
  // Standard Indian 10-digit mobile number, first digit 6-9
  const cleaned = phone.replace(/[\s\-\+]/g, '');
  const tenDigit = cleaned.length === 12 && cleaned.startsWith('91') 
    ? cleaned.slice(2) 
    : cleaned;
  return /^[6-9]\d{9}$/.test(tenDigit);
}

export interface OrderProps {
  id: string;
  orderNumber: string;
  idempotencyKey: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  shippingAddress: ShippingAddress;
  items: CartItemProps[];
  subtotalInPaise: number;
  discountInPaise: number;
  shippingInPaise: number;
  totalInPaise: number;
  appliedCoupon?: string;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  paymentId?: string;
  notes?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export class Order {
  public readonly id: string;
  public readonly orderNumber: string;
  public readonly idempotencyKey: string;
  public readonly customerName: string;
  public readonly customerPhone: string;
  public readonly customerEmail?: string;
  public readonly shippingAddress: ShippingAddress;
  public readonly items: CartItemProps[];
  public readonly subtotal: Money;
  public readonly discount: Money;
  public readonly shipping: Money;
  public readonly total: Money;
  public readonly appliedCoupon?: string;
  private _status: OrderStatus;
  public readonly paymentMethod: PaymentMethod;
  private _paymentId?: string;
  public readonly notes?: string;
  public readonly createdAt: Date;
  public readonly updatedAt: Date;

  constructor(props: OrderProps) {
    if (!props.id) throw new Error('Order id is required');
    if (!props.orderNumber) throw new Error('Order orderNumber is required');
    if (!props.idempotencyKey) throw new Error('Order idempotencyKey is required');
    if (!validateIndianMobile(props.customerPhone)) {
      throw new Error(`Invalid Indian mobile number: ${props.customerPhone}`);
    }
    if (!validateIndianPincode(props.shippingAddress.pincode)) {
      throw new Error(`Invalid Indian PIN code: ${props.shippingAddress.pincode}`);
    }
    if (props.items.length === 0) {
      throw new Error('Order must contain at least one item');
    }

    this.id = props.id;
    this.orderNumber = props.orderNumber;
    this.idempotencyKey = props.idempotencyKey;
    this.customerName = props.customerName;
    this.customerPhone = props.customerPhone;
    this.customerEmail = props.customerEmail;
    this.shippingAddress = { ...props.shippingAddress };
    this.items = [...props.items];
    this.subtotal = Money.fromPaise(props.subtotalInPaise);
    this.discount = Money.fromPaise(props.discountInPaise);
    this.shipping = Money.fromPaise(props.shippingInPaise);
    this.total = Money.fromPaise(props.totalInPaise);
    this.appliedCoupon = props.appliedCoupon;
    this._status = props.status;
    this.paymentMethod = props.paymentMethod;
    this._paymentId = props.paymentId;
    this.notes = props.notes;
    this.createdAt = props.createdAt ?? new Date();
    this.updatedAt = props.updatedAt ?? new Date();
  }

  public get status(): OrderStatus {
    return this._status;
  }

  public get paymentId(): string | undefined {
    return this._paymentId;
  }

  public markAsPaid(paymentId: string): void {
    if (!paymentId || paymentId.trim() === '') {
      throw new Error('Payment id is required to mark order as paid');
    }
    if (this._status === 'CANCELLED') {
      throw new Error('Cannot mark a cancelled order as paid');
    }
    this._status = 'PAID';
    this._paymentId = paymentId;
  }

  public markAsDispatched(): void {
    if (this._status !== 'PAID' && this._status !== 'CONFIRMED') {
      throw new Error(`Cannot dispatch order in ${this._status} status`);
    }
    this._status = 'DISPATCHED';
  }

  public markAsDelivered(): void {
    if (this._status !== 'DISPATCHED') {
      throw new Error(`Cannot deliver order that has not been dispatched`);
    }
    this._status = 'DELIVERED';
  }

  public cancel(reason: string): void {
    if (this._status === 'DELIVERED') {
      throw new Error('Cannot cancel an order that has already been delivered');
    }
    this._status = 'CANCELLED';
  }

  /**
   * Generates a tamper-proof HMAC-SHA256 signature for WhatsApp Assisted Checkout payloads.
   */
  public generateWhatsAppSignature(secret: string): string {
    const payload = `${this.orderNumber}:${this.total.amount}:${this.customerPhone}:${this.idempotencyKey}`;
    return createHmac('sha256', secret).update(payload).digest('hex');
  }

  /**
   * Cryptographically verifies WhatsApp Assisted Checkout order payload with constant-time equality.
   */
  public static verifyWhatsAppSignature(
    orderNumber: string,
    totalPaise: number,
    customerPhone: string,
    idempotencyKey: string,
    providedSignature: string,
    secret: string
  ): boolean {
    const payload = `${orderNumber}:${totalPaise}:${customerPhone}:${idempotencyKey}`;
    const expectedSignature = createHmac('sha256', secret).update(payload).digest('hex');

    const expectedBuffer = Buffer.from(expectedSignature, 'utf-8');
    const providedBuffer = Buffer.from(providedSignature, 'utf-8');

    if (expectedBuffer.length !== providedBuffer.length) {
      return false;
    }
    return timingSafeEqual(expectedBuffer, providedBuffer);
  }

  public toJSON(): OrderProps {
    return {
      id: this.id,
      orderNumber: this.orderNumber,
      idempotencyKey: this.idempotencyKey,
      customerName: this.customerName,
      customerPhone: this.customerPhone,
      customerEmail: this.customerEmail,
      shippingAddress: this.shippingAddress,
      items: this.items,
      subtotalInPaise: this.subtotal.amount,
      discountInPaise: this.discount.amount,
      shippingInPaise: this.shipping.amount,
      totalInPaise: this.total.amount,
      appliedCoupon: this.appliedCoupon,
      status: this._status,
      paymentMethod: this.paymentMethod,
      paymentId: this._paymentId,
      notes: this.notes,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }
}
