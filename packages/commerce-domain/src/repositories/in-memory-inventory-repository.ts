/**
 * Crown Perfume & Attar — In-Memory Inventory Repository
 * Atomic stock reservation and release
 */

import type { IInventoryRepository, InventoryItemReservation } from './inventory-repository.interface.ts';
import { SIGNATURE_FRAGRANCES } from '../database/seed.ts';

export class InMemoryInventoryRepository implements IInventoryRepository {
  private stock: Map<string, number> = new Map(); // variantId -> quantity

  constructor(autoSeed: boolean = true) {
    if (autoSeed) {
      this.seedDefaultStock();
    }
  }

  public seedDefaultStock(): void {
    for (const item of SIGNATURE_FRAGRANCES) {
      for (const variant of item.variants) {
        this.stock.set(variant.id, variant.stockQuantity);
      }
    }
  }

  public async getStock(variantId: string): Promise<number> {
    return this.stock.get(variantId) ?? 0;
  }

  public async reserveStock(variantId: string, quantity: number): Promise<boolean> {
    if (quantity <= 0) return false;
    const current = this.stock.get(variantId) ?? 0;
    if (current < quantity) {
      return false;
    }
    this.stock.set(variantId, current - quantity);
    return true;
  }

  public async releaseStock(variantId: string, quantity: number): Promise<void> {
    if (quantity <= 0) return;
    const current = this.stock.get(variantId) ?? 0;
    this.stock.set(variantId, current + quantity);
  }

  public async batchReserve(items: InventoryItemReservation[]): Promise<boolean> {
    // 1. Verify all items can be fulfilled before mutating
    for (const item of items) {
      const current = this.stock.get(item.variantId) ?? 0;
      if (current < item.quantity) {
        return false; // Atomic rollback: abort before mutating any item
      }
    }

    // 2. Decrement all items
    for (const item of items) {
      const current = this.stock.get(item.variantId) ?? 0;
      this.stock.set(item.variantId, current - item.quantity);
    }
    return true;
  }

  public async batchRelease(items: InventoryItemReservation[]): Promise<void> {
    for (const item of items) {
      const current = this.stock.get(item.variantId) ?? 0;
      this.stock.set(item.variantId, current + item.quantity);
    }
  }
}
