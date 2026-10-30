/**
 * Crown Perfume & Attar — Inventory Repository Interface
 * Defines atomic stock reservation contract
 */

export interface InventoryItemReservation {
  variantId: string;
  quantity: number;
}

export interface IInventoryRepository {
  getStock(variantId: string): Promise<number>;
  reserveStock(variantId: string, quantity: number): Promise<boolean>;
  releaseStock(variantId: string, quantity: number): Promise<void>;
  batchReserve(items: InventoryItemReservation[]): Promise<boolean>;
  batchRelease(items: InventoryItemReservation[]): Promise<void>;
}
