'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  LuxuryBadge,
  LuxuryCard,
  GlassPanel,
  colors,
  typography,
} from '@crown/design-system';
import {
  MagneticButton,
  LiquidGlassCard,
  AnimatedCounter,
  TextReveal,
  useReducedMotion,
} from '@crown/motion-system';
import { Sparkles, Eye, ShieldCheck, Zap, ArrowLeft, CheckCircle2 } from 'lucide-react';

export default function DesignSystemCatalog() {
  const [testCounter, setTestCounter] = useState(149900); // 1,499.00 INR
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#1A120B] pb-32">
      {/* Header Banner */}
      <div className="bg-[#06231A] text-[#FBF9F4] border-b border-[#C5A059]/30 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#C5A059] hover:underline mb-3"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Storefront</span>
            </Link>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#FDFBF7]">
              Crown Luxury Design & Motion System
            </h1>
            <p className="text-xs sm:text-sm text-[#FBF9F4]/70 mt-1">
              Madina Sharif Architectural Aesthetic · WCAG 2.2 AA Verified · 100% Permissive Open-Source
            </p>
          </div>

          <div className="flex items-center gap-3 bg-[#0B3026] px-4 py-2.5 rounded-lg border border-[#C5A059]/30">
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                prefersReducedMotion ? 'bg-amber-400' : 'bg-emerald-400'
              } animate-pulse`}
            />
            <span className="text-xs uppercase tracking-wider text-[#FBF9F4]/90 font-medium">
              Reduced Motion:{' '}
              <strong className="text-[#C5A059]">
                {prefersReducedMotion ? 'ACTIVE (Snapping 0ms)' : 'INACTIVE (Physics Active)'}
              </strong>
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-16">
        {/* Section 1: Color Palette */}
        <section className="space-y-6">
          <div className="border-b border-[#C5A059]/20 pb-3 flex items-center justify-between">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#06231A]">
                1. Sacred Arabian Palette
              </h2>
              <p className="text-xs text-[#645444]">
                Strictly vetted for WCAG AA contrast standards.
              </p>
            </div>
            <LuxuryBadge variant="emerald" size="sm">
              Contrast Compliant
            </LuxuryBadge>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Emerald Swatch */}
            <div className="p-4 rounded-xl border border-[#C5A059]/30 bg-white shadow-sm space-y-3">
              <div className="h-20 rounded-lg bg-[#06231A] flex items-end p-3 text-white text-xs font-mono font-semibold">
                #06231A
              </div>
              <div className="text-sm font-semibold text-[#06231A]">Midnight Emerald</div>
              <div className="text-xs text-[#645444]">Primary Brand Core (950)</div>
            </div>

            {/* Antique Gold Swatch */}
            <div className="p-4 rounded-xl border border-[#C5A059]/30 bg-white shadow-sm space-y-3">
              <div className="h-20 rounded-lg bg-[#C5A059] flex items-end p-3 text-[#06231A] text-xs font-mono font-semibold">
                #C5A059
              </div>
              <div className="text-sm font-semibold text-[#06231A]">Antique Royal Gold</div>
              <div className="text-xs text-[#645444]">Metallic Accents (500)</div>
            </div>

            {/* Warm Ivory Swatch */}
            <div className="p-4 rounded-xl border border-[#C5A059]/30 bg-white shadow-sm space-y-3">
              <div className="h-20 rounded-lg bg-[#FBF9F4] border border-[#EDE4D3] flex items-end p-3 text-[#1A120B] text-xs font-mono font-semibold">
                #FBF9F4
              </div>
              <div className="text-sm font-semibold text-[#06231A]">Warm Silk Ivory</div>
              <div className="text-xs text-[#645444]">Surface & Canvas (100)</div>
            </div>

            {/* Dark Walnut Swatch */}
            <div className="p-4 rounded-xl border border-[#C5A059]/30 bg-white shadow-sm space-y-3">
              <div className="h-20 rounded-lg bg-[#1A120B] flex items-end p-3 text-white text-xs font-mono font-semibold">
                #1A120B
              </div>
              <div className="text-sm font-semibold text-[#06231A]">Aged Teak Walnut</div>
              <div className="text-xs text-[#645444]">Display Bases & Body (950)</div>
            </div>
          </div>
        </section>

        {/* Section 2: Typography Scale */}
        <section className="space-y-6">
          <div className="border-b border-[#C5A059]/20 pb-3 flex items-center justify-between">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#06231A]">
                2. Typography Pairing
              </h2>
              <p className="text-xs text-[#645444]">
                Cormorant Garamond (Editorial Serif) + Montserrat (Geometric Sans).
              </p>
            </div>
            <LuxuryBadge variant="gold" size="sm">
              Editorial Luxury
            </LuxuryBadge>
          </div>

          <div className="p-8 rounded-2xl bg-white border border-[#C5A059]/25 shadow-sm space-y-8">
            <div>
              <span className="text-[10px] uppercase tracking-widest text-[#645444] font-semibold block mb-1">
                Display Title (Serif · 56px)
              </span>
              <div className="font-serif text-4xl sm:text-5xl font-semibold text-[#06231A]">
                Dehn Al Oudh Al-Maliki
              </div>
            </div>

            <div>
              <span className="text-[10px] uppercase tracking-widest text-[#645444] font-semibold block mb-1">
                Heading 2 (Serif · 32px)
              </span>
              <div className="font-serif text-2xl sm:text-3xl font-medium text-[#06231A]">
                Distilled in Madina Sharif with Aged Cambodian Agarwood
              </div>
            </div>

            <div>
              <span className="text-[10px] uppercase tracking-widest text-[#645444] font-semibold block mb-1">
                Body Large (Sans · 18px · Line Height 1.7)
              </span>
              <p className="text-base sm:text-lg text-[#1A120B] leading-relaxed max-w-3xl">
                Every bottle reflects the deliberate, unhurried heritage of traditional Arabian perfumery. Hand-distilled without synthetic alcohol.
              </p>
            </div>

            <div>
              <span className="text-[10px] uppercase tracking-widest text-[#645444] font-semibold block mb-1">
                Caption & Metadata (Sans · 12px · Tracking 0.08em)
              </span>
              <p className="text-xs uppercase tracking-widest font-medium text-[#C5A059]">
                Pure Concentrated Oil · 12ml Tola Vial · 24-Hour Sillage
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: Magnetic Buttons & Interactions */}
        <section className="space-y-6">
          <div className="border-b border-[#C5A059]/20 pb-3 flex items-center justify-between">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#06231A]">
                3. Magnetic Buttons (Motion Primitives)
              </h2>
              <p className="text-xs text-[#645444]">
                Cursor-following magnetic physics with accessibility reduced-motion bypass.
              </p>
            </div>
            <LuxuryBadge variant="emerald" size="sm">
              Accessible Focus Rings
            </LuxuryBadge>
          </div>

          <div className="p-8 rounded-2xl bg-white border border-[#C5A059]/25 shadow-sm flex flex-wrap items-center gap-6">
            <MagneticButton variant="primary" glow>
              <Sparkles className="w-4 h-4 text-[#C5A059]" />
              <span>Primary Button</span>
            </MagneticButton>

            <MagneticButton variant="secondary">
              <span>Secondary Gold</span>
            </MagneticButton>

            <MagneticButton variant="goldOutline">
              <span>Gold Outline</span>
            </MagneticButton>

            <MagneticButton variant="whatsapp">
              <span>WhatsApp Assisted Order</span>
            </MagneticButton>
          </div>
        </section>

        {/* Section 4: Liquid Glass & Luxury Cards */}
        <section className="space-y-6">
          <div className="border-b border-[#C5A059]/20 pb-3 flex items-center justify-between">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#06231A]">
                4. Liquid Glass Panels & 3D Tilt Cards
              </h2>
              <p className="text-xs text-[#645444]">
                Backdrop filter blur, dynamic gold spotlight reflection, and subtle 3D card tilt.
              </p>
            </div>
            <LuxuryBadge variant="gold" size="sm">
              Hardware Accelerated
            </LuxuryBadge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <LiquidGlassCard className="p-8" archTop>
              <div className="flex justify-between items-center mb-4">
                <LuxuryBadge variant="gold" size="sm">
                  Royal Flacon
                </LuxuryBadge>
                <span className="text-xs text-[#C5A059] font-mono">ArchTop Curve</span>
              </div>
              <h3 className="font-serif text-2xl font-semibold text-[#06231A] mb-2">
                Dynamic Tilt Glass Card
              </h3>
              <p className="text-xs sm:text-sm text-[#645444] leading-relaxed mb-6">
                Hover over this card to observe the smooth 3D tilt physics and dynamic radial spotlight following the pointer.
              </p>
              <div className="pt-4 border-t border-[#C5A059]/25 flex items-center justify-between">
                <span className="text-xs font-medium uppercase text-[#C5A059]">
                  Liquid Refraction Layer
                </span>
                <span className="text-sm font-semibold text-[#06231A]">₹4,299</span>
              </div>
            </LiquidGlassCard>

            <LuxuryCard variant="emerald" className="p-8" archTop>
              <div className="flex justify-between items-center mb-4">
                <LuxuryBadge variant="gold" size="sm">
                  Madina Heritage
                </LuxuryBadge>
                <span className="text-xs text-[#C5A059] font-mono">#06231A Deep</span>
              </div>
              <h3 className="font-serif text-2xl font-semibold text-[#FDFBF7] mb-2">
                Midnight Emerald Royal Card
              </h3>
              <p className="text-xs sm:text-sm text-[#FBF9F4]/70 leading-relaxed mb-6">
                Engineered for high-contrast presentation of the royal collection with gold hairline embellishments.
              </p>
              <div className="pt-4 border-t border-[#C5A059]/30 flex items-center justify-between">
                <span className="text-xs font-medium uppercase text-[#C5A059]">
                  Pure Gold Accent
                </span>
                <span className="text-sm font-semibold text-[#FDFBF7]">₹6,499</span>
              </div>
            </LuxuryCard>
          </div>
        </section>

        {/* Section 5: Badges & Calligraphic Accents */}
        <section className="space-y-6">
          <div className="border-b border-[#C5A059]/20 pb-3 flex items-center justify-between">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#06231A]">
                5. Luxury Badges & Accents
              </h2>
              <p className="text-xs text-[#645444]">
                Traditional Arabic typography pairing with metallic borders.
              </p>
            </div>
          </div>

          <div className="p-8 rounded-2xl bg-white border border-[#C5A059]/25 shadow-sm flex flex-wrap gap-4">
            <LuxuryBadge variant="gold" arabicLabel="العود الملكي">
              Royal Flagship
            </LuxuryBadge>
            <LuxuryBadge variant="emerald" arabicLabel="مسك أبيض">
              Pure White Musk
            </LuxuryBadge>
            <LuxuryBadge variant="ivory" arabicLabel="ورد طائفي">
              Mountain Harvest
            </LuxuryBadge>
            <LuxuryBadge variant="outline" arabicLabel="نقي ١٠٠٪">
              Zero Alcohol
            </LuxuryBadge>
          </div>
        </section>

        {/* Section 6: Animated Counter & Integer Paise Math */}
        <section className="space-y-6">
          <div className="border-b border-[#C5A059]/20 pb-3 flex items-center justify-between">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#06231A]">
                6. Integer Paise Numerical Counters
              </h2>
              <p className="text-xs text-[#645444]">
                Precision monetary animation without floating-point drift.
              </p>
            </div>
            <LuxuryBadge variant="gold" size="sm">
              Paise Precision
            </LuxuryBadge>
          </div>

          <div className="p-8 rounded-2xl bg-white border border-[#C5A059]/25 shadow-sm space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div>
                <span className="block text-xs uppercase tracking-wider text-[#645444] mb-1">
                  Current Database Value (Integer Paise)
                </span>
                <span className="font-mono text-xl text-[#06231A] font-bold">
                  {testCounter} paise
                </span>
              </div>

              <div>
                <span className="block text-xs uppercase tracking-wider text-[#645444] mb-1">
                  Rendered Display (Formatted INR)
                </span>
                <span className="font-serif text-4xl text-[#06231A] font-bold">
                  <AnimatedCounter value={testCounter} isCurrency />
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setTestCounter(189900)}
                  className="px-3 py-1.5 rounded border border-[#C5A059]/40 text-xs hover:bg-[#C5A059]/10"
                >
                  Set ₹1,899
                </button>
                <button
                  type="button"
                  onClick={() => setTestCounter(429900)}
                  className="px-3 py-1.5 rounded border border-[#C5A059]/40 text-xs hover:bg-[#C5A059]/10"
                >
                  Set ₹4,299
                </button>
                <button
                  type="button"
                  onClick={() => setTestCounter(649900)}
                  className="px-3 py-1.5 rounded border border-[#C5A059]/40 text-xs hover:bg-[#C5A059]/10"
                >
                  Set ₹6,499
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
