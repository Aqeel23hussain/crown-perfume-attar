/**
 * Crown Perfume & Attar — Product Repository Interface
 * Defines persistence boundary decoupled from D1 or Postgres
 */

import { Product, type FragranceCategory } from '../entities/product.ts';
import { Variant } from '../entities/variant.ts';

export interface ListProductsOptions {
  category?: FragranceCategory;
  onlySignature?: boolean;
  limit?: number;
  offset?: number;
}

export interface IProductRepository {
  findById(id: string): Promise<Product | null>;
  findBySlug(slug: string): Promise<Product | null>;
  listAll(options?: ListProductsOptions): Promise<Product[]>;
  getVariantsByProductId(productId: string): Promise<Variant[]>;
  getVariantById(variantId: string): Promise<Variant | null>;
  save(product: Product): Promise<void>;
  saveVariant(variant: Variant): Promise<void>;
}
