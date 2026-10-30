/**
 * Crown Perfume & Attar — Order Entity & Cryptographic WhatsApp Tamper-Proofing
 * Enforces server-authoritative integrity and strict Indian shipping address validation.
 * 100% Isomorphic: uses Web Crypto API (globalThis.crypto.subtle) without node:crypto.
 */

import { Money, type Paise } from '../value-objects/money.ts';
import { type CartItemProps } from './cart.ts';
import { validateIndianPincode, validateIndianMobile } from '../value-objects/validators.ts';

export { validateIndianPincode, validateIndianMobile };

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
   * Uses Web Crypto API (globalThis.crypto.subtle).
   */
  public async generateWhatsAppSignature(secret: string): Promise<string> {
    const payload = `${this.orderNumber}:${this.total.amount}:${this.customerPhone}:${this.idempotencyKey}`;
    return Order.computeHmacSha256(payload, secret);
  }

  /**
   * Cryptographically verifies WhatsApp Assisted Checkout order payload with constant-time equality.
   */
  public static async verifyWhatsAppSignature(
    orderNumber: string,
    totalPaise: number,
    customerPhone: string,
    idempotencyKey: string,
    providedSignature: string,
    secret: string
  ): Promise<boolean> {
    const payload = `${orderNumber}:${totalPaise}:${customerPhone}:${idempotencyKey}`;
    const expectedSignature = await Order.computeHmacSha256(payload, secret);

    if (expectedSignature.length !== providedSignature.length) {
      return false;
    }

    // Constant-time comparison to prevent timing attacks
    let mismatch = 0;
    for (let i = 0; i < expectedSignature.length; i++) {
      mismatch |= expectedSignature.charCodeAt(i) ^ providedSignature.charCodeAt(i);
    }
    return mismatch === 0;
  }

  private static async computeHmacSha256(data: string, secret: string): Promise<string> {
    const enc = new TextEncoder();
    const cryptoSubtle = globalThis.crypto?.subtle;
    if (!cryptoSubtle) {
      throw new Error('Web Crypto API is not available in the current environment');
    }

    const key = await cryptoSubtle.importKey(
      'raw',
      enc.encode(secret),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['sign']
    );

    const sig = await cryptoSubtle.sign('HMAC', key, enc.encode(data));
    return Array.from(new Uint8Array(sig))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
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
