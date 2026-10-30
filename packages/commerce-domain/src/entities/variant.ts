/**
 * Crown Perfume & Attar — Variant Entity
 * Represents specific purchase formats (Tola pure oil, Extrait spray flacon, Bakhoor)
 */

import { Money, type Paise } from '../value-objects/money.ts';

export type ProductFormat = 'tola_oil' | 'spray_flacon' | 'bakhoor_chips' | 'combo_set';

export interface VariantProps {
  id: string;
  productId: string;
  sku: string;
  title: string;
  format: ProductFormat;
  capacityMl: number;
  priceInPaise: number;
  compareAtPriceInPaise?: number;
  stockQuantity: number;
  weightGrams: number;
  isAvailable: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export class Variant {
  public readonly id: string;
  public readonly productId: string;
  public readonly sku: string;
  public readonly title: string;
  public readonly format: ProductFormat;
  public readonly capacityMl: number;
  public readonly price: Money;
  public readonly compareAtPrice?: Money;
  private _stockQuantity: number;
  public readonly weightGrams: number;
  public readonly isAvailable: boolean;
  public readonly createdAt: Date;
  public readonly updatedAt: Date;

  constructor(props: VariantProps) {
    if (!props.id || props.id.trim() === '') throw new Error('Variant id is required');
    if (!props.productId || props.productId.trim() === '') throw new Error('Variant productId is required');
    if (!props.sku || props.sku.trim() === '') throw new Error('Variant sku is required');
    if (props.stockQuantity < 0) throw new RangeError('Stock quantity cannot be negative');
    if (props.capacityMl <= 0) throw new RangeError('Capacity must be greater than zero');

    this.id = props.id;
    this.productId = props.productId;
    this.sku = props.sku;
    this.title = props.title;
    this.format = props.format;
    this.capacityMl = props.capacityMl;
    this.price = Money.fromPaise(props.priceInPaise);
    this.compareAtPrice = props.compareAtPriceInPaise !== undefined 
      ? Money.fromPaise(props.compareAtPriceInPaise) 
      : undefined;
    this._stockQuantity = props.stockQuantity;
    this.weightGrams = props.weightGrams;
    this.isAvailable = props.isAvailable && props.stockQuantity > 0;
    this.createdAt = props.createdAt ?? new Date();
    this.updatedAt = props.updatedAt ?? new Date();
  }

  public get stockQuantity(): number {
    return this._stockQuantity;
  }

  public get priceInPaise(): Paise {
    return this.price.amount;
  }

  public isInStock(): boolean {
    return this._stockQuantity > 0 && this.isAvailable;
  }

  public canFulfill(quantity: number): boolean {
    if (quantity <= 0) return false;
    return this._stockQuantity >= quantity;
  }

  public decrementStock(quantity: number): void {
    if (quantity <= 0) throw new RangeError('Decrement quantity must be positive');
    if (quantity > this._stockQuantity) {
      throw new Error(`Insufficient stock for SKU ${this.sku}. Requested: ${quantity}, Available: ${this._stockQuantity}`);
    }
    this._stockQuantity -= quantity;
  }

  public toJSON(): VariantProps {
    return {
      id: this.id,
      productId: this.productId,
      sku: this.sku,
      title: this.title,
      format: this.format,
      capacityMl: this.capacityMl,
      priceInPaise: this.price.amount,
      compareAtPriceInPaise: this.compareAtPrice?.amount,
      stockQuantity: this._stockQuantity,
      weightGrams: this.weightGrams,
      isAvailable: this.isAvailable,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }
}
