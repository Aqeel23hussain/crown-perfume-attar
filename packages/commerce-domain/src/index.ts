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

export interface ProductVariant {
  id: string;
  title: string;
  format: string;
  capacityMl?: number;
  priceInPaise: number;
  sku?: string;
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
  notes: {
    top: string[];
    heart: string[];
    base: string[];
  };
  imageUrl: string;
  isFeatured?: boolean;
  isSignature?: boolean;
  tags?: string[];
}

export interface SeedProductWithVariants {
  product: ProductEntity;
  variants: ProductVariant[];
}

// ── Canonical Product Catalogue ──────────────────────────────
// Source: Crown Perfume & Attar catalogue (displayed prices)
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
      notes: { top: ['Bergamot', 'Cardamom', 'Artemisia'], heart: ['Lavender', 'Iris', 'Cedar'], base: ['Sandalwood', 'Amber', 'Musk'] },
      imageUrl: '/products/crown-legend-7.jpg',
      isFeatured: true,
    },
    variants: [
      { id: 'var_cr7_50ml', title: '50ml Extrait Spray', format: '50ml Spray', priceInPaise: 50000 },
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
      notes: { top: ['Mandarin', 'Peony', 'Citrus'], heart: ['Rose', 'Osmanthus'], base: ['Patchouli', 'Sandalwood', 'Pink Pepper'] },
      imageUrl: '/products/flora-royale.jpg',
      isFeatured: true,
    },
    variants: [
      { id: 'var_flora_50ml', title: '50ml Extrait Spray', format: '50ml Spray', priceInPaise: 50000 },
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
      notes: { top: ['Pear', 'Lavender', 'Mint'], heart: ['Cinnamon', 'Clary Sage', 'Caraway'], base: ['Black Vanilla', 'Amber', 'Cedar'] },
      imageUrl: '/products/ultra-seduction.jpg',
    },
    variants: [
      { id: 'var_ultra_50ml', title: '50ml Extrait Spray', format: '50ml Spray', priceInPaise: 65000 },
    ],
  },
  {
    product: {
      id: 'prod_musk_tharwa',
      slug: 'musk-tharwa-perfume-50ml',
      name: 'Al Tahara',
      posterName: 'Al Tahara',
      arabicName: 'مسك الثروة',
      subtitle: 'Velvet White Musk, Soft Iris & Creamy Amber',
      description: 'Clean, serene white musk elevated with powdery iris and warm golden amber for everyday wear.',
      story: 'A tribute to classical Arabian purity, reimagined as a fine mist spray.',
      category: 'perfume_50ml',
      olfactoryFamily: 'Clean Musk',
      notes: { top: ['White Musk', 'Aldehydes'], heart: ['Iris', 'White Rose'], base: ['Creamy Amber', 'Sandalwood'] },
      imageUrl: '/products/musk-tharwa.jpg',
    },
    variants: [
      { id: 'var_musk_tharwa_50ml', title: '50ml Extrait Spray', format: '50ml Spray', priceInPaise: 70000 },
    ],
  },
  {
    product: {
      id: 'prod_rave_noir',
      slug: 'rave-noir-perfume-50ml',
      name: 'Rave Now',
      posterName: 'Rave Now',
      arabicName: 'ريف نوار',
      subtitle: 'Smoked Pineapple, Birch Wood & Black Amber',
      description: 'A vibrant, modern crowd-pleaser opening with charred pineapple and bergamot over dry smoky woods.',
      story: 'Bold, youthful, and unmistakably magnetic from the very first spray.',
      category: 'perfume_50ml',
      olfactoryFamily: 'Fruity Woody',
      notes: { top: ['Pineapple', 'Blackcurrant', 'Bergamot'], heart: ['Birch', 'Patchouli', 'Jasmine'], base: ['Oakmoss', 'Ambergris', 'Vanilla'] },
      imageUrl: '/products/rave-noir.jpg',
    },
    variants: [
      { id: 'var_rave_noir_50ml', title: '50ml Extrait Spray', format: '50ml Spray', priceInPaise: 80000 },
    ],
  },
  {
    product: {
      id: 'prod_aqua_azzurra',
      slug: 'aqua-azzurra-perfume-50ml',
      name: 'Fresh Water',
      posterName: 'Fresh Water',
      arabicName: 'أكوا أزورا',
      subtitle: 'Crisp Sea Breeze, Neroli & White Cedar',
      description: 'Refreshing coastal clarity with sparkling Sicilian lemon, marine accords, and clean driftwood.',
      story: 'Bottled Mediterranean breeze tailored for warm Indian summers.',
      category: 'perfume_50ml',
      olfactoryFamily: 'Aquatic Fresh',
      notes: { top: ['Sea Salt', 'Sicilian Lemon', 'Mint'], heart: ['Neroli', 'Rosemary'], base: ['White Cedar', 'Musk'] },
      imageUrl: '/products/aqua-azzurra.jpg',
    },
    variants: [
      { id: 'var_aqua_50ml', title: '50ml Extrait Spray', format: '50ml Spray', priceInPaise: 50000 },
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
      story: 'A bright, fresh fragrance profile for warm-weather wear.',
      category: 'perfume_50ml',
      olfactoryFamily: 'Aquatic Amber',
      notes: { top: ['Apple', 'Bergamot', 'Lemon', 'Cinnamon'], heart: ['Plum', 'Orange Blossom', 'Cardamom'], base: ['Ambergris', 'Musk', 'Driftwood'] },
      imageUrl: '/products/hawas-al-bahr.jpg',
      isFeatured: true,
    },
    variants: [
      { id: 'var_hawas_50ml', title: '50ml Extrait Spray', format: '50ml Spray', priceInPaise: 70000 },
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
      notes: { top: ['Fig Leaf', 'Green Fig'], heart: ['Coconut Milk', 'Green Notes'], base: ['White Cedar', 'Fig Tree Wood'] },
      imageUrl: '/products/figuier-botanique.jpg',
    },
    variants: [
      { id: 'var_figuier_50ml', title: '50ml Extrait Spray', format: '50ml Spray', priceInPaise: 65000 },
    ],
  },
  {
    product: {
      id: 'prod_aventis_imperial',
      slug: 'aventis-imperial-perfume-50ml',
      name: 'CA 5 Imperial',
      posterName: 'CA 5',
      arabicName: 'سي إيه ٥',
      subtitle: 'Royal Pineapple, Smoky Birch & Ambergris',
      description: 'The timeless conqueror’s blend of crisp blackcurrant, royal pineapple, dry birchwood, and rich oakmoss.',
      story: 'Celebrated worldwide as the gold standard of executive luxury.',
      category: 'perfume_50ml',
      olfactoryFamily: 'Chypre Fruity',
      notes: { top: ['Pineapple', 'Bergamot', 'Blackcurrant', 'Apple'], heart: ['Birch', 'Patchouli', 'Moroccan Jasmine'], base: ['Musk', 'Oakmoss', 'Ambergris', 'Vanilla'] },
      imageUrl: '/products/aventis-imperial.jpg',
      isFeatured: true,
    },
    variants: [
      { id: 'var_aventis_50ml', title: '50ml Extrait Spray', format: '50ml Spray', priceInPaise: 55000 },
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
      notes: { top: ['Blood Mandarin', 'Grapefruit', 'Mint'], heart: ['Cinnamon', 'Spicy Notes', 'Rose'], base: ['Amber', 'Leather', 'Patchouli'] },
      imageUrl: '/products/crown-sovereign-1m.jpg',
    },
    variants: [
      { id: 'var_1m_50ml', title: '50ml Extrait Spray', format: '50ml Spray', priceInPaise: 55000 },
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
      notes: { top: ['Kashmiri Saffron', 'Taif Rose'], heart: ['Dehn Al Oud', 'Amber'], base: ['Royal Musk', 'Sandalwood'] },
      imageUrl: '/products/crown-imperial-786.jpg',
      isFeatured: true,
    },
    variants: [
      { id: 'var_imperial_786_50ml', title: '50ml Extrait Spray', format: '50ml Spray', priceInPaise: 78600 },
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
      notes: { top: ['Bergamot', 'Citrus'], heart: ['Marine Accord', 'Cardamom'], base: ['Ambergris', 'Musk'] },
      imageUrl: '/products/hawas-6.jpg',
      isFeatured: true,
    },
    variants: [
      { id: 'var_hawas6_50ml', title: '50ml Extrait Spray', format: '50ml Spray', priceInPaise: 60000 },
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
      notes: { top: ['Blood Orange', 'Red Berry'], heart: ['Damascene Rose', 'Saffron'], base: ['Dark Amber', 'Musk'] },
      imageUrl: '/products/vampire-blood.jpg',
      isFeatured: true,
    },
    variants: [
      { id: 'var_vampire_50ml', title: '50ml Extrait Spray', format: '50ml Spray', priceInPaise: 70000 },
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
      notes: { top: ['Agarwood (Oud)', 'Woody Notes'], heart: ['Sugar', 'Vanilla'], base: ['Labdanum', 'Amber', 'Musk'] },
      imageUrl: '/products/ameer-al-oud.jpg',
      isFeatured: true,
    },
    variants: [
      { id: 'var_ameer_10ml', title: '10ml Attar Roll-On', format: '10ml Attar', priceInPaise: 30000 },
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
      notes: { top: ['Bergamot', 'Rose Petal'], heart: ['Wild Honey', 'Jasmine'], base: ['Golden Amber', 'Sandalwood'] },
      imageUrl: '/products/zohrana.jpg',
    },
    variants: [
      { id: 'var_zohrana_10ml', title: '10ml Attar Roll-On', format: '10ml Attar', priceInPaise: 35000 },
    ],
  },
  {
    product: {
      id: 'prod_hajre_aswad',
      slug: 'hajre-aswad-attar-10ml',
      name: 'Hajre Aswad',
      posterName: 'Hajre Aswad',
      arabicName: 'حجر الأسود',
      subtitle: 'Black Musk, Frankincense & Spiced Woods',
      description: 'A warm, resinous attar profile built around black musk, frankincense and oud.',
      story: 'A rich, composed profile for evening wear and considered occasions.',
      category: 'attar_10ml',
      olfactoryFamily: 'Black Musk & Oud',
      notes: { top: ['Frankincense', 'Nutmeg'], heart: ['Black Musk', 'Rose'], base: ['Aged Oud', 'Sandalwood'] },
      imageUrl: '/products/hajre-aswad.jpg',
      isFeatured: true,
    },
    variants: [
      { id: 'var_hajre_10ml', title: '10ml Attar Roll-On', format: '10ml Attar', priceInPaise: 30000 },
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
      notes: { top: ['Artemisia', 'Lemon'], heart: ['White Oud', 'Cardamom'], base: ['White Musk', 'Amber'] },
      imageUrl: '/products/white-oud.jpg',
    },
    variants: [
      { id: 'var_white_oud_10ml', title: '10ml Attar Roll-On', format: '10ml Attar', priceInPaise: 35000 },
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
      notes: { top: ['Mandarin', 'Pink Pepper'], heart: ['Saffron', 'Nutmeg'], base: ['Agarwood', 'Amber'] },
      imageUrl: '/products/purple-oud.jpg',
    },
    variants: [
      { id: 'var_purple_oud_10ml', title: '10ml Attar Roll-On', format: '10ml Attar', priceInPaise: 30000 },
    ],
  },
  {
    product: {
      id: 'prod_shaya',
      slug: 'shaya-attar-10ml',
      name: 'Shaya',
      posterName: 'Shaya',
      arabicName: 'شايا',
      subtitle: 'Oud, Sweet Amber & Exotic Florals',
      description: 'A captivating, balanced Arabian attar weaving soft florals into creamy amber and lingering woods.',
      story: 'Crafted for effortless charm from morning majlis to evening gatherings.',
      category: 'attar_10ml',
      olfactoryFamily: 'Floral Amber',
      notes: { top: ['Bergamot', 'Saffron'], heart: ['Rose', 'Jasmine'], base: ['Amber', 'Oud', 'Musk'] },
      imageUrl: '/products/shaya.jpg',
    },
    variants: [
      { id: 'var_shaya_10ml', title: '10ml Attar Roll-On', format: '10ml Attar', priceInPaise: 30000 },
    ],
  },
  {
    product: {
      id: 'prod_gucci_guilty_attar',
      slug: 'gucci-guilty-attar-10ml',
      name: 'Guilty',
      posterName: 'Guilty',
      arabicName: 'جيلتي عطر',
      subtitle: 'Lavender, Orange Blossom & Rich Patchouli',
      description: 'A modern, clean fragrance profile presented as a concentrated attar oil.',
      story: 'A contemporary profile with a warm, traditional oil character.',
      category: 'attar_10ml',
      olfactoryFamily: 'Aromatic Fougère',
      notes: { top: ['Lavender', 'Amalfi Lemon'], heart: ['African Orange Flower'], base: ['Patchouli', 'Virginia Cedar'] },
      imageUrl: '/products/gucci-guilty.jpg',
    },
    variants: [
      { id: 'var_gucci_guilty_10ml', title: '10ml Attar Roll-On', format: '10ml Attar', priceInPaise: 30000 },
    ],
  },
  {
    product: {
      id: 'prod_keswa',
      slug: 'keswa-attar-10ml',
      name: 'Kiswah',
      posterName: 'Kiswah',
      arabicName: 'كسوة الكعبة',
      subtitle: 'Taif Rose, Aged Dehn Al Oud & Black Musk',
      description: 'A rich attar profile blending Taif rose, aged oud and musk.',
      story: 'A distinctive floral-oud profile suited to special occasions and gifting.',
      category: 'attar_10ml',
      olfactoryFamily: 'Royal Oud & Rose',
      notes: { top: ['Taif Rose', 'Saffron'], heart: ['Aged Dehn Al Oud', 'Frankincense'], base: ['Black Musk', 'Amber'] },
      imageUrl: '/products/keswa.jpg',
      isFeatured: true,
    },
    variants: [
      { id: 'var_keswa_10ml', title: '10ml Reserve Attar Roll-On', format: '10ml Attar', priceInPaise: 30000 },
    ],
  },
  {
    product: {
      id: 'prod_chishtya_bland',
      slug: 'chishtya-bland-attar-10ml',
      name: 'Chishtya Bland',
      posterName: 'Chishtya Bland',
      arabicName: 'چشتیہ بلینڈ',
      subtitle: 'Ajmer Rose, Sandalwood & Musk',
      description: 'A traditional Sufi-inspired blend of cooling rosewater, Mysore sandalwood, and serene white musk.',
      story: 'A soft floral-woody profile with a calm, warm character.',
      category: 'attar_10ml',
      olfactoryFamily: 'Sufi Floral Woody',
      notes: { top: ['Desi Rose', 'Saffron'], heart: ['Sandalwood', 'Kewda'], base: ['White Musk', 'Amber'] },
      imageUrl: '/products/chishtya-bland.jpg',
    },
    variants: [
      { id: 'var_chishtya_10ml', title: '10ml Attar Roll-On', format: '10ml Attar', priceInPaise: 55000 },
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
      description: 'An opulent classical mukhalat weaving Taif rose, warm saffron, and crystalline ambergris in concentrated oil form.',
      story: 'A timeless Middle Eastern signature crafted for festive occasions and distinguished daily wear.',
      category: 'attar_10ml',
      olfactoryFamily: 'Classical Mukhalat',
      notes: { top: ['Saffron', 'Bergamot'], heart: ['Taif Rose', 'Jasmine'], base: ['Ambergris', 'Sandalwood', 'Musk'] },
      imageUrl: '/products/mukhalat.jpg',
      isFeatured: true,
    },
    variants: [
      { id: 'var_mukhalat_12ml', title: '12ml Attar Roll-On', format: '12ml Attar', priceInPaise: 40000 },
    ],
  },
  {
    product: {
      id: 'prod_rawdah',
      slug: 'rawdah-attar-12ml',
      name: 'Rawdha',
      posterName: 'Rawdha',
      arabicName: 'عطر الروضة',
      subtitle: 'Rose, Musk & Woods',
      description: 'A soft floral-woody attar profile with rose, warm cedar and musk.',
      story: 'A gentle floral profile for everyday wear and gifting.',
      category: 'attar_10ml',
      olfactoryFamily: 'Floral Musk',
      notes: { top: ['Rosewater', 'Green Leaves'], heart: ['Damascene Rose', 'Oud'], base: ['White Musk', 'Cedarwood'] },
      imageUrl: '/products/rawdah.jpg',
      isFeatured: true,
    },
    variants: [
      { id: 'var_rawdah_12ml', title: '10ml Attar Roll-On', format: '10ml Attar', priceInPaise: 35000 },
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
      subtitle: 'Any 3 eligible 10ml Attars in Velvet Presentation Box',
      description: 'A three-attar gift set featuring selected 10ml attars, presented in a gold-embossed velvet chest.',
      story: 'Same Fragrance • More Happiness. Ideal for gifting, weddings, and personal attar wardrobes.',
      category: 'combo_offer',
      olfactoryFamily: 'Curated Trio',
      notes: { top: ['Your Choice #1'], heart: ['Your Choice #2'], base: ['Your Choice #3'] },
      imageUrl: '/products/signature-combo-786.jpg',
      isFeatured: true,
    },
    variants: [
      { id: 'var_combo_786', title: '3 × 10ml Velvet Gift Set', format: '3 × 10ml Box', priceInPaise: 78600 },
    ],
  },
];

// Current catalogue bundle selection rule. Confirm with the owner before changing or publishing the offer.
export const ATTAR_COMBO_RULES = {
  selectionCount: 3,
  maxUnitPriceInPaise: 35000,
} as const;

export function validateAttarComboSelection(productIds: string[]): boolean {
  if (
    productIds.length !== ATTAR_COMBO_RULES.selectionCount ||
    new Set(productIds).size !== ATTAR_COMBO_RULES.selectionCount
  ) {
    return false;
  }

  return productIds.every((productId) => {
    const item = SIGNATURE_FRAGRANCES.find((entry) => entry.product.id === productId);
    const variant = item?.variants[0];
    const priceInPaise = variant?.priceInPaise;
    const format = `${variant?.format ?? ''} ${variant?.title ?? ''}`.toLowerCase();
    return (
      item?.product.category === 'attar_10ml' &&
      format.includes('10ml') &&
      typeof priceInPaise === 'number' &&
      priceInPaise <= ATTAR_COMBO_RULES.maxUnitPriceInPaise
    );
  });
}

// ── Enquiry Bag types (WhatsApp-first commerce) ──────────────
export interface CartItemProps {
  productId?: string;
  variantId: string;
  productSlug: string;
  productName: string;
  variantTitle: string;
  format?: string;
  unitPriceInPaise: number;
  quantity: number;
  imageUrl?: string;
}

export interface CartSummary {
  items: CartItemProps[];
  itemCount: number;
  subtotalInPaise: number;
}

// ── Enquiry Bag domain object ─────────────────────────────────
function normalizeCartItem(value: unknown): CartItemProps | null {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  const item = value as Record<string, unknown>;
  const requiredStrings = ['variantId', 'productSlug', 'productName', 'variantTitle'] as const;

  for (const key of requiredStrings) {
    if (typeof item[key] !== 'string' || !item[key].trim() || item[key].length > 200) return null;
  }

  if (
    typeof item.unitPriceInPaise !== 'number' ||
    !Number.isSafeInteger(item.unitPriceInPaise) ||
    item.unitPriceInPaise <= 0 ||
    typeof item.quantity !== 'number' ||
    !Number.isFinite(item.quantity) ||
    item.quantity <= 0
  ) {
    return null;
  }

  const optionalString = (key: 'productId' | 'format' | 'imageUrl', maxLength: number) => {
    const candidate = item[key];
    return typeof candidate === 'string' && candidate.length <= maxLength ? candidate : undefined;
  };

  return {
    productId: optionalString('productId', 200),
    variantId: (item.variantId as string).trim(),
    productSlug: (item.productSlug as string).trim(),
    productName: (item.productName as string).trim(),
    variantTitle: (item.variantTitle as string).trim(),
    format: optionalString('format', 100),
    unitPriceInPaise: item.unitPriceInPaise,
    quantity: Math.min(99, Math.max(1, Math.floor(item.quantity))),
    imageUrl: optionalString('imageUrl', 500),
  };
}

export class Cart {
  private items: CartItemProps[];

  constructor(items: CartItemProps[] = []) {
    this.items = items
      .map((item) => normalizeCartItem(item))
      .filter((item): item is CartItemProps => item !== null);
  }

  addItem(item: CartItemProps): void {
    const normalized = normalizeCartItem(item);
    if (!normalized) return;

    const existing = this.items.find((current) => current.variantId === normalized.variantId);
    if (existing) {
      existing.quantity = Math.min(existing.quantity + normalized.quantity, 99);
      return;
    }

    this.items.push(normalized);
  }

  updateQuantity(variantId: string, quantity: number): void {
    if (!Number.isFinite(quantity) || quantity <= 0) {
      this.removeItem(variantId);
      return;
    }
    const item = this.items.find((current) => current.variantId === variantId);
    if (item) item.quantity = Math.min(99, Math.max(1, Math.floor(quantity)));
  }

  removeItem(variantId: string): void {
    this.items = this.items.filter((item) => item.variantId !== variantId);
  }

  getSummary(): CartSummary {
    const items = this.items.map((item) => ({ ...item }));
    return {
      items,
      itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
      subtotalInPaise: items.reduce(
        (sum, item) => sum + item.unitPriceInPaise * item.quantity,
        0
      ),
    };
  }
}

// ── WhatsApp enquiry message composer ────────────────────────
const WA_NUMBER = '919825140115';

export function composeEnquiryWhatsAppMessage(summary: CartSummary): string {
  const itemLines = summary.items
    .map(
      (item) =>
        `• ${item.productName} — ${item.variantTitle} × ${item.quantity} (Displayed: ${formatINR(item.unitPriceInPaise * item.quantity)})`
    )
    .join('\n');

  return [
    'Hello Crown Perfume & Attar 👑',
    '',
    'I would like to enquire about the following items:',
    '',
    itemLines,
    '',
    `Displayed item subtotal: ${formatINR(summary.subtotalInPaise)}`,
    '',
    'Please confirm current availability, final price, delivery options and charges, dispatch timeline, payment method and terms.',
    'Displayed prices are indicative. This is an enquiry only; no order or payment is confirmed on the website.',
  ].join('\n');
}

export function buildWhatsAppEnquiryURL(summary: CartSummary): string {
  const message = composeEnquiryWhatsAppMessage(summary);
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}
