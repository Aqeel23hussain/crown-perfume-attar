'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Film, ExternalLink, MessageCircle, Sparkles, Crown } from 'lucide-react';
import { ThreeDTiltCard } from './three-d-tilt-card';

export type VideoCategory = 'all' | 'perfumes' | 'attars' | 'combos' | 'reviews';

export interface ProductReel {
  id: string;
  reelCode: string;
  category: Exclude<VideoCategory, 'all'>;
  categoryLabel: string;
  title: string;
  caption: string;
  productHighlight: string;
  posterImage: string;
  reelUrl: string;
  waText: string;
}

export const PRODUCT_REELS: ProductReel[] = [
  {
    id: 'reel-imperial-50ml',
    reelCode: 'DghVXgMOjoO',
    category: 'perfumes',
    categoryLabel: '50ml Perfumes',
    title: 'Crown Imperial Eau de Parfum (50ml)',
    caption: 'Royal presence, effortless confidence. Crafted for moments that stay memorable.',
    productHighlight: 'Crown Imperial 786 (50ml)',
    posterImage: '/products/crown-imperial-786.jpg',
    reelUrl: 'https://www.instagram.com/saiyedfaizan23/reel/DghVXgMOjoO/',
    waText: 'Hello Crown Perfume & Attar, I saw your Crown Imperial 50ml Reel and would like to enquire.',
  },
  {
    id: 'reel-aventus-50ml',
    reelCode: 'DgR5G3HOOla',
    category: 'perfumes',
    categoryLabel: '50ml Perfumes',
    title: 'Crown Aventus (50ml EDP)',
    caption: 'Bold character, strong presence, and long-lasting performance for daily wear, office, or special evenings.',
    productHighlight: 'Aventis Imperial (50ml)',
    posterImage: '/products/aventis-imperial.jpg',
    reelUrl: 'https://www.instagram.com/saiyedfaizan23/reel/DgR5G3HOOla/',
    waText: 'Hello Crown Perfume & Attar, I saw your Crown Aventus 50ml Reel and would like to enquire.',
  },
  {
    id: 'reel-8-collection',
    reelCode: 'DgXCKvmu77Z',
    category: 'perfumes',
    categoryLabel: '50ml Perfumes',
    title: '8 Iconic Perfumes Ultimate Collection',
    caption: 'Khushbu jo aapki pehchan bane — explore our eight iconic signature perfumes.',
    productHighlight: '50ml Signature Lineup',
    posterImage: '/products/crown-imperial-786.jpg',
    reelUrl: 'https://www.instagram.com/saiyedfaizan23/reel/DgXCKvmu77Z/',
    waText: 'Hello Crown Perfume & Attar, I would like to enquire about your 8 Iconic Perfumes collection.',
  },
  {
    id: 'reel-ajmer-attar',
    reelCode: 'DgewfUlOypF',
    category: 'attars',
    categoryLabel: '10ml Attars',
    title: 'Ajmer Sharif Inspired Ruhani Attar',
    caption: 'Pure spiritual attar inspired by Khwaja Garib Nawaz (R.A) — tranquil, devotional aroma.',
    productHighlight: 'Chishtya Bland / Spiritual Attars',
    posterImage: '/products/chishtya-bland.jpg',
    reelUrl: 'https://www.instagram.com/saiyedfaizan23/reel/DgewfUlOypF/',
    waText: 'Hello Crown Perfume & Attar, I saw your Ajmer Sharif / Chishtya Attar Reel and would like to enquire.',
  },
  {
    id: 'reel-combo-999',
    reelCode: 'DgcLsTMu0KS',
    category: 'combos',
    categoryLabel: 'Combo Offers',
    title: 'Crown Imperial + Choice Perfume Combo (₹999)',
    caption: 'Take home Crown Imperial along with any favorite perfume in our special ₹999 combo offer.',
    productHighlight: '2-Perfume Royal Combo',
    posterImage: '/brand/arabic-combo-786.jpg',
    reelUrl: 'https://www.instagram.com/saiyedfaizan23/reel/DgcLsTMu0KS/',
    waText: 'Hello Crown Perfume & Attar, I saw your ₹999 Perfume Combo Reel and would like to enquire.',
  },
  {
    id: 'reel-sarkhej-approval',
    reelCode: 'DgZm99zu5aw',
    category: 'reviews',
    categoryLabel: 'Reviews & Approvals',
    title: 'Sarkhej Royal Approval — Crown Imperial',
    caption: 'Malik Nizamuddin Bapu tries Crown Imperial in Sarkhej and praises its long-lasting richness.',
    productHighlight: 'Crown Imperial 786',
    posterImage: '/products/crown-imperial-786.jpg',
    reelUrl: 'https://www.instagram.com/saiyedfaizan23/reel/DgZm99zu5aw/',
    waText: 'Hello Crown Perfume & Attar, I would like to enquire about Crown Imperial after seeing the Sarkhej Reel.',
  },
  {
    id: 'reel-botswana-1',
    reelCode: 'DgUdTysuUFk',
    category: 'reviews',
    categoryLabel: 'Reviews & Approvals',
    title: 'Global Love from Botswana, Africa',
    caption: 'International customer appreciation from Botswana praising Crown long-lasting fragrances & authentic attars.',
    productHighlight: 'Global Export / Pan-India',
    posterImage: '/products/ameer-al-oud.jpg',
    reelUrl: 'https://www.instagram.com/saiyedfaizan23/reel/DgUdTysuUFk/',
    waText: 'Hello Crown Perfume & Attar, I saw your Botswana customer review Reel and would like to enquire.',
  },
  {
    id: 'reel-botswana-2',
    reelCode: 'DgPTvOJODaH',
    category: 'reviews',
    categoryLabel: 'Reviews & Approvals',
    title: 'India to Botswana Customer Review',
    caption: 'Genuine customer review highlighting rich fragrance and enduring projection.',
    productHighlight: 'Signature Perfumes & Attars',
    posterImage: '/products/keswa.jpg',
    reelUrl: 'https://www.instagram.com/saiyedfaizan23/reel/DgPTvOJODaH/',
    waText: 'Hello Crown Perfume & Attar, I would like to enquire about your signature fragrances.',
  },
];

const CATEGORIES: Array<{ id: VideoCategory; label: string }> = [
  { id: 'all', label: 'All Product Videos' },
  { id: 'perfumes', label: '50ml Perfumes' },
  { id: 'attars', label: '10ml Attars' },
  { id: 'combos', label: 'Combo Offers' },
  { id: 'reviews', label: 'Reviews & Approvals' },
];

export function CategorizedVideoShowcase() {
  const [activeCategory, setActiveCategory] = useState<VideoCategory>('all');
  const [activeReelId, setActiveReelId] = useState<string>(PRODUCT_REELS[0]!.id);
  const [embedLoaded, setEmbedLoaded] = useState<boolean>(false);

  const filteredReels =
    activeCategory === 'all'
      ? PRODUCT_REELS
      : PRODUCT_REELS.filter((r) => r.category === activeCategory);

  const activeReel =
    filteredReels.find((r) => r.id === activeReelId) ?? filteredReels[0] ?? PRODUCT_REELS[0]!;

  const handleCategoryChange = (cat: VideoCategory) => {
    setActiveCategory(cat);
    const firstInCat = cat === 'all' ? PRODUCT_REELS[0] : PRODUCT_REELS.find((r) => r.category === cat);
    if (firstInCat) setActiveReelId(firstInCat.id);
  };

  return (
    <section
      id="videos"
      aria-label="Categorized Product Video Gallery"
      className="relative overflow-hidden border-b border-[#C5A059]/25 bg-gradient-to-b from-[#03120d] via-[#06231A] to-[#041812] py-20 sm:py-28"
    >
      <div className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.14)_0%,transparent_70%)] blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.25em] text-[#D4AF37]">
            <Film className="h-3.5 w-3.5" />
            <span>@saiyedfaizan23 • Official Product Reels</span>
          </span>
          <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-bold text-gold-foil">
            Royal Video &amp; Reel Lounge
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-white/70 max-w-2xl mx-auto">
            Watch our official Instagram product showcases, attar stories, combo offers, and real customer reviews organized by category.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10" role="tablist" aria-label="Video categories">
          {CATEGORIES.map((cat) => {
            const count =
              cat.id === 'all'
                ? PRODUCT_REELS.length
                : PRODUCT_REELS.filter((r) => r.category === cat.id).length;
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleCategoryChange(cat.id)}
                className={`rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all ${
                  isSelected
                    ? 'border-[#D4AF37] bg-gradient-to-r from-[#D4AF37] to-[#F5DE96] text-[#041812] shadow-[0_0_20px_rgba(212,175,55,0.35)]'
                    : 'border-[#C5A059]/35 bg-black/40 text-white/80 hover:border-[#D4AF37] hover:text-[#D4AF37]'
                }`}
              >
                {cat.label} <span className="opacity-75">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Main Stage + Categorized Playlist */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Active Inline Video Player */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border-2 border-[#D4AF37]/50 bg-black/75 p-4 sm:p-5 shadow-[0_0_50px_rgba(0,0,0,0.85)] backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-[#D4AF37]/20 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <Crown className="h-4 w-4 text-[#D4AF37]" />
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#D4AF37]">
                    Now Playing • {activeReel.categoryLabel}
                  </span>
                </div>
                <a
                  href={activeReel.reelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#F5DE96] hover:underline"
                >
                  <span>Instagram</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              {/* 9:16 Vertical Official Instagram Reel Embed (Click-to-Load for 0 initial third-party JS) */}
              <div className="relative mx-auto w-full max-w-[360px] aspect-[9/14] overflow-hidden rounded-2xl border border-[#D4AF37]/40 bg-[#020c08]">
                {embedLoaded ? (
                  <iframe
                    key={activeReel.reelCode}
                    src={`https://www.instagram.com/reel/${activeReel.reelCode}/embed`}
                    title={activeReel.title}
                    className="h-full w-full border-0"
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                    allowFullScreen
                    loading="lazy"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setEmbedLoaded(true)}
                    className="group relative h-full w-full text-left"
                    aria-label={`Load and play ${activeReel.title}`}
                  >
                    <img
                      src={activeReel.posterImage}
                      alt={activeReel.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/45 gap-3">
                      <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#D4AF37] bg-black/75 text-[#D4AF37] shadow-[0_0_30px_rgba(212,175,55,0.45)] group-hover:scale-110 transition-transform">
                        <Play className="h-7 w-7 fill-current ml-1" />
                      </span>
                      <span className="rounded-full border border-[#D4AF37]/50 bg-black/70 px-4 py-1 text-[11px] font-bold uppercase tracking-wider text-[#F5DE96]">
                        Tap to Load Reel
                      </span>
                    </div>
                  </button>
                )}
              </div>

              <div className="mt-4 space-y-2.5">
                <h3 className="font-serif text-xl font-bold text-white leading-snug">
                  {activeReel.title}
                </h3>
                <p className="text-xs text-white/75 leading-relaxed">{activeReel.caption}</p>
                <div className="pt-2 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-3 py-1 text-[10px] font-semibold text-[#F5DE96]">
                    <Sparkles className="h-3 w-3 text-[#D4AF37]" />
                    <span>{activeReel.productHighlight}</span>
                  </span>

                  <a
                    href={`https://wa.me/919825140115?text=${encodeURIComponent(activeReel.waText)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#25D366] bg-[#25D366] px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-white hover:bg-[#22c55e] transition-all"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>Enquire</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Categorized Video Playlist Grid */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="popLayout">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {filteredReels.map((reel) => {
                  const isPlaying = reel.id === activeReel.id;
                  return (
                    <ThreeDTiltCard
                      key={reel.id}
                      maxTilt={6}
                      scale={1.02}
                      className={`rounded-2xl border transition-all ${
                        isPlaying
                          ? 'border-2 border-[#D4AF37] bg-gradient-to-br from-[#0e392a] to-[#04160f] shadow-[0_0_25px_rgba(212,175,55,0.3)]'
                          : 'border-[#C5A059]/30 bg-black/50 hover:border-[#D4AF37]/70'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setActiveReelId(reel.id);
                          setEmbedLoaded(true);
                        }}
                        className="flex w-full items-start gap-3.5 p-3.5 text-left"
                      >
                        {/* Thumbnail with Play Overlay */}
                        <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl border border-[#D4AF37]/40 bg-black">
                          <img
                            src={reel.posterImage}
                            alt={reel.title}
                            className="h-full w-full object-cover"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 flex items-center justify-center bg-black/45">
                            <span
                              className={`flex h-8 w-8 items-center justify-center rounded-full border ${
                                isPlaying
                                  ? 'border-[#D4AF37] bg-[#D4AF37] text-black'
                                  : 'border-white/70 bg-black/70 text-white'
                              }`}
                            >
                              <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
                            </span>
                          </div>
                        </div>

                        {/* Metadata */}
                        <div className="flex-1 min-w-0">
                          <span className="inline-block rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#D4AF37]">
                            {reel.categoryLabel}
                          </span>
                          <h4 className="mt-1.5 font-serif text-sm font-bold text-white line-clamp-2 leading-snug">
                            {reel.title}
                          </h4>
                          <p className="mt-1 text-[11px] text-white/65 line-clamp-2">
                            {reel.caption}
                          </p>
                          <span className="mt-2 inline-block text-[10px] font-bold uppercase tracking-wider text-[#D4AF37]">
                            {isPlaying ? '● Playing Now' : '▶ Play Reel'}
                          </span>
                        </div>
                      </button>
                    </ThreeDTiltCard>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
