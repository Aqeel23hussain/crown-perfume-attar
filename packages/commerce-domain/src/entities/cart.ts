/**
 * Crown Perfume & Attar — Cart Entity & Calculations
 * Enforces strict integer paise arithmetic and server-side shipping rules.
 */

import { Money, type Paise } from '../value-objects/money.ts';
import { type ProductFormat } from './variant.ts';

export const PAN_INDIA_FREE_SHIPPING_THRESHOLD_PAISE = 199900 as Paise; // ₹1,999
export const PAN_INDIA_STANDARD_SHIPPING_PAISE = 15000 as Paise; // ₹150

export interface CartItemProps {
  productId: string;
  variantId: string;
  productSlug: string;
  productName: string;
  variantTitle: string;
  format: ProductFormat;
  unitPriceInPaise: number;
  quantity: number;
  imageUrl?: string;
}

export class CartItem {
  public readonly productId: string;
  public readonly variantId: string;
  public readonly productSlug: string;
  public readonly productName: string;
  public readonly variantTitle: string;
  public readonly format: ProductFormat;
  public readonly unitPrice: Money;
  private _quantity: number;
  public readonly imageUrl?: string;

  constructor(props: CartItemProps) {
    if (!props.productId) throw new Error('CartItem productId is required');
    if (!props.variantId) throw new Error('CartItem variantId is required');
    if (props.quantity <= 0) throw new RangeError('Quantity must be greater than zero');

    this.productId = props.productId;
    this.variantId = props.variantId;
    this.productSlug = props.productSlug;
    this.productName = props.productName;
    this.variantTitle = props.variantTitle;
    this.format = props.format;
    this.unitPrice = Money.fromPaise(props.unitPriceInPaise);
    this._quantity = Math.floor(props.quantity);
    this.imageUrl = props.imageUrl;
  }

  public get quantity(): number {
    return this._quantity;
  }

  public get unitPriceInPaise(): Paise {
    return this.unitPrice.amount;
  }

  public get lineTotal(): Money {
    return this.unitPrice.multiply(this._quantity);
  }

  public get lineTotalInPaise(): Paise {
    return this.lineTotal.amount;
  }

  public setQuantity(newQuantity: number): void {
    if (newQuantity <= 0) {
      throw new RangeError('Quantity must be greater than zero');
    }
    this._quantity = Math.floor(newQuantity);
  }

  public toJSON(): CartItemProps {
    return {
      productId: this.productId,
      variantId: this.variantId,
      productSlug: this.productSlug,
      productName: this.productName,
      variantTitle: this.variantTitle,
      format: this.format,
      unitPriceInPaise: this.unitPrice.amount,
      quantity: this._quantity,
      imageUrl: this.imageUrl,
    };
  }
}

export interface CouponRule {
  code: string;
  discountPercent: number;
  description: string;
}

export const VALID_COUPONS: Record<string, CouponRule> = {
  'MADINA10': { code: 'MADINA10', discountPercent: 10, description: '10% Welcome Blessing' },
  'ROYAL15': { code: 'ROYAL15', discountPercent: 15, description: '15% Royal Connoisseur Privilege' },
};

export interface CartSummary {
  items: CartItemProps[];
  itemCount: number;
  subtotalInPaise: Paise;
  discountInPaise: Paise;
  shippingInPaise: Paise;
  totalInPaise: Paise;
  isEligibleForFreeShipping: boolean;
  freeShippingGapInPaise: Paise;
  appliedCoupon?: string;
}

export class Cart {
  private _items: Map<string, CartItem> = new Map();
  private _couponCode?: string;

  constructor(initialItems: CartItemProps[] = [], couponCode?: string) {
    for (const item of initialItems) {
      this.addItem(item);
    }
    if (couponCode) {
      this.applyCoupon(couponCode);
    }
  }

  public addItem(itemProps: CartItemProps): void {
    const existing = this._items.get(itemProps.variantId);
    if (existing) {
      existing.setQuantity(existing.quantity + itemProps.quantity);
    } else {
      this._items.set(itemProps.variantId, new CartItem(itemProps));
    }
  }

  public updateQuantity(variantId: string, quantity: number): void {
    const existing = this._items.get(variantId);
    if (!existing) return;
    if (quantity <= 0) {
      this.removeItem(variantId);
    } else {
      existing.setQuantity(quantity);
    }
  }

  public removeItem(variantId: string): void {
    this._items.delete(variantId);
  }

  public clear(): void {
    this._items.clear();
    this._couponCode = undefined;
  }

  public applyCoupon(code: string): boolean {
    const normalized = code.trim().toUpperCase();
    if (VALID_COUPONS[normalized]) {
      this._couponCode = normalized;
      return true;
    }
    return false;
  }

  public removeCoupon(): void {
    this._couponCode = undefined;
  }

  public get subtotal(): Money {
    let sum = Money.zero();
    for (const item of this._items.values()) {
      sum = sum.add(item.lineTotal);
    }
    return sum;
  }

  public get discount(): Money {
    if (!this._couponCode) return Money.zero();
    const coupon = VALID_COUPONS[this._couponCode];
    if (!coupon) return Money.zero();
    const sub = this.subtotal;
    const discounted = sub.applyDiscountPercent(coupon.discountPercent);
    return sub.subtract(discounted);
  }

  public get shipping(): Money {
    if (this._items.size === 0) return Money.zero();
    const subAfterDiscount = this.subtotal.subtract(this.discount);
    if (subAfterDiscount.amount >= PAN_INDIA_FREE_SHIPPING_THRESHOLD_PAISE) {
      return Money.zero();
    }
    return Money.fromPaise(PAN_INDIA_STANDARD_SHIPPING_PAISE);
  }

  public get total(): Money {
    if (this._items.size === 0) return Money.zero();
    const afterDiscount = this.subtotal.subtract(this.discount);
    return afterDiscount.add(this.shipping);
  }

  public getSummary(): CartSummary {
    const sub = this.subtotal;
    const disc = this.discount;
    const net = sub.subtract(disc);
    const isFree = net.amount >= PAN_INDIA_FREE_SHIPPING_THRESHOLD_PAISE;
    const gap = isFree 
      ? (0 as Paise) 
      : ((PAN_INDIA_FREE_SHIPPING_THRESHOLD_PAISE - net.amount) as Paise);

    return {
      items: Array.from(this._items.values()).map(i => i.toJSON()),
      itemCount: Array.from(this._items.values()).reduce((acc, i) => acc + i.quantity, 0),
      subtotalInPaise: sub.amount,
      discountInPaise: disc.amount,
      shippingInPaise: this.shipping.amount,
      totalInPaise: this.total.amount,
      isEligibleForFreeShipping: isFree,
      freeShippingGapInPaise: gap,
      appliedCoupon: this._couponCode,
    };
  }
}
