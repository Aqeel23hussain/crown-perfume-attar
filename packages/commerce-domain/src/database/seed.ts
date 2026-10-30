/**
 * Crown Perfume & Attar — 6 Signature Fragrances Seed Data
 * All prices strictly represented as integer paise (1 INR = 100 paise).
 */

import type { ProductProps } from '../entities/product.ts';
import type { VariantProps } from '../entities/variant.ts';

export interface SeedProductWithVariants {
  product: ProductProps;
  variants: VariantProps[];
}

export const SIGNATURE_FRAGRANCES: SeedProductWithVariants[] = [
  {
    product: {
      id: 'prod_oudh_maliki',
      slug: 'dehn-al-oudh-al-maliki',
      name: 'Dehn Al Oudh Al-Maliki',
      arabicName: 'دهن العود الملكي',
      subtitle: 'Royal Aged Cambodi Vintage Pure Oud Oil',
      description: 'Extracted from ancient heartwood in Koh Kong and aged for twenty-five years in seasoned oak barrels. An intensely resinous, deep balsamic profile opening with sun-drenched wild honey and settling into sweet medicinal wood smoke, rich leather, and sacred temple warmth.',
      story: 'Distilled using age-old copper alembics, Al-Maliki was originally reserved exclusively for royal Arabian dignitaries. Each drop is concentrated pure oil, untainted by solvents or alcohol.',
      category: 'pure_dehn_oud',
      olfactoryFamily: 'Spicy Oud',
      notes: {
        top: ['Aged Cambodi Agarwood Smoke', 'Wild Mountain Honey'],
        heart: ['Dark Leather', 'Balsamic Resin', 'Sweet Tobacco Leaf'],
        base: ['Ancient Cedar', 'Warm Earth', 'Smoky Oak Amber'],
      },
      longevityHours: 24,
      sillage: 'Royal Majestic',
      origin: 'Koh Kong, Cambodia (Aged 25 Years)',
      applicationRitual: 'Touch the glass applicator to your inner wrists, warm the oil between your palms, and softly sweep across your collar and neck nape.',
      imageUrl: '/assets/products/oudh-maliki.webp',
      isSignature: true,
      featuredOrder: 1,
      isActive: true,
    },
    variants: [
      {
        id: 'var_oud_12ml',
        productId: 'prod_oudh_maliki',
        sku: 'CROWN-OUD-12ML',
        title: '1 Tola (12ml) Pure Concentrated Perfume Oil',
        format: 'tola_oil',
        capacityMl: 12,
        priceInPaise: 1499900, // ₹14,999
        compareAtPriceInPaise: 1750000, // ₹17,500
        stockQuantity: 15,
        weightGrams: 120,
        isAvailable: true,
      },
      {
        id: 'var_oud_03ml',
        productId: 'prod_oudh_maliki',
        sku: 'CROWN-OUD-03ML',
        title: '1/4 Tola (3ml) Pure Concentrated Perfume Oil',
        format: 'tola_oil',
        capacityMl: 3,
        priceInPaise: 449900, // ₹4,499
        compareAtPriceInPaise: 500000, // ₹5,000
        stockQuantity: 35,
        weightGrams: 60,
        isAvailable: true,
      },
      {
        id: 'var_oud_50sp',
        productId: 'prod_oudh_maliki',
        sku: 'CROWN-OUD-50SP',
        title: '50ml Extrait de Parfum Spray Flacon',
        format: 'spray_flacon',
        capacityMl: 50,
        priceInPaise: 1199900, // ₹11,999
        compareAtPriceInPaise: 1350000, // ₹13,500
        stockQuantity: 20,
        weightGrams: 280,
        isAvailable: true,
      },
    ],
  },
  {
    product: {
      id: 'prod_musk_tahara',
      slug: 'musk-tahara-al-safwa',
      name: 'Musk Tahara Al-Safwa',
      arabicName: 'مسك الطهارة الصفوة',
      subtitle: 'Pristine Royal White Silk Musk',
      description: 'The quintessence of celestial purity. A velvety, thick ivory nectar radiating with crisp white lotus, delicate powdery iris, and an intimate aura of sweet warm skin.',
      story: 'Revered across Arabian dynasties as the fragrance of spiritual serenity and ceremonial renewal. Tahara Al-Safwa delivers an ethereal, comforting presence that lingers gently for days.',
      category: 'luxury_attar',
      olfactoryFamily: 'Floral Musk',
      notes: {
        top: ['White Lotus Bloom', 'Powdery Violet Leaf'],
        heart: ['Florentine Orris', 'Damascus Jasmine Nectar'],
        base: ['Celestial White Musk', 'Soft Sandalwood Cream', 'Clean Amber Silk'],
      },
      longevityHours: 18,
      sillage: 'Intimate',
      origin: 'Grasse & Arabian Gulf',
      applicationRitual: 'Apply a subtle drop to pulse points post-ablution for an enduring cloud of tranquil elegance.',
      imageUrl: '/assets/products/musk-tahara.webp',
      isSignature: true,
      featuredOrder: 2,
      isActive: true,
    },
    variants: [
      {
        id: 'var_musk_12ml',
        productId: 'prod_musk_tahara',
        sku: 'CROWN-MUSK-12ML',
        title: '1 Tola (12ml) Pure Concentrated Perfume Oil',
        format: 'tola_oil',
        capacityMl: 12,
        priceInPaise: 349900, // ₹3,499
        compareAtPriceInPaise: 420000, // ₹4,200
        stockQuantity: 60,
        weightGrams: 120,
        isAvailable: true,
      },
      {
        id: 'var_musk_03ml',
        productId: 'prod_musk_tahara',
        sku: 'CROWN-MUSK-03ML',
        title: '1/4 Tola (3ml) Pure Concentrated Perfume Oil',
        format: 'tola_oil',
        capacityMl: 3,
        priceInPaise: 119900, // ₹1,199
        compareAtPriceInPaise: 150000, // ₹1,500
        stockQuantity: 120,
        weightGrams: 60,
        isAvailable: true,
      },
      {
        id: 'var_musk_50sp',
        productId: 'prod_musk_tahara',
        sku: 'CROWN-MUSK-50SP',
        title: '50ml Extrait de Parfum Spray Flacon',
        format: 'spray_flacon',
        capacityMl: 50,
        priceInPaise: 499900, // ₹4,999
        compareAtPriceInPaise: 580000, // ₹5,800
        stockQuantity: 40,
        weightGrams: 280,
        isAvailable: true,
      },
    ],
  },
  {
    product: {
      id: 'prod_ward_taifi',
      slug: 'ward-taifi-royal',
      name: 'Ward Taifi Royal',
      arabicName: 'ورد طائفي ملكي',
      subtitle: 'Hand-Harvested Taif Mountain Rose & Ambergris',
      description: 'Harvested at pre-dawn twilight from the misty mountain terraces of Taif. Over 40,000 velvety pink petals yield a single tola of this rare, sparkling, tea-infused golden rose attar.',
      story: 'Taif roses have perfumed royal courts for over half a millennium. Their crisp altitude imbues the petals with an intoxicating effervescence unmatched anywhere else on earth.',
      category: 'luxury_attar',
      olfactoryFamily: 'Floral Amber',
      notes: {
        top: ['Taif Mountain Rose Dew', 'Pink Peppercorn Sparkle'],
        heart: ['Centifolia Absolute', 'Wild Saffron Threads', 'Geranium Bourbon'],
        base: ['White Ambergris', 'Aged Mysore Sandalwood', 'Golden Honey'],
      },
      longevityHours: 16,
      sillage: 'Enveloping',
      origin: 'Taif Terraces, Kingdom of Saudi Arabia',
      applicationRitual: 'Glide the crystal wand over the hollow of your neck and inner elbows.',
      imageUrl: '/assets/products/ward-taifi.webp',
      isSignature: true,
      featuredOrder: 3,
      isActive: true,
    },
    variants: [
      {
        id: 'var_rose_12ml',
        productId: 'prod_ward_taifi',
        sku: 'CROWN-ROSE-12ML',
        title: '1 Tola (12ml) Pure Concentrated Perfume Oil',
        format: 'tola_oil',
        capacityMl: 12,
        priceInPaise: 899900, // ₹8,999
        compareAtPriceInPaise: 1050000, // ₹10,500
        stockQuantity: 25,
        weightGrams: 120,
        isAvailable: true,
      },
      {
        id: 'var_rose_03ml',
        productId: 'prod_ward_taifi',
        sku: 'CROWN-ROSE-03ML',
        title: '1/4 Tola (3ml) Pure Concentrated Perfume Oil',
        format: 'tola_oil',
        capacityMl: 3,
        priceInPaise: 279900, // ₹2,799
        compareAtPriceInPaise: 320000, // ₹3,200
        stockQuantity: 50,
        weightGrams: 60,
        isAvailable: true,
      },
      {
        id: 'var_rose_50sp',
        productId: 'prod_ward_taifi',
        sku: 'CROWN-ROSE-50SP',
        title: '50ml Extrait de Parfum Spray Flacon',
        format: 'spray_flacon',
        capacityMl: 50,
        priceInPaise: 749900, // ₹7,499
        compareAtPriceInPaise: 850000, // ₹8,500
        stockQuantity: 30,
        weightGrams: 280,
        isAvailable: true,
      },
    ],
  },
  {
    product: {
      id: 'prod_amber_haramain',
      slug: 'amber-al-haramain',
      name: 'Amber Al-Haramain',
      arabicName: 'عنبر الحرمين',
      subtitle: 'Sacred Golden Fossil Amber & Omani Frankincense',
      description: 'A warm, radiant symphony of golden fossilized amber, Royal Green Hojari frankincense tears, and creamy Madagascar bourbon vanilla, finished with spiced tonka bean.',
      story: 'Inspired by the sacred courtyards of the Holy Sanctuaries at twilight, where aromatic resins infuse the cool desert air with profound majesty and quiet devotion.',
      category: 'signature_blend',
      olfactoryFamily: 'Oriental Woody',
      notes: {
        top: ['Royal Green Hojari Frankincense', 'Bitter Orange Peel'],
        heart: ['Golden Fossil Amber', 'Ceylonese Cinnamon Bark', 'Nutmeg'],
        base: ['Madagascar Bourbon Vanilla', 'Roasted Tonka Bean', 'Benzoin Tears'],
      },
      longevityHours: 20,
      sillage: 'Enveloping',
      origin: 'Dhofar, Oman & Baltic Region',
      applicationRitual: 'Warm two drops between wrists and gently pat along the collarbone.',
      imageUrl: '/assets/products/amber-haramain.webp',
      isSignature: true,
      featuredOrder: 4,
      isActive: true,
    },
    variants: [
      {
        id: 'var_amb_12ml',
        productId: 'prod_amber_haramain',
        sku: 'CROWN-AMB-12ML',
        title: '1 Tola (12ml) Pure Concentrated Perfume Oil',
        format: 'tola_oil',
        capacityMl: 12,
        priceInPaise: 549900, // ₹5,499
        compareAtPriceInPaise: 650000, // ₹6,500
        stockQuantity: 45,
        weightGrams: 120,
        isAvailable: true,
      },
      {
        id: 'var_amb_03ml',
        productId: 'prod_amber_haramain',
        sku: 'CROWN-AMB-03ML',
        title: '1/4 Tola (3ml) Pure Concentrated Perfume Oil',
        format: 'tola_oil',
        capacityMl: 3,
        priceInPaise: 179900, // ₹1,799
        compareAtPriceInPaise: 210000, // ₹2,100
        stockQuantity: 85,
        weightGrams: 60,
        isAvailable: true,
      },
      {
        id: 'var_amb_50sp',
        productId: 'prod_amber_haramain',
        sku: 'CROWN-AMB-50SP',
        title: '50ml Extrait de Parfum Spray Flacon',
        format: 'spray_flacon',
        capacityMl: 50,
        priceInPaise: 599900, // ₹5,999
        compareAtPriceInPaise: 699900, // ₹6,999
        stockQuantity: 35,
        weightGrams: 280,
        isAvailable: true,
      },
    ],
  },
  {
    product: {
      id: 'prod_mukhallat_madina',
      slug: 'mukhallat-madina',
      name: 'Mukhallat Madina',
      arabicName: 'مخلط المدينة',
      subtitle: "Heritage Fragrance of the Prophet's City",
      description: "The signature heritage blend crafted to evoke the fragrant breeze moving across the Prophet's Mosque in Madina Sharif. Harmonizes Kalakassi oud, Persian saffron, sweet date blossom, and crystalline white musk.",
      story: "Crafted as Crown's founding hallmark. This timeless mukhallat recreates the unmistakable atmosphere of peace, heritage, and timeless hospitality found in the historic lanes of Madina.",
      category: 'signature_blend',
      olfactoryFamily: 'Musk & Amber',
      notes: {
        top: ['Saffron Stigmas', 'Date Blossom Nectar', 'Bergamot'],
        heart: ['Taif Rose Accord', 'Cardamom Seed', 'Night-Blooming Jasmine'],
        base: ['Kalakassi Agarwood', 'Silken White Musk', 'Warm Golden Amber'],
      },
      longevityHours: 22,
      sillage: 'Royal Majestic',
      origin: 'Madina Sharif & Arabian Peninsula',
      applicationRitual: 'Dispense upon pulse points and the lapels of traditional attire.',
      imageUrl: '/assets/products/mukhallat-madina.webp',
      isSignature: true,
      featuredOrder: 5,
      isActive: true,
    },
    variants: [
      {
        id: 'var_mkh_12ml',
        productId: 'prod_mukhallat_madina',
        sku: 'CROWN-MKH-12ML',
        title: '1 Tola (12ml) Pure Concentrated Perfume Oil',
        format: 'tola_oil',
        capacityMl: 12,
        priceInPaise: 649900, // ₹6,499
        compareAtPriceInPaise: 750000, // ₹7,500
        stockQuantity: 50,
        weightGrams: 120,
        isAvailable: true,
      },
      {
        id: 'var_mkh_03ml',
        productId: 'prod_mukhallat_madina',
        sku: 'CROWN-MKH-03ML',
        title: '1/4 Tola (3ml) Pure Concentrated Perfume Oil',
        format: 'tola_oil',
        capacityMl: 3,
        priceInPaise: 199900, // ₹1,999
        compareAtPriceInPaise: 240000, // ₹2,400
        stockQuantity: 90,
        weightGrams: 60,
        isAvailable: true,
      },
      {
        id: 'var_mkh_50sp',
        productId: 'prod_mukhallat_madina',
        sku: 'CROWN-MKH-50SP',
        title: '50ml Extrait de Parfum Spray Flacon',
        format: 'spray_flacon',
        capacityMl: 50,
        priceInPaise: 649900, // ₹6,499
        compareAtPriceInPaise: 750000, // ₹7,500
        stockQuantity: 40,
        weightGrams: 280,
        isAvailable: true,
      },
    ],
  },
  {
    product: {
      id: 'prod_bakhoor_rawdah',
      slug: 'bakhoor-al-rawdah',
      name: 'Bakhoor Al-Rawdah',
      arabicName: 'بخور الروضة',
      subtitle: 'Artisanal Sanctuary Incense Wood Chips & Royal Resins',
      description: 'Select natural agarwood chips soaked in vintage sandalwood oil, amber resin, and musk attar. Formulated for burning over charcoal or electric mabkhara to fumigate sanctuary homes and fine garments.',
      story: 'Traditionally used before Friday prayers and family gatherings to elevate the sanctity of living spaces with dense, sweet, lingering aromatic clouds of peace.',
      category: 'sanctuary_incense',
      olfactoryFamily: 'Oriental Woody',
      notes: {
        top: ['Crisp Frankincense Smoke', 'Zesty Mandarin Peel'],
        heart: ['Oud Chips Infusion', 'Clove Bud Oil', 'Taif Rose Water'],
        base: ['Mysore Sandalwood Powder', 'Dark Amber Resin', 'Labdanum'],
      },
      longevityHours: 12,
      sillage: 'Royal Majestic',
      origin: 'Assam Agarwood & Salalah Frankincense',
      applicationRitual: 'Place a small chip on glowing mabkhara coal; allow sacred smoke to envelope fine garments and sacred spaces.',
      imageUrl: '/assets/products/bakhoor-rawdah.webp',
      isSignature: true,
      featuredOrder: 6,
      isActive: true,
    },
    variants: [
      {
        id: 'var_bkh_50gr',
        productId: 'prod_bakhoor_rawdah',
        sku: 'CROWN-BKH-50GR',
        title: '50g Artisanal Crystal Glass Jar',
        format: 'bakhoor_chips',
        capacityMl: 50,
        priceInPaise: 399900, // ₹3,999
        compareAtPriceInPaise: 480000, // ₹4,800
        stockQuantity: 35,
        weightGrams: 160,
        isAvailable: true,
      },
      {
        id: 'var_bkh_100g',
        productId: 'prod_bakhoor_rawdah',
        sku: 'CROWN-BKH-100G',
        title: '100g Royal Coffret Presentation',
        format: 'bakhoor_chips',
        capacityMl: 100,
        priceInPaise: 699900, // ₹6,999
        compareAtPriceInPaise: 820000, // ₹8,200
        stockQuantity: 20,
        weightGrams: 300,
        isAvailable: true,
      },
    ],
  },
];
