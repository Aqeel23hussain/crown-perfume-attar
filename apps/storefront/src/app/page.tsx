'use client';

import React from 'react';
import Link from 'next/link';
import {
  LuxuryBadge,
  LuxuryCard,
  GlassPanel,
} from '@crown/design-system';
import {
  MagneticButton,
  LiquidGlassCard,
  AnimatedCounter,
  TextReveal,
} from '@crown/motion-system';
import { Sparkles, Compass, ShieldCheck, ShoppingBag, ArrowRight, MessageCircle } from 'lucide-react';

export default function HomePage() {
  const featuredFragrances = [
    {
      id: 'dehn-al-oudh-al-maliki',
      name: 'Dehn Al Oudh Al-Maliki',
      arabic: 'دهن العود الملكي',
      category: 'Pure Aged Oud',
      description: 'Rare wild Assam agarwood distilled in copper pots and matured over twelve years. Deep, balsamic, and majestic.',
      notes: { top: 'Cambodian Wood', heart: 'Smoky Leather & Tobacco', base: 'Aged Ambergris & Sweet Myrrh' },
      paisePrice: 649900, // ₹6,499.00
      size: '6ml Pure Attar',
      badge: 'Royal Flagship',
    },
    {
      id: 'musk-tahara-al-safwa',
      name: 'Musk Tahara Al-Safwa',
      arabic: 'مسك الطهارة الصفوة',
      category: 'White Royal Musk',
      description: 'Pristine, creamy white musk blended with white lotus and powdered iris. The traditional scent of purity.',
      notes: { top: 'White Lotus Petals', heart: 'Creamy Iris & Violet', base: 'Velvety Musk & Light Amber' },
      paisePrice: 189900, // ₹1,899.00
      size: '12ml Tola Vial',
      badge: 'Best Seller',
    },
    {
      id: 'ward-taifi-royal',
      name: 'Ward Taifi Royal',
      arabic: 'ورد طائفي ملكي',
      category: 'Taif Mountain Rose',
      description: 'First early-dawn harvest of Taif mountain roses. Luminous, honeyed floral accords with a touch of royal saffron.',
      notes: { top: 'Mountain Taif Rose', heart: 'Persian Saffron', base: 'Sandalwood & Frankincense' },
      paisePrice: 429900, // ₹4,299.00
      size: '6ml Pure Attar',
      badge: 'Limited Harvest',
    },
  ];

  return (
    <div className="relative min-h-screen bg-[#FBF9F4] text-[#1A120B] overflow-hidden">
      {/* Hero Section with Ambient Particles & Madina Sharif Architectural Motif */}
      <section className="relative pt-24 pb-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#06231A] via-[#0B3026] to-[#06231A] text-[#FBF9F4] mashrabiya-pattern">
        {/* Subtle Ambient Golden Glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C5A059]/15 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2">
            <LuxuryBadge variant="gold" size="md" arabicLabel="المدينة المنورة">
              Madina Sharif Heritage Perfumery
            </LuxuryBadge>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-[#FDFBF7] leading-[1.08]">
            <TextReveal text="The Pure Royal Essence of Arabian Luxury" />
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-[#FBF9F4]/80 font-light leading-relaxed">
            Distilled from century-old botanical traditions. Hand-poured into crystal vials, completely free from synthetic carrier alcohol.
          </p>

          <div className="pt-6 flex flex-wrap items-center justify-center gap-4">
            <Link href="/design-system">
              <MagneticButton variant="secondary" glow strength={0.3}>
                <Sparkles className="w-4 h-4 text-[#06231A]" />
                <span>Explore Design System</span>
              </MagneticButton>
            </Link>

            <Link href="#fragrances">
              <MagneticButton variant="goldOutline" strength={0.25}>
                <span>View Fragrance Showcase</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </MagneticButton>
            </Link>
          </div>
        </div>

        {/* 3D Boutique Entrance Portal Banner */}
        <div className="max-w-4xl mx-auto mt-20 relative z-10">
          <LiquidGlassCard className="p-8 text-center border-[#C5A059]/40 bg-[#06231A]/90 text-[#FBF9F4]" archTop>
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#C5A059] mb-3">
              <Compass className="w-4 h-4" />
              <span>Interactive Virtual Experience</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#FDFBF7] mb-3">
              Step Inside the 3D Madina Fragrance Boutique
            </h2>
            <p className="text-sm text-[#FBF9F4]/70 max-w-xl mx-auto mb-6">
              Wander through marble archways, examine physical flacon reflections in WebGL, and inspect olfactory pyramids in spatial 3D.
            </p>
            <div className="inline-flex items-center gap-3">
              <span className="text-xs uppercase tracking-wider text-[#C5A059] font-medium">
                Zone 1: Grand Entrance · Zone 2: Gallery · Zone 3: Attar Counter · Zone 4: Royal Collection
              </span>
            </div>
          </LiquidGlassCard>
        </div>
      </section>

      {/* Fragrance Collection Grid */}
      <section id="fragrances" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center space-y-3 mb-16">
          <LuxuryBadge variant="emerald" size="sm">
            Handcrafted Reserve
          </LuxuryBadge>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#1A120B] font-semibold">
            Signature Royal Fragrances
          </h2>
          <p className="text-sm text-[#645444] max-w-xl mx-auto">
            Each formulation is aged in teakwood vats, retaining over 24 hours of projection and unbroken sillage.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredFragrances.map((fragrance) => (
            <LiquidGlassCard
              key={fragrance.id}
              className="p-6 flex flex-col justify-between h-full bg-[#FDFBF7] text-[#1A120B]"
              archTop
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <LuxuryBadge variant="gold" size="sm">
                    {fragrance.badge}
                  </LuxuryBadge>
                  <span className="text-xs font-serif text-[#C5A059] text-base">
                    {fragrance.arabic}
                  </span>
                </div>

                {/* Decorative Perfume Flacon Silhouette */}
                <div className="w-full h-48 rounded-xl bg-gradient-to-b from-[#06231A]/5 to-[#06231A]/10 flex items-center justify-center mb-6 relative overflow-hidden border border-[#C5A059]/20">
                  <div className="w-16 h-28 rounded-t-lg rounded-b-md border-2 border-[#C5A059] bg-[#C5A059]/10 relative flex flex-col items-center justify-center">
                    <div className="w-8 h-4 bg-[#C5A059] rounded-t-sm -mt-6 border-b border-[#06231A]/30" />
                    <Sparkles className="w-5 h-5 text-[#C5A059] opacity-70 animate-pulse" />
                  </div>
                  <div className="absolute bottom-2 text-[10px] uppercase tracking-widest text-[#645444]">
                    {fragrance.size}
                  </div>
                </div>

                <div className="text-xs uppercase tracking-widest text-[#C5A059] font-medium mb-1">
                  {fragrance.category}
                </div>
                <h3 className="font-serif text-2xl font-semibold text-[#1A120B] mb-2">
                  {fragrance.name}
                </h3>
                <p className="text-xs text-[#645444] leading-relaxed mb-6">
                  {fragrance.description}
                </p>

                {/* Olfactory Accord Pyramid */}
                <div className="p-3 rounded-lg bg-[#F5F0E6] border border-[#EDE4D3] space-y-1.5 mb-6 text-xs">
                  <div className="flex justify-between">
                    <span className="font-semibold text-[#1A120B]">Top Note:</span>
                    <span className="text-[#645444]">{fragrance.notes.top}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold text-[#1A120B]">Heart Note:</span>
                    <span className="text-[#645444]">{fragrance.notes.heart}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold text-[#1A120B]">Base Note:</span>
                    <span className="text-[#645444]">{fragrance.notes.base}</span>
                  </div>
                </div>
              </div>

              {/* Price & Action */}
              <div className="pt-4 border-t border-[#C5A059]/20 flex items-center justify-between">
                <div>
                  <span className="block text-[10px] uppercase tracking-wider text-[#645444]">
                    Price (Paise Calc)
                  </span>
                  <span className="font-serif text-2xl font-bold text-[#06231A]">
                    <AnimatedCounter value={fragrance.paisePrice} isCurrency />
                  </span>
                </div>

                <MagneticButton variant="primary" strength={0.2} className="px-4 py-2 text-xs">
                  <ShoppingBag className="w-3.5 h-3.5 mr-1" />
                  <span>Select Bottle</span>
                </MagneticButton>
              </div>
            </LiquidGlassCard>
          ))}
        </div>
      </section>

      {/* Brand Heritage & Madina Sharif Story */}
      <section id="story" className="py-24 bg-[#06231A] text-[#FBF9F4] relative mashrabiya-pattern">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <LuxuryBadge variant="gold" size="sm">
            Uncompromising Purity
          </LuxuryBadge>
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#FDFBF7]">
            The Art of Traditional Hydro-Distillation
          </h2>
          <p className="text-sm sm:text-base text-[#FBF9F4]/80 max-w-2xl mx-auto leading-relaxed">
            In Madina Sharif, perfume is not merely a cosmetic scent; it is an honorable tradition of hospitality and spiritual reflection. Crown continues this legacy by sourcing only wild-harvested resins, aged floral absolutes, and authentic Mysore sandalwood.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-12 text-left">
            <GlassPanel className="p-6 bg-[#0B3026]/80 text-[#FBF9F4]">
              <ShieldCheck className="w-6 h-6 text-[#C5A059] mb-3" />
              <h3 className="font-serif text-lg font-semibold text-[#FDFBF7] mb-2">Zero Alcohol</h3>
              <p className="text-xs text-[#FBF9F4]/70 leading-relaxed">
                100% pure concentrated oil attars. Free from isopropyls, dipropylene glycol, or aerosol propellants.
              </p>
            </GlassPanel>

            <GlassPanel className="p-6 bg-[#0B3026]/80 text-[#FBF9F4]">
              <Sparkles className="w-6 h-6 text-[#C5A059] mb-3" />
              <h3 className="font-serif text-lg font-semibold text-[#FDFBF7] mb-2">24h+ Longevity</h3>
              <p className="text-xs text-[#FBF9F4]/70 leading-relaxed">
                Heavy molecular resins bond seamlessly to pulse points, offering unyielding projection throughout the day and evening.
              </p>
            </GlassPanel>

            <GlassPanel className="p-6 bg-[#0B3026]/80 text-[#FBF9F4]">
              <MessageCircle className="w-6 h-6 text-[#C5A059] mb-3" />
              <h3 className="font-serif text-lg font-semibold text-[#FDFBF7] mb-2">WhatsApp Concierge</h3>
              <p className="text-xs text-[#FBF9F4]/70 leading-relaxed">
                Connect directly with our master fragrance specialist on WhatsApp for custom olfactory consultations.
              </p>
            </GlassPanel>
          </div>
        </div>
      </section>
    </div>
  );
}
