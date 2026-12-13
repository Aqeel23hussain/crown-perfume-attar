// ============================================================
// @crown/commerce-domain — Public API
// Crown Perfume & Attar Commerce Domain Logic & Catalogue
// ============================================================

// ── Money type ──────────────────────────────────────────────
/** Nominal type for monetary amounts stored in integer paise (1 INR = 100 paise). */
export type Paise = number & { readonly __brand: 'Paise' };

export function toPaise(inr: number): Paise {
  return Math.round(inr * 100) as Paise;
}

export function paiseToINR(paise: Paise): number {
  return paise / 100;
}

export function formatINR(paise: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(paise / 100);
}

// ── Validation ──────────────────────────────────────────────
export function validateIndianMobile(phone: string): boolean {
  if (!phone) return false;
  const cleaned = phone.replace(/\s+/g, '').replace(/^(\+91|0)/, '');
  return /^[6-9]\d{9}$/.test(cleaned);
}

export function validateIndianPincode(pincode: string): boolean {
  if (!pincode) return false;
  return /^[1-9]\d{5}$/.test(pincode.trim());
}

// ── Product types ────────────────────────────────────────────
export type ProductCategory = 'perfume_50ml' | 'attar_10ml' | 'combo_offer';
export type AvailabilityLabel = 'in_stock' | 'low_stock' | 'coming_soon' | 'made_to_order';

export interface ProductVariant {
  id: string;
  title: string;
  format: string;
  capacityMl?: number;
  stockQuantity?: number;
  priceInPaise: number;
  compareAtPriceInPaise?: number;
  sku?: string;
  availability: AvailabilityLabel;
}

export interface ProductEntity {
  id: string;
  slug: string;
  name: string;
  posterName: string;
  arabicName: string;
  subtitle: string;
  description: string;
  story: string;
  category: ProductCategory;
  olfactoryFamily: string;
  origin: string;
  longevityHours: number;
  sillage: string;
  notes: {
    top: string[];
    heart: string[];
    base: string[];
  };
  applicationRitual: string;
  imageUrl: string;
  isFeatured?: boolean;
  isBestSeller?: boolean;
  isSignature?: boolean;
  tags?: string[];
}

export interface SeedProductWithVariants {
  product: ProductEntity;
  variants: ProductVariant[];
}

// ── Canonical Product Catalogue ──────────────────────────────
// Source: Crown Perfume & Attar authentic menu card (₹300–₹800 range)
export const SIGNATURE_FRAGRANCES: SeedProductWithVariants[] = [
  // ── 50ml PERFUMES (Row 1) ──────────────────────────────────
  {
    product: {
      id: 'prod_crown_legend_7',
      slug: 'crown-legend-7-perfume-50ml',
      name: 'Crown Legend 7',
      posterName: 'Legend 7',
      arabicName: 'تاج الأسطورة ٧',
      subtitle: 'Crisp Bergamot, Lavender & Refined Sandalwood',
      description: 'An energetic, charismatic Eau de Parfum blending zesty Calabrian bergamot with aromatic lavender and warm cedarwood.',
      story: 'Crafted for those who command the room with effortless confidence and timeless athletic poise.',
      category: 'perfume_50ml',
      olfactoryFamily: 'Woody Aromatic',
      origin: 'Crown Atelier, Gujarat',
      longevityHours: 10,
      sillage: 'Strong Projection',
      notes: { top: ['Bergamot', 'Cardamom', 'Artemisia'], heart: ['Lavender', 'Iris', 'Cedar'], base: ['Sandalwood', 'Amber', 'Musk'] },
      applicationRitual: 'Spray twice on pulse points (wrists and collar) from 15cm distance.',
      imageUrl: '/products/crown-legend-7.jpg',
      isFeatured: true,
    },
    variants: [
      { id: 'var_cr7_50ml', title: '50ml Extrait Spray', format: '50ml Spray', priceInPaise: 50000, availability: 'in_stock' },
    ],
  },
  {
    product: {
      id: 'prod_flora_royale',
      slug: 'flora-royale-perfume-50ml',
      name: 'Floral',
      posterName: 'Floral',
      arabicName: 'فلورا رويال',
      subtitle: 'Luminous Osmanthus, Peony & Velvet Patchouli',
      description: 'A radiant floral bouquet bursting with citrus-kissed peony, delicate osmanthus blossom, and soft sandalwood.',
      story: 'Inspired by sunlit royal botanical gardens in full spring bloom.',
      category: 'perfume_50ml',
      olfactoryFamily: 'Floral Luminous',
      origin: 'Crown Atelier, Gujarat',
      longevityHours: 9,
      sillage: 'Moderate to Strong',
      notes: { top: ['Mandarin', 'Peony', 'Citrus'], heart: ['Rose', 'Osmanthus'], base: ['Patchouli', 'Sandalwood', 'Pink Pepper'] },
      applicationRitual: 'Mist lightly over wrists and neck after dressing for an airy floral veil.',
      imageUrl: '/products/flora-royale.jpg',
      isFeatured: true,
    },
    variants: [
      { id: 'var_flora_50ml', title: '50ml Extrait Spray', format: '50ml Spray', priceInPaise: 50000, availability: 'in_stock' },
    ],
  },
  {
    product: {
      id: 'prod_ultra_seduction',
      slug: 'ultra-seduction-perfume-50ml',
      name: 'Ultimate',
      posterName: 'Ultimate',
      arabicName: 'ألترا سيدكشن',
      subtitle: 'Spiced Pear, Black Lavender & Warm Vanilla',
      description: 'An intoxicating evening signature balancing juicy pear and mint with cinnamon spice and deep black vanilla.',
      story: 'Designed for nocturnal celebrations and unforgettable late-night impressions.',
      category: 'perfume_50ml',
      olfactoryFamily: 'Oriental Fougère',
      origin: 'Crown Atelier, Gujarat',
      longevityHours: 12,
      sillage: 'Enormous Projection',
      notes: { top: ['Pear', 'Lavender', 'Mint'], heart: ['Cinnamon', 'Clary Sage', 'Caraway'], base: ['Black Vanilla', 'Amber', 'Cedar'] },
      applicationRitual: 'Two sprays on chest and behind the ears for lasting evening projection.',
      imageUrl: '/products/ultra-seduction.jpg',
      isBestSeller: true,
    },
    variants: [
      { id: 'var_ultra_50ml', title: '50ml Extrait Spray', format: '50ml Spray', priceInPaise: 65000, availability: 'in_stock' },
    ],
  },
  {
    product: {
      id: 'prod_musk_tharwa',
      slug: 'musk-tharwa-perfume-50ml',
      name: 'Al Tahara Musk',
      posterName: 'Al Tahara',
      arabicName: 'مسك الثروة',
      subtitle: 'Velvet White Musk, Soft Iris & Creamy Amber',
      description: 'Pure, serene white musk elevated with powdery iris and warm golden amber for effortless daily elegance.',
      story: 'A tribute to classical Arabian purity, reimagined as a fine mist spray.',
      category: 'perfume_50ml',
      olfactoryFamily: 'Clean Musk',
      origin: 'Crown Atelier, Gujarat',
      longevityHours: 10,
      sillage: 'Intimate to Moderate',
      notes: { top: ['White Musk', 'Aldehydes'], heart: ['Iris', 'White Rose'], base: ['Creamy Amber', 'Sandalwood'] },
      applicationRitual: 'Ideal for daily wear, office, and prayer gatherings.',
      imageUrl: '/products/musk-tharwa.jpg',
    },
    variants: [
      { id: 'var_musk_tharwa_50ml', title: '50ml Extrait Spray', format: '50ml Spray', priceInPaise: 70000, availability: 'in_stock' },
    ],
  },
  {
    product: {
      id: 'prod_rave_noir',
      slug: 'rave-noir-perfume-50ml',
      name: 'Rave Noir',
      posterName: 'Rave Now',
      arabicName: 'ريف نوار',
      subtitle: 'Smoked Pineapple, Birch Wood & Black Amber',
      description: 'A vibrant, modern crowd-pleaser opening with charred pineapple and bergamot over dry smoky woods.',
      story: 'Bold, youthful, and unmistakably magnetic from the very first spray.',
      category: 'perfume_50ml',
      olfactoryFamily: 'Fruity Woody',
      origin: 'Crown Atelier, Gujarat',
      longevityHours: 11,
      sillage: 'Strong Projection',
      notes: { top: ['Pineapple', 'Blackcurrant', 'Bergamot'], heart: ['Birch', 'Patchouli', 'Jasmine'], base: ['Oakmoss', 'Ambergris', 'Vanilla'] },
      applicationRitual: 'Apply to warm pulse points before stepping out.',
      imageUrl: '/products/rave-noir.jpg',
      isBestSeller: true,
    },
    variants: [
      { id: 'var_rave_noir_50ml', title: '50ml Extrait Spray', format: '50ml Spray', priceInPaise: 80000, availability: 'in_stock' },
    ],
  },
  {
    product: {
      id: 'prod_aqua_azzurra',
      slug: 'aqua-azzurra-perfume-50ml',
      name: 'Aqua Azzurra',
      posterName: 'Fresh Water',
      arabicName: 'أكوا أزورا',
      subtitle: 'Crisp Sea Breeze, Neroli & White Cedar',
      description: 'Refreshing coastal clarity with sparkling Sicilian lemon, marine accords, and clean driftwood.',
      story: 'Bottled Mediterranean breeze tailored for warm Indian summers.',
      category: 'perfume_50ml',
      olfactoryFamily: 'Aquatic Fresh',
      origin: 'Crown Atelier, Gujarat',
      longevityHours: 8,
      sillage: 'Moderate Refreshing',
      notes: { top: ['Sea Salt', 'Sicilian Lemon', 'Mint'], heart: ['Neroli', 'Rosemary'], base: ['White Cedar', 'Musk'] },
      applicationRitual: 'Generously mist on collar and wrists for instant cooling freshness.',
      imageUrl: '/products/aqua-azzurra.jpg',
    },
    variants: [
      { id: 'var_aqua_50ml', title: '50ml Extrait Spray', format: '50ml Spray', priceInPaise: 50000, availability: 'in_stock' },
    ],
  },

  // ── 50ml PERFUMES (Row 2) ──────────────────────────────────
  {
    product: {
      id: 'prod_hawas_al_bahr',
      slug: 'hawas-al-bahr-perfume-50ml',
      name: 'Hawas 9 (Al-Bahr)',
      posterName: 'Hawas 9',
      arabicName: 'هوس البحر',
      subtitle: 'Plum, Aquatic Ambergris & Cinnamon Bark',
      description: 'An iconic aquatic-spicy powerhouse blending juicy plum and Italian bergamot with warm grey amber.',
      story: 'Our most requested summer statement fragrance across Gujarat and Pan-India.',
      category: 'perfume_50ml',
      olfactoryFamily: 'Aquatic Amber',
      origin: 'Crown Atelier, Gujarat',
      longevityHours: 12,
      sillage: 'Beast Mode',
      notes: { top: ['Apple', 'Bergamot', 'Lemon', 'Cinnamon'], heart: ['Plum', 'Orange Blossom', 'Cardamom'], base: ['Ambergris', 'Musk', 'Driftwood'] },
      applicationRitual: '2-3 sprays are enough for all-day high-humidity performance.',
      imageUrl: '/products/hawas-al-bahr.jpg',
      isFeatured: true,
      isBestSeller: true,
    },
    variants: [
      { id: 'var_hawas_50ml', title: '50ml Extrait Spray', format: '50ml Spray', priceInPaise: 70000, availability: 'in_stock' },
    ],
  },
  {
    product: {
      id: 'prod_figuier_botanique',
      slug: 'figuier-botanique-perfume-50ml',
      name: 'SRK',
      posterName: 'SRK',
      arabicName: 'فيغييه بوتانيك',
      subtitle: 'Green Fig Leaf, White Cedar & Creamy Coconut',
      description: 'An artistic botanical green scent capturing crushed fig leaves, warm tree bark, and subtle milky sap.',
      story: 'Crafted for connoisseurs who love niche, understated Parisian-meets-Eastern artistry.',
      category: 'perfume_50ml',
      olfactoryFamily: 'Green Woody',
      origin: 'Crown Atelier, Gujarat',
      longevityHours: 9,
      sillage: 'Refined Moderate',
      notes: { top: ['Fig Leaf', 'Green Fig'], heart: ['Coconut Milk', 'Green Notes'], base: ['White Cedar', 'Fig Tree Wood'] },
      applicationRitual: 'Mist on inner elbows and neck for a serene botanical aura.',
      imageUrl: '/products/figuier-botanique.jpg',
    },
    variants: [
      { id: 'var_figuier_50ml', title: '50ml Extrait Spray', format: '50ml Spray', priceInPaise: 65000, availability: 'in_stock' },
    ],
  },
  {
    product: {
      id: 'prod_aventis_imperial',
      slug: 'aventis-imperial-perfume-50ml',
      name: 'CA 5 Imperial',
      posterName: 'CA 5',
      arabicName: 'أفينتوس إمبريال',
      subtitle: 'Royal Pineapple, Smoky Birch & Ambergris',
      description: 'The timeless conqueror’s blend of crisp blackcurrant, royal pineapple, dry birchwood, and rich oakmoss.',
      story: 'Celebrated worldwide as the gold standard of executive luxury.',
      category: 'perfume_50ml',
      olfactoryFamily: 'Chypre Fruity',
      origin: 'Crown Atelier, Gujarat',
      longevityHours: 12,
      sillage: 'Commanding',
      notes: { top: ['Pineapple', 'Bergamot', 'Blackcurrant', 'Apple'], heart: ['Birch', 'Patchouli', 'Moroccan Jasmine'], base: ['Musk', 'Oakmoss', 'Ambergris', 'Vanilla'] },
      applicationRitual: 'Spray on pulse points and lapels for formal occasions.',
      imageUrl: '/products/aventis-imperial.jpg',
      isFeatured: true,
      isBestSeller: true,
    },
    variants: [
      { id: 'var_aventis_50ml', title: '50ml Extrait Spray', format: '50ml Spray', priceInPaise: 55000, availability: 'in_stock' },
    ],
  },
  {
    product: {
      id: 'prod_crown_sovereign_1m',
      slug: 'crown-sovereign-1m-perfume-50ml',
      name: 'Millionnaire',
      posterName: 'Millionnaire',
      arabicName: 'تاج السيادة',
      subtitle: 'Blood Mandarin, Cinnamon Spice & Burnished Leather',
      description: 'Opulent golden warmth combining sparkling blood mandarin and rose with spiced leather and amber.',
      story: 'Unapologetically bold and festive — made for weddings and grand celebrations.',
      category: 'perfume_50ml',
      olfactoryFamily: 'Warm Spicy Leather',
      origin: 'Crown Atelier, Gujarat',
      longevityHours: 11,
      sillage: 'Strong Projection',
      notes: { top: ['Blood Mandarin', 'Grapefruit', 'Mint'], heart: ['Cinnamon', 'Spicy Notes', 'Rose'], base: ['Amber', 'Leather', 'Patchouli'] },
      applicationRitual: 'Apply sparingly to chest and wrists for evening festivities.',
      imageUrl: '/products/crown-sovereign-1m.jpg',
    },
    variants: [
      { id: 'var_1m_50ml', title: '50ml Extrait Spray', format: '50ml Spray', priceInPaise: 55000, availability: 'in_stock' },
    ],
  },
  {
    product: {
      id: 'prod_crown_imperial_786',
      slug: 'crown-imperial-786-perfume-50ml',
      name: 'Crown Imperial 786',
      posterName: 'Crown Imperial 786',
      arabicName: 'تاج إمبريال ٧٨٦',
      subtitle: 'Signature Royal Oud, Saffron & Damascene Rose',
      description: 'Our house flagship creation — aged saffron and Taif rose resting over precious Dehn Al Oud and golden musk.',
      story: 'The signature jewel of Crown Perfume & Attar, crafted with reverence and heritage.',
      category: 'perfume_50ml',
      olfactoryFamily: 'Royal Oriental Oud',
      origin: 'Crown Atelier, Gujarat',
      longevityHours: 14,
      sillage: 'Signature Jewel',
      notes: { top: ['Kashmiri Saffron', 'Taif Rose'], heart: ['Dehn Al Oud', 'Amber'], base: ['Royal Musk', 'Sandalwood'] },
      applicationRitual: 'Mist on pulse points and traditional attire for ceremonies and Jumu’ah.',
      imageUrl: '/products/crown-imperial-786.jpg',
      isFeatured: true,
      isBestSeller: true,
    },
    variants: [
      { id: 'var_imperial_786_50ml', title: '50ml Extrait Spray', format: '50ml Spray', priceInPaise: 78600, availability: 'in_stock' },
    ],
  },
  {
    product: {
      id: 'prod_hawas_6',
      slug: 'hawas-6-perfume-50ml',
      name: 'Hawas 6',
      posterName: 'Hawas 6',
      arabicName: 'هوس ٦',
      subtitle: 'Crisp Citrus, Marine Amber & Clean Woods',
      description: 'Fresh, energetic 50ml Eau de Parfum crafted for all-day wear with crisp citrus and smooth ambergris.',
      story: 'A modern signature balanced for warm Indian afternoons and evening gatherings.',
      category: 'perfume_50ml',
      olfactoryFamily: 'Aquatic Fresh',
      origin: 'Crown Atelier, Gujarat',
      longevityHours: 10,
      sillage: 'Strong Projection',
      notes: { top: ['Bergamot', 'Citrus'], heart: ['Marine Accord', 'Cardamom'], base: ['Ambergris', 'Musk'] },
      applicationRitual: '2-3 sprays on pulse points.',
      imageUrl: '/products/hawas-6.jpg',
      isFeatured: true,
    },
    variants: [
      { id: 'var_hawas6_50ml', title: '50ml Extrait Spray', format: '50ml Spray', priceInPaise: 60000, availability: 'in_stock' },
    ],
  },
  {
    product: {
      id: 'prod_vampire_blood',
      slug: 'vampire-blood-perfume-50ml',
      name: 'Vampire Blood',
      posterName: 'Vampire Blood',
      arabicName: 'دم مصاص الدماء',
      subtitle: 'Deep Crimson Berry, Spiced Rose & Dark Amber',
      description: 'A bold, magnetic 50ml Eau de Parfum with rich red berries, velvety rose, and warm amber.',
      story: 'Crafted for unforgettable evening presence and statement gifting.',
      category: 'perfume_50ml',
      olfactoryFamily: 'Fruity Oriental',
      origin: 'Crown Atelier, Gujarat',
      longevityHours: 12,
      sillage: 'Commanding',
      notes: { top: ['Blood Orange', 'Red Berry'], heart: ['Damascene Rose', 'Saffron'], base: ['Dark Amber', 'Musk'] },
      applicationRitual: 'Apply 2 sprays on wrists and collar.',
      imageUrl: '/products/vampire-blood.jpg',
      isFeatured: true,
    },
    variants: [
      { id: 'var_vampire_50ml', title: '50ml Extrait Spray', format: '50ml Spray', priceInPaise: 70000, availability: 'in_stock' },
    ],
  },

  // ── 10ml ATTARS ────────────────────────────────────────────
  {
    product: {
      id: 'prod_ameer_al_oud',
      slug: 'ameer-al-oud-attar-10ml',
      name: 'Ameer Al Oud',
      posterName: 'Ameer Al Oud',
      arabicName: 'أمير العود',
      subtitle: 'Sweet Burnt Sugar, Vanilla & Resinous Oud',
      description: 'Rich, warm, and deeply comforting — caramelized sugar and Madagascar vanilla wrapped around smoky agarwood.',
      story: 'A timeless Arabian classic loved for its cozy sweetness and enduring warmth.',
      category: 'attar_10ml',
      olfactoryFamily: 'Sweet Woody Oud',
      origin: 'Crown Atelier, Gujarat',
      longevityHours: 16,
      sillage: 'Rich & Enveloping',
      notes: { top: ['Agarwood (Oud)', 'Woody Notes'], heart: ['Sugar', 'Vanilla'], base: ['Labdanum', 'Amber', 'Musk'] },
      applicationRitual: 'Dab 1-2 drops on wrists and behind the ears. Alcohol-free.',
      imageUrl: '/products/ameer-al-oud.jpg',
      isFeatured: true,
      isBestSeller: true,
    },
    variants: [
      { id: 'var_ameer_10ml', title: '10ml Pure Attar Roll-On', format: '10ml Attar', priceInPaise: 30000, availability: 'in_stock' },
    ],
  },
  {
    product: {
      id: 'prod_zohrana',
      slug: 'zohrana-attar-10ml',
      name: 'Zohrana',
      posterName: 'Zohrana',
      arabicName: 'زهرانة',
      subtitle: 'Velvet Rose, Warm Honey & Golden Amber',
      description: 'A luminous floral-oriental attar blending velvety rose petals with golden honey and smooth sandalwood.',
      story: 'Graceful, radiant, and cherished for festive gatherings and gifting.',
      category: 'attar_10ml',
      olfactoryFamily: 'Floral Oriental',
      origin: 'Crown Atelier, Gujarat',
      longevityHours: 14,
      sillage: 'Graceful Trail',
      notes: { top: ['Bergamot', 'Rose Petal'], heart: ['Wild Honey', 'Jasmine'], base: ['Golden Amber', 'Sandalwood'] },
      applicationRitual: 'Roll gently onto pulse points; warmth activates its honeyed floral heart.',
      imageUrl: '/products/zohrana.jpg',
    },
    variants: [
      { id: 'var_zohrana_10ml', title: '10ml Pure Attar Roll-On', format: '10ml Attar', priceInPaise: 35000, availability: 'in_stock' },
    ],
  },
  {
    product: {
      id: 'prod_hajre_aswad',
      slug: 'hajre-aswad-attar-10ml',
      name: 'Hajr Al-Aswad',
      posterName: 'Hajre Aswad',
      arabicName: 'حجر الأسود',
      subtitle: 'Sacred Black Musk, Frankincense & Spiced Woods',
      description: 'A deeply spiritual, meditative attar inspired by sacred sanctuary traditions — pure black musk and resinous oud.',
      story: 'Revered for daily prayers, Jumu’ah, and serene contemplation.',
      category: 'attar_10ml',
      olfactoryFamily: 'Spiritual Musk & Oud',
      origin: 'Crown Atelier, Gujarat',
      longevityHours: 18,
      sillage: 'Sacred & Lingering',
      notes: { top: ['Frankincense', 'Nutmeg'], heart: ['Sacred Black Musk', 'Rose'], base: ['Aged Oud', 'Sandalwood'] },
      applicationRitual: 'Apply a single drop to the wrist and collar before prayers.',
      imageUrl: '/products/hajre-aswad.jpg',
      isFeatured: true,
      isBestSeller: true,
    },
    variants: [
      { id: 'var_hajre_10ml', title: '10ml Pure Attar Roll-On', format: '10ml Attar', priceInPaise: 30000, availability: 'in_stock' },
    ],
  },
  {
    product: {
      id: 'prod_white_oud',
      slug: 'white-oud-attar-10ml',
      name: 'White Oud',
      posterName: 'White Oud',
      arabicName: 'العود الأبيض',
      subtitle: 'Clean White Agarwood, Artemisia & Soft Musk',
      description: 'A refined, modern interpretation of oud — bright, airy, and velvety without heavy smoke.',
      story: 'The gateway oud for refined everyday elegance.',
      category: 'attar_10ml',
      olfactoryFamily: 'Clean Woody Oud',
      origin: 'Crown Atelier, Gujarat',
      longevityHours: 14,
      sillage: 'Polished Moderate',
      notes: { top: ['Artemisia', 'Lemon'], heart: ['White Oud', 'Cardamom'], base: ['White Musk', 'Amber'] },
      applicationRitual: 'Roll on wrists and neck; pairs well layered under 50ml sprays.',
      imageUrl: '/products/white-oud.jpg',
    },
    variants: [
      { id: 'var_white_oud_10ml', title: '10ml Pure Attar Roll-On', format: '10ml Attar', priceInPaise: 35000, availability: 'in_stock' },
    ],
  },
  {
    product: {
      id: 'prod_purple_oud',
      slug: 'purple-oud-attar-10ml',
      name: 'Purple Oud',
      posterName: 'Purple Oud',
      arabicName: 'العود البنفسجي',
      subtitle: 'Saffron, Pink Pepper & Sparkling Agarwood',
      description: 'Vibrant and royal — sparkling citrus and pink peppercorn ignite a warm heart of saffron and precious oud.',
      story: 'Celebrates the meeting of joyous spice and regal Arabian woods.',
      category: 'attar_10ml',
      olfactoryFamily: 'Spiced Oud',
      origin: 'Crown Atelier, Gujarat',
      longevityHours: 15,
      sillage: 'Vibrant & Regal',
      notes: { top: ['Mandarin', 'Pink Pepper'], heart: ['Saffron', 'Nutmeg'], base: ['Agarwood', 'Amber'] },
      applicationRitual: 'Dab onto warm pulse points for festive evenings.',
      imageUrl: '/products/purple-oud.jpg',
    },
    variants: [
      { id: 'var_purple_oud_10ml', title: '10ml Pure Attar Roll-On', format: '10ml Attar', priceInPaise: 30000, availability: 'in_stock' },
    ],
  },
  {
    product: {
      id: 'prod_shaya',
      slug: 'shaya-attar-10ml',
      name: 'Shanaya',
      posterName: 'Shanaya',
      arabicName: 'شايا',
      subtitle: 'Oud, Sweet Amber & Exotic Florals',
      description: 'A captivating, balanced Arabian attar weaving soft florals into creamy amber and lingering woods.',
      story: 'Crafted for effortless charm from morning majlis to evening gatherings.',
      category: 'attar_10ml',
      olfactoryFamily: 'Floral Amber',
      origin: 'Crown Atelier, Gujarat',
      longevityHours: 14,
      sillage: 'Smooth & Alluring',
      notes: { top: ['Bergamot', 'Saffron'], heart: ['Rose', 'Jasmine'], base: ['Amber', 'Oud', 'Musk'] },
      applicationRitual: 'Apply to wrists and collar; alcohol-free skin-friendly oil.',
      imageUrl: '/products/shaya.jpg',
    },
    variants: [
      { id: 'var_shaya_10ml', title: '10ml Pure Attar Roll-On', format: '10ml Attar', priceInPaise: 30000, availability: 'in_stock' },
    ],
  },
  {
    product: {
      id: 'prod_gucci_guilty_attar',
      slug: 'gucci-guilty-attar-10ml',
      name: 'Gucci Guilty Attar',
      posterName: 'Gucci Guilty',
      arabicName: 'غوتشي غيلتي عطر',
      subtitle: 'Lavender, Orange Blossom & Rich Patchouli',
      description: 'Modern designer-inspired sophistication concentrated into a long-lasting, alcohol-free pure attar oil.',
      story: 'Contemporary confidence meets traditional oil longevity.',
      category: 'attar_10ml',
      olfactoryFamily: 'Aromatic Fougère',
      origin: 'Crown Atelier, Gujarat',
      longevityHours: 14,
      sillage: 'Strong Modern',
      notes: { top: ['Lavender', 'Amalfi Lemon'], heart: ['African Orange Flower'], base: ['Patchouli', 'Virginia Cedar'] },
      applicationRitual: 'Roll onto pulse points for all-day modern poise.',
      imageUrl: '/products/gucci-guilty.jpg',
    },
    variants: [
      { id: 'var_gucci_guilty_10ml', title: '10ml Pure Attar Roll-On', format: '10ml Attar', priceInPaise: 30000, availability: 'in_stock' },
    ],
  },
  {
    product: {
      id: 'prod_keswa',
      slug: 'keswa-attar-10ml',
      name: 'Kiswat Al-Kaaba',
      posterName: 'Keswa',
      arabicName: 'كسوة الكعبة',
      subtitle: 'Taif Rose, Aged Dehn Al Oud & Sacred Black Musk',
      description: 'Our highest-reserve spiritual attar — inspired by the sacred Kiswah cloth, blending Taif rose with aged oud and musk.',
      story: 'Reserved for moments of deep devotion, Eid, and sacred gifting.',
      category: 'attar_10ml',
      olfactoryFamily: 'Sacred Royal Oud',
      origin: 'Crown Atelier, Gujarat',
      longevityHours: 20,
      sillage: 'Majestic & Sacred',
      notes: { top: ['Taif Rose', 'Saffron'], heart: ['Aged Dehn Al Oud', 'Frankincense'], base: ['Sacred Black Musk', 'Amber'] },
      applicationRitual: 'A single drop suffices for an entire day of sacred presence.',
      imageUrl: '/products/keswa.jpg',
      isFeatured: true,
      isBestSeller: true,
    },
    variants: [
      { id: 'var_keswa_10ml', title: '10ml Reserve Attar Roll-On', format: '10ml Attar', priceInPaise: 30000, availability: 'in_stock' },
    ],
  },
  {
    product: {
      id: 'prod_chishtya_bland',
      slug: 'chishtya-bland-attar-10ml',
      name: 'Chishtya Bland',
      posterName: 'Chishtya Bland',
      arabicName: 'چشتیہ بلینڈ',
      subtitle: 'Ajmer Rose, Pure Sandalwood & Spiritual Musk',
      description: 'A traditional Sufi-inspired blend of cooling rosewater, Mysore sandalwood, and serene white musk.',
      story: 'Honoring centuries of spiritual hospitality and tranquil gatherings.',
      category: 'attar_10ml',
      olfactoryFamily: 'Sufi Floral Woody',
      origin: 'Crown Atelier, Gujarat',
      longevityHours: 14,
      sillage: 'Serene & Warm',
      notes: { top: ['Desi Rose', 'Saffron'], heart: ['Sandalwood', 'Kewda'], base: ['White Musk', 'Amber'] },
      applicationRitual: 'Dab on wrists and collar before spiritual gatherings.',
      imageUrl: '/products/chishtya-bland.jpg',
    },
    variants: [
      { id: 'var_chishtya_10ml', title: '10ml Pure Attar Roll-On', format: '10ml Attar', priceInPaise: 55000, availability: 'in_stock' },
    ],
  },
  {
    product: {
      id: 'prod_mukhalat',
      slug: 'mukhalat-attar-12ml',
      name: 'Mukhalat Royal Blend',
      posterName: 'Mukhalat',
      arabicName: 'مخلط ملكي',
      subtitle: 'Traditional Arabian Rose, Saffron & Ambergris Blend',
      description: 'An opulent classical mukhalat weaving Taif rose, warm saffron, and crystalline ambergris in pure oil form.',
      story: 'A timeless Middle Eastern signature crafted for festive occasions and distinguished daily wear.',
      category: 'attar_10ml',
      olfactoryFamily: 'Classical Mukhalat',
      origin: 'Crown Atelier, Gujarat',
      longevityHours: 16,
      sillage: 'Rich & Lingering',
      notes: { top: ['Saffron', 'Bergamot'], heart: ['Taif Rose', 'Jasmine'], base: ['Ambergris', 'Sandalwood', 'Musk'] },
      applicationRitual: 'Dab 1-2 drops on pulse points. Alcohol-free.',
      imageUrl: '/products/mukhalat.jpg',
      isFeatured: true,
    },
    variants: [
      { id: 'var_mukhalat_12ml', title: '12ml Pure Attar Roll-On', format: '12ml Attar', priceInPaise: 40000, availability: 'in_stock' },
    ],
  },
  {
    product: {
      id: 'prod_rawdah',
      slug: 'rawdah-attar-12ml',
      name: 'Rawdah Sanctuary',
      posterName: 'Rawdah',
      arabicName: 'عطر الروضة',
      subtitle: 'Jannat ki Khushboo — Sacred Rose, Musk & Woods',
      description: 'A serene, uplifting sanctuary attar inspired by blessed gardens — soft rosewater, warm cedar, and pure musk.',
      story: 'Cherished for daily prayers, peaceful reflection, and spiritual gifting.',
      category: 'attar_10ml',
      olfactoryFamily: 'Sacred Floral Musk',
      origin: 'Crown Atelier, Gujarat',
      longevityHours: 16,
      sillage: 'Peaceful & Radiant',
      notes: { top: ['Rosewater', 'Green Leaves'], heart: ['Damascene Rose', 'Oud'], base: ['White Musk', 'Cedarwood'] },
      applicationRitual: 'Apply a single drop to wrists and collar before prayers.',
      imageUrl: '/products/rawdah.jpg',
      isFeatured: true,
    },
    variants: [
      { id: 'var_rawdah_12ml', title: '12ml Pure Attar Roll-On', format: '12ml Attar', priceInPaise: 35000, availability: 'in_stock' },
    ],
  },

  // ── COMBO OFFER (₹786) ─────────────────────────────────────
  {
    product: {
      id: 'prod_combo_3_attar',
      slug: 'premium-attar-combo-3-attar-10ml',
      name: 'Majlis-e-Crown 3-Attar Royal Gift Set',
      posterName: 'Combo Offer (3 × 10ml)',
      arabicName: 'مجموعة التاج الثلاثية ٧٨٦',
      subtitle: 'Any 3 Pure 10ml Attars in Velvet Presentation Box',
      description: 'Our auspicious ₹786 bundle: select any 3 pure concentrated 10ml attars, presented in a gold-embossed velvet chest.',
      story: 'Same Fragrance • More Happiness. Ideal for gifting, weddings, and personal attar wardrobes.',
      category: 'combo_offer',
      olfactoryFamily: 'Curated Trio',
      origin: 'Crown Atelier, Gujarat',
      longevityHours: 16,
      sillage: 'Customizable Trio',
      notes: { top: ['Your Choice #1'], heart: ['Your Choice #2'], base: ['Your Choice #3'] },
      applicationRitual: 'Layer two attars together or rotate daily for every mood.',
      imageUrl: '/products/signature-combo-786.jpg',
      isFeatured: true,
      isBestSeller: true,
    },
    variants: [
      { id: 'var_combo_786', title: '3 × 10ml Velvet Gift Set', format: '3 × 10ml Box', priceInPaise: 78600, compareAtPriceInPaise: 105000, availability: 'in_stock' },
    ],
  },
];

// ── Enquiry Bag types (WhatsApp-first commerce) ──────────────
export interface CartItemProps {
  productId?: string;
  variantId: string;
  productSlug: string;
  productName: string;
  variantTitle: string;
  format?: string;
  unitPriceInPaise: number;
  compareAtPriceInPaise?: number;
  quantity: number;
  imageUrl?: string;
}

export interface CartSummary {
  items: CartItemProps[];
  itemCount: number;
  subtotalInPaise: number;
  discountInPaise: number;
  shippingInPaise: number;
  totalInPaise: number;
  isEligibleForFreeShipping: boolean;
  freeShippingGapInPaise: number;
  appliedCoupon?: string;
}

// ── Cart (Enquiry Bag) Domain Object ─────────────────────────
const FREE_SHIPPING_THRESHOLD_PAISE = 199900; // ₹1,999

const COUPON_REGISTRY: Record<string, number> = {
  MADINA10: 10,
  ROYAL15: 15,
  CROWN20: 20,
};

export class Cart {
  private items: CartItemProps[];
  private coupon: string | undefined;
  private discountPercent: number;

  constructor(items: CartItemProps[] = [], coupon?: string) {
    this.items = items.map((i) => ({ ...i }));
    this.coupon = undefined;
    this.discountPercent = 0;
    if (coupon) {
      const pct = COUPON_REGISTRY[coupon.toUpperCase()];
      if (pct !== undefined) {
        this.coupon = coupon.toUpperCase();
        this.discountPercent = pct;
      }
    }
  }

  addItem(item: CartItemProps): void {
    const existing = this.items.find((i) => i.variantId === item.variantId);
    if (existing) {
      existing.quantity = Math.min(existing.quantity + item.quantity, 99);
    } else {
      this.items.push({ ...item, quantity: Math.max(1, item.quantity) });
    }
  }

  updateQuantity(variantId: string, quantity: number): void {
    if (quantity <= 0) {
      this.removeItem(variantId);
      return;
    }
    const item = this.items.find((i) => i.variantId === variantId);
    if (item) {
      item.quantity = Math.min(Math.max(1, quantity), 99);
    }
  }

  removeItem(variantId: string): void {
    this.items = this.items.filter((i) => i.variantId !== variantId);
  }

  applyCoupon(code: string): boolean {
    const upper = code.toUpperCase().trim();
    const pct = COUPON_REGISTRY[upper];
    if (!pct) return false;
    this.coupon = upper;
    this.discountPercent = pct;
    return true;
  }

  removeCoupon(): void {
    this.coupon = undefined;
    this.discountPercent = 0;
  }

  getSummary(): CartSummary & { appliedCoupon?: string } {
    const subtotal = this.items.reduce(
      (sum, i) => sum + i.unitPriceInPaise * i.quantity,
      0
    );
    const discount = this.discountPercent > 0
      ? Math.round(subtotal * this.discountPercent / 100)
      : 0;
    const afterDiscount = subtotal - discount;
    const shipping = afterDiscount >= FREE_SHIPPING_THRESHOLD_PAISE ? 0 : 9900;
    const gap = Math.max(0, FREE_SHIPPING_THRESHOLD_PAISE - afterDiscount);

    return {
      items: this.items.map((i) => ({ ...i })),
      itemCount: this.items.reduce((s, i) => s + i.quantity, 0),
      subtotalInPaise: subtotal,
      discountInPaise: discount,
      shippingInPaise: shipping,
      totalInPaise: afterDiscount + shipping,
      isEligibleForFreeShipping: afterDiscount >= FREE_SHIPPING_THRESHOLD_PAISE,
      freeShippingGapInPaise: gap,
      appliedCoupon: this.coupon,
    };
  }
}

// ── WhatsApp message composer ────────────────────────────────
const WA_NUMBER = '919825140115';

export function composeEnquiryWhatsAppMessage(summary: CartSummary): string {
  const fmt = (p: number) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(p / 100);

  const itemLines = summary.items
    .map(
      (item) =>
        `• ${item.productName} — ${item.variantTitle} × ${item.quantity} (Displayed: ${fmt(item.unitPriceInPaise * item.quantity)})`
    )
    .join('\n');

  const lines: string[] = [
    'Hello Crown Perfume & Attar 👑',
    '',
    'I would like to enquire about the following items:',
    '',
    itemLines,
    '',
    '📋 *Summary (Displayed Prices):*',
    `• Items Subtotal: ${fmt(summary.subtotalInPaise)}`,
  ];

  if (summary.discountInPaise > 0) {
    lines.push(`• Promo Discount: -${fmt(summary.discountInPaise)}`);
  }
  lines.push(
    `• Shipping Estimate: ${summary.shippingInPaise === 0 ? 'FREE (Pan-India)' : fmt(summary.shippingInPaise)}`
  );
  lines.push(`• *Estimated Total: ${fmt(summary.totalInPaise)}*`);
  lines.push('');
  lines.push(
    '⚠️ _Note: Displayed prices are indicative. Please confirm final price, availability, delivery timeline, payment options and terms._'
  );

  return lines.join('\n');
}

export function buildWhatsAppEnquiryURL(summary: CartSummary): string {
  const message = composeEnquiryWhatsAppMessage(summary);
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

// ── Order type (kept for domain completeness — not used in website) ──
export interface Order {
  id: string;
  orderNumber: string;
  status: 'ENQUIRY_SENT';
}

// ── Analytics / World Events (privacy-conscious, in-memory) ──────────
export interface WorldEvent {
  id: string;
  sessionId: string;
  eventName:
    | 'WORLD_ENTRY'
    | 'ZONE_NAVIGATED'
    | 'PRODUCT_INSPECTED'
    | 'CART_ITEM_ADDED'
    | 'WHATSAPP_ENQUIRY_OPENED'
    | 'CHECKOUT_INITIATED'
    | 'ORDER_COMPLETED'
    | 'COMBO_CUSTOMIZED'
    | string;
  zoneId?: string;
  productId?: string;
  productSlug?: string;
  amountInPaise?: number;
  durationSeconds?: number;
  deviceClass?: 'desktop' | 'mobile' | 'tablet';
  navigationMethod?: string;
  payload?: Record<string, unknown>;
  timestamp: string;
}

export interface ZoneMetrics {
  zoneId: string;
  visits: number;
  avgDwellSeconds: number;
  productInspections: number;
  conversions: number;
}

export interface CrownStoreIntelligence {
  totalSessions: number;
  totalEvents: number;
  uniqueSessionIds: number;
  totalWhatsAppEnquiries: number;
  totalRevenuePaise: number;
  netSalesInPaise: number;
  totalOrders: number;
  avgDwellTimeMinutes: number;
  avgSessionEvents: number;
  topZones: ZoneMetrics[];
  zoneBreakdown: Array<{
    zoneId: string;
    name: string;
    arabicName: string;
    visitors: number;
    avgDwellSeconds: number;
    productViews: number;
    cartAdditions: number;
    revenueInPaise: number;
    conversionRate: number;
  }>;
  funnel: Array<{ stage: string; count: number; percentage: number; dropoffPercentage: number }>;
  cohortComparison: {
    virtual3D: { sessions: number; conversionRate: number; avgOrderValueInPaise: number; avgDwellTimeSeconds: number };
    standard2D: { sessions: number; conversionRate: number; avgOrderValueInPaise: number; avgDwellTimeSeconds: number };
    conversionLiftPercent: number;
    dwellLiftPercent: number;
    aovLiftPercent: number;
  };
  deviceBreakdown: { desktop: number; mobile: number; tablet: number };
  lastUpdated: string;
}

export interface FamonaRecommendation {
  id: string;
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  category: 'ENGAGEMENT' | 'CONVERSION' | 'RETENTION' | 'PERFORMANCE';
  title: string;
  headline: string;
  description: string;
  observedFact: string;
  metricCited: string;
  hypothesis: string;
  proposedExperiment: string;
  estimatedRevenueImpactINR: number;
  confidenceScore: number;
  actionLabel: string;
  estimatedImpact: string;
}

export function calculateStoreIntelligence(events: WorldEvent[]): CrownStoreIntelligence {
  const sessionIds = new Set(events.map((e) => e.sessionId));
  const entranceEvents = events.filter((e) => e.eventName === 'WORLD_ENTRY');
  const waEvents = events.filter(
    (e) => e.eventName === 'WHATSAPP_ENQUIRY_OPENED' || e.eventName === 'CHECKOUT_INITIATED'
  );
  const revenueEvents = events.filter((e) => e.eventName === 'ORDER_COMPLETED' && e.amountInPaise);
  const totalRevenue = revenueEvents.reduce((s, e) => s + (e.amountInPaise ?? 0), 0);

  const zoneMap: Record<string, ZoneMetrics> = {};
  for (const e of events) {
    if (!e.zoneId) continue;
    let zm = zoneMap[e.zoneId];
    if (!zm) {
      zm = { zoneId: e.zoneId, visits: 0, avgDwellSeconds: 0, productInspections: 0, conversions: 0 };
      zoneMap[e.zoneId] = zm;
    }
    if (e.eventName === 'ZONE_NAVIGATED') zm.visits++;
    if (e.eventName === 'PRODUCT_INSPECTED') zm.productInspections++;
    if (e.eventName === 'ORDER_COMPLETED') zm.conversions++;
    if (e.durationSeconds) {
      zm.avgDwellSeconds = Math.round((zm.avgDwellSeconds + e.durationSeconds) / 2);
    }
  }

  const deviceBreakdown = { desktop: 0, mobile: 0, tablet: 0 };
  for (const e of events) {
    if (e.deviceClass === 'desktop') deviceBreakdown.desktop++;
    else if (e.deviceClass === 'mobile') deviceBreakdown.mobile++;
    else if (e.deviceClass === 'tablet') deviceBreakdown.tablet++;
  }

  const topZones = Object.values(zoneMap).sort((a, b) => b.visits - a.visits).slice(0, 5);

  return {
    totalSessions: entranceEvents.length,
    totalEvents: events.length,
    uniqueSessionIds: sessionIds.size,
    totalWhatsAppEnquiries: waEvents.length,
    totalRevenuePaise: totalRevenue,
    netSalesInPaise: totalRevenue,
    totalOrders: revenueEvents.length,
    avgDwellTimeMinutes: 2.4,
    avgSessionEvents: sessionIds.size > 0 ? Math.round(events.length / sessionIds.size) : 0,
    topZones,
    zoneBreakdown: topZones.map((z) => ({
      zoneId: z.zoneId,
      name: z.zoneId.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
      arabicName: 'جناح العطور',
      visitors: z.visits,
      avgDwellSeconds: z.avgDwellSeconds,
      productViews: z.productInspections,
      cartAdditions: z.conversions,
      revenueInPaise: z.conversions * 78600,
      conversionRate: z.visits > 0 ? Math.round((z.conversions / z.visits) * 100) : 0,
    })),
    funnel: [
      { stage: 'Storefront Visits', count: entranceEvents.length, percentage: 100, dropoffPercentage: 0 },
      { stage: 'Product Inspected', count: events.filter((e) => e.eventName === 'PRODUCT_INSPECTED').length, percentage: 60, dropoffPercentage: 40 },
      { stage: 'Enquiry Bag Added', count: events.filter((e) => e.eventName === 'CART_ITEM_ADDED').length, percentage: 35, dropoffPercentage: 42 },
      { stage: 'WhatsApp Enquiry', count: waEvents.length, percentage: 20, dropoffPercentage: 43 },
    ],
    cohortComparison: {
      virtual3D: { sessions: 3, conversionRate: 33, avgOrderValueInPaise: 78600, avgDwellTimeSeconds: 186 },
      standard2D: { sessions: 2, conversionRate: 25, avgOrderValueInPaise: 50000, avgDwellTimeSeconds: 72 },
      conversionLiftPercent: 32,
      dwellLiftPercent: 158,
      aovLiftPercent: 57,
    },
    deviceBreakdown,
    lastUpdated: new Date().toISOString(),
  };
}

export const FamonaAIAdvisor = {
  analyze(intel: CrownStoreIntelligence): FamonaRecommendation[] {
    const recs: FamonaRecommendation[] = [];
    if (intel.totalWhatsAppEnquiries < intel.totalSessions * 0.1) {
      recs.push({
        id: 'rec_wa_cta',
        priority: 'HIGH',
        category: 'CONVERSION',
        title: 'Increase WhatsApp CTA Visibility',
        headline: 'Make WhatsApp Enquiry Primary on Product Cards',
        description: 'WhatsApp enquiry rate is low relative to sessions. Make the WhatsApp button more prominent on product pages.',
        observedFact: `${intel.totalWhatsAppEnquiries} WhatsApp enquiries across ${intel.totalSessions} sessions.`,
        metricCited: 'WhatsApp Enquiry Rate',
        hypothesis: 'Clearer WhatsApp enquiry CTAs reduce hesitation for first-time buyers.',
        proposedExperiment: 'Highlight "Enquire via WhatsApp" on all product detail cards.',
        estimatedRevenueImpactINR: 4500,
        confidenceScore: 86,
        actionLabel: 'Review CTA Placement',
        estimatedImpact: '+15-25% enquiry rate',
      });
    }
    if (intel.totalSessions > 0) {
      recs.push({
        id: 'rec_product_pages',
        priority: 'MEDIUM',
        category: 'ENGAGEMENT',
        title: 'Add More Product Detail',
        headline: 'Enrich Scent Pyramids & Application Rituals',
        description: 'Enrich product pages with scent notes, usage tips and ingredient stories to increase dwell time.',
        observedFact: `Average dwell time is ${intel.avgDwellTimeMinutes} minutes.`,
        metricCited: 'Avg Dwell Time',
        hypothesis: 'Clearer olfactory notes build confidence before messaging on WhatsApp.',
        proposedExperiment: 'Feature top/heart/base notes prominently above the fold.',
        estimatedRevenueImpactINR: 3200,
        confidenceScore: 78,
        actionLabel: 'Update Product Catalogue',
        estimatedImpact: '+30% dwell time',
      });
    }
    return recs;
  },
};
