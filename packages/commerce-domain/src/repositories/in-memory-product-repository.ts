/**
 * Crown Perfume & Attar — In-Memory Product Repository
 * Reference repository implementation for unit testing and local development
 */

import { Product } from '../entities/product.ts';
import type { FragranceCategory } from '../entities/product.ts';
import { Variant } from '../entities/variant.ts';
import type { IProductRepository, ListProductsOptions } from './product-repository.interface.ts';
import { SIGNATURE_FRAGRANCES } from '../database/seed.ts';

export class InMemoryProductRepository implements IProductRepository {
  private products: Map<string, Product> = new Map();
  private variants: Map<string, Variant> = new Map();

  constructor(autoSeed: boolean = true) {
    if (autoSeed) {
      this.seedDefaultCatalog();
    }
  }

  public seedDefaultCatalog(): void {
    for (const item of SIGNATURE_FRAGRANCES) {
      const prod = new Product(item.product);
      this.products.set(prod.id, prod);
      for (const vProps of item.variants) {
        const variant = new Variant(vProps);
        this.variants.set(variant.id, variant);
      }
    }
  }

  public async findById(id: string): Promise<Product | null> {
    const prod = this.products.get(id);
    return prod ?? null;
  }

  public async findBySlug(slug: string): Promise<Product | null> {
    for (const prod of this.products.values()) {
      if (prod.slug === slug) return prod;
    }
    return null;
  }

  public async listAll(options?: ListProductsOptions): Promise<Product[]> {
    let result = Array.from(this.products.values()).filter(p => p.isActive);

    if (options?.category) {
      result = result.filter(p => p.category === options.category);
    }
    if (options?.onlySignature) {
      result = result.filter(p => p.isSignature);
    }

    result.sort((a, b) => a.featuredOrder - b.featuredOrder);

    const offset = options?.offset ?? 0;
    const limit = options?.limit ?? result.length;

    return result.slice(offset, offset + limit);
  }

  public async getVariantsByProductId(productId: string): Promise<Variant[]> {
    return Array.from(this.variants.values()).filter(v => v.productId === productId);
  }

  public async getVariantById(variantId: string): Promise<Variant | null> {
    const variant = this.variants.get(variantId);
    return variant ?? null;
  }

  public async save(product: Product): Promise<void> {
    this.products.set(product.id, product);
  }

  public async saveVariant(variant: Variant): Promise<void> {
    this.variants.set(variant.id, variant);
  }
}
