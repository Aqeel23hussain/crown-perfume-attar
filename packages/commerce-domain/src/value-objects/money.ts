/**
 * Crown Perfume & Attar — Integer Paise Monetary Invariance
 * Hard Constraint HC-06: 1 INR = 100 paise. Zero floating-point arithmetic.
 */

export type Paise = number & { readonly __brand: unique symbol };

export class Money {
  private readonly _amount: Paise;

  private constructor(amountInPaise: number) {
    if (!Number.isInteger(amountInPaise)) {
      throw new TypeError(`Monetary values must be integer paise. Received: ${amountInPaise}`);
    }
    if (amountInPaise < 0) {
      throw new RangeError(`Monetary values cannot be negative. Received: ${amountInPaise}`);
    }
    this._amount = amountInPaise as Paise;
  }

  public static fromPaise(amountInPaise: number): Money {
    if (!Number.isInteger(amountInPaise)) {
      throw new TypeError(`Monetary values must be integer paise. Received: ${amountInPaise}`);
    }
    return new Money(amountInPaise);
  }

  public static fromRupees(rupees: number): Money {
    return new Money(Math.round(rupees * 100));
  }

  public static zero(): Money {
    return new Money(0);
  }

  public get amount(): Paise {
    return this._amount;
  }

  public get inRupees(): number {
    return this._amount / 100;
  }

  public add(other: Money): Money {
    return new Money(this._amount + other._amount);
  }

  public subtract(other: Money): Money {
    const result = this._amount - other._amount;
    if (result < 0) {
      throw new RangeError(`Subtraction results in negative money: ${this._amount} - ${other._amount}`);
    }
    return new Money(result);
  }

  public multiply(factor: number): Money {
    if (factor < 0) {
      throw new RangeError('Multiplication factor cannot be negative');
    }
    return new Money(Math.round(this._amount * factor));
  }

  /**
   * Applies a percentage discount (e.g. 10 for 10% off)
   * Calculation is done with integer rounding.
   */
  public applyDiscountPercent(percent: number): Money {
    if (percent < 0 || percent > 100) {
      throw new RangeError(`Discount percent must be between 0 and 100. Received: ${percent}`);
    }
    const discountPaise = Math.round((this._amount * percent) / 100);
    return new Money(this._amount - discountPaise);
  }

  public formatINR(): string {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(this.inRupees);
  }

  public equals(other: Money): boolean {
    return this._amount === other._amount;
  }
}
