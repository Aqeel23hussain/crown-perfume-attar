/**
 * Crown Perfume & Attar — Product Entity & Olfactory Types
 */

export type FragranceCategory = 
  | 'perfume_50ml'
  | 'attar_10ml'
  | 'combo_offer'
  | 'pure_dehn_oud'
  | 'luxury_attar'
  | 'signature_blend'
  | 'sanctuary_incense';

export type OlfactoryFamily =
  | 'Oriental Woody'
  | 'Floral Amber'
  | 'Spicy Oud'
  | 'Musk & Amber'
  | 'Floral Musk'
  | 'Gourmand Leather'
  | 'Fresh Aquatic'
  | 'Aromatic Fougere'
  | 'Fruity Woody'
  | 'Floral Citrus'
  | 'Spicy Oriental';

export type SillageProfile =
  | 'Intimate'
  | 'Moderate'
  | 'Enveloping'
  | 'Royal Majestic';

export interface FragranceNotes {
  top: string[];
  heart: string[];
  base: string[];
}

export interface ProductProps {
  id: string;
  slug: string;
  name: string;
  arabicName: string;
  subtitle: string;
  description: string;
  story: string;
  category: FragranceCategory;
  olfactoryFamily: OlfactoryFamily;
  notes: FragranceNotes;
  longevityHours: number;
  sillage: SillageProfile;
  origin: string;
  applicationRitual: string;
  imageUrl: string;
  isSignature: boolean;
  featuredOrder: number;
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export class Product {
  public readonly id: string;
  public readonly slug: string;
  public readonly name: string;
  public readonly arabicName: string;
  public readonly subtitle: string;
  public readonly description: string;
  public readonly story: string;
  public readonly category: FragranceCategory;
  public readonly olfactoryFamily: OlfactoryFamily;
  public readonly notes: FragranceNotes;
  public readonly longevityHours: number;
  public readonly sillage: SillageProfile;
  public readonly origin: string;
  public readonly applicationRitual: string;
  public readonly imageUrl: string;
  public readonly isSignature: boolean;
  public readonly featuredOrder: number;
  public readonly isActive: boolean;
  public readonly createdAt: Date;
  public readonly updatedAt: Date;

  constructor(props: ProductProps) {
    if (!props.id || props.id.trim() === '') {
      throw new Error('Product id is required');
    }
    if (!props.slug || props.slug.trim() === '') {
      throw new Error('Product slug is required');
    }
    if (!props.name || props.name.trim() === '') {
      throw new Error('Product name is required');
    }
    if (props.longevityHours < 0) {
      throw new RangeError('Longevity hours cannot be negative');
    }

    this.id = props.id;
    this.slug = props.slug;
    this.name = props.name;
    this.arabicName = props.arabicName;
    this.subtitle = props.subtitle;
    this.description = props.description;
    this.story = props.story;
    this.category = props.category;
    this.olfactoryFamily = props.olfactoryFamily;
    this.notes = {
      top: [...props.notes.top],
      heart: [...props.notes.heart],
      base: [...props.notes.base],
    };
    this.longevityHours = props.longevityHours;
    this.sillage = props.sillage;
    this.origin = props.origin;
    this.applicationRitual = props.applicationRitual;
    this.imageUrl = props.imageUrl;
    this.isSignature = props.isSignature;
    this.featuredOrder = props.featuredOrder;
    this.isActive = props.isActive;
    this.createdAt = props.createdAt ?? new Date();
    this.updatedAt = props.updatedAt ?? new Date();
  }

  public toJSON(): ProductProps {
    return {
      id: this.id,
      slug: this.slug,
      name: this.name,
      arabicName: this.arabicName,
      subtitle: this.subtitle,
      description: this.description,
      story: this.story,
      category: this.category,
      olfactoryFamily: this.olfactoryFamily,
      notes: this.notes,
      longevityHours: this.longevityHours,
      sillage: this.sillage,
      origin: this.origin,
      applicationRitual: this.applicationRitual,
      imageUrl: this.imageUrl,
      isSignature: this.isSignature,
      featuredOrder: this.featuredOrder,
      isActive: this.isActive,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }
}
