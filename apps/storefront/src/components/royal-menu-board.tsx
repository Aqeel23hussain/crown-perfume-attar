'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Sparkles, 
  ShoppingBag, 
  MessageCircle, 
  Phone, 
  Instagram, 
  Rotate3d, 
  Check, 
  CheckCircle2, 
  ShieldCheck, 
  Clock, 
  Flame, 
  Eye, 
  Sliders, 
  X,
  Volume2
} from 'lucide-react';
import { SIGNATURE_FRAGRANCES, type SeedProductWithVariants } from '@crown/commerce-domain';
import { useCart } from '../context/cart-context';
import { ThreeDTiltCard } from './three-d-tilt-card';

interface RoyalMenuBoardProps {
  onInspect3D?: (fragrance: SeedProductWithVariants) => void;
  onAudioChime?: (freq?: number) => void;
  onAudioGong?: () => void;
}

export function RoyalMenuBoard({
  onInspect3D,
  onAudioChime,
  onAudioGong,
}: RoyalMenuBoardProps) {
  const { addItem } = useCart();
  const [addedId, setAddedId] = useState<string | null>(null);
  const [showPosterScan, setShowPosterScan] = useState(false);

  // Separate catalogue categories; actual formats come from each variant.
  const perfumes = SIGNATURE_FRAGRANCES.filter((p) => p.product.category === 'perfume_50ml');
  const attars = SIGNATURE_FRAGRANCES.filter((p) => p.product.category === 'attar_10ml');
  const comboOffer = SIGNATURE_FRAGRANCES.find((p) => p.product.category === 'combo_offer');

  // Combo Offer State: 3 selected attars for the ₹786 set
  const [comboSelection, setComboSelection] = useState<string[]>([
    'prod_zohrana',
    'prod_hajre_aswad',
    'prod_ameer_al_oud',
  ]);
  const [activeComboSlot, setActiveComboSlot] = useState<number>(0);

  // Organize perfumes in exact poster layout: Row 1 has 6, Row 2 has 5
  // Row 1: CR 7, Gucci Flora, Ultra Male, Musk Thara, Rave Now, Fresh Water
  const perfumeRow1Ids = [
    'prod_crown_legend_7',
    'prod_flora_royale',
    'prod_ultra_seduction',
    'prod_musk_tharwa',
    'prod_rave_noir',
    'prod_aqua_azzurra',
  ];
  // Row 2: Hawas 9, SRK, CA 5, Millionnaire, Crown Imperial, Hawas 6, Vampire Blood
  const perfumeRow2Ids = [
    'prod_hawas_al_bahr',
    'prod_figuier_botanique',
    'prod_aventis_imperial',
    'prod_crown_sovereign_1m',
    'prod_crown_imperial_786',
    'prod_hawas_6',
    'prod_vampire_blood',
  ];

  const perfumeRow1 = perfumeRow1Ids
    .map((id) => perfumes.find((p) => p.product.id === id))
    .filter((p): p is SeedProductWithVariants => !!p);

  const perfumeRow2 = perfumeRow2Ids
    .map((id) => perfumes.find((p) => p.product.id === id))
    .filter((p): p is SeedProductWithVariants => !!p);

  // Exact Attars in order (11 Pure Oils)
  const attarIdsInOrder = [
    'prod_ameer_al_oud',
    'prod_zohrana',
    'prod_hajre_aswad',
    'prod_white_oud',
    'prod_purple_oud',
    'prod_shaya',
    'prod_gucci_guilty_attar',
    'prod_keswa',
    'prod_chishtya_bland',
    'prod_mukhalat',
    'prod_rawdah',
  ];

  const orderedAttars = attarIdsInOrder
    .map((id) => attars.find((a) => a.product.id === id))
    .filter((a): a is SeedProductWithVariants => !!a);

  const formatPrice = (paise: number) => `₹${Math.round(paise / 100)}`;

  const handleAdd = (fragrance: SeedProductWithVariants) => {
    const v = fragrance.variants[0];
    if (!v) return;
    addItem({
      productId: fragrance.product.id,
      variantId: v.id,
      productSlug: fragrance.product.slug,
      productName: `${fragrance.product.posterName} (${fragrance.product.name})`,
      variantTitle: v.title,
      format: v.format,
      unitPriceInPaise: v.priceInPaise,
      quantity: 1,
    });
    setAddedId(fragrance.product.id);
    if (onAudioGong) onAudioGong();
    setTimeout(() => setAddedId(null), 2000);
  };

  const handleComboAdd = () => {
    if (!comboOffer || !comboOffer.variants[0]) return;
    const v = comboOffer.variants[0];
    const selectedNames = comboSelection
      .map((id) => attars.find((a) => a.product.id === id)?.product.posterName)
      .filter(Boolean)
      .join(' + ');

    addItem({
      productId: comboOffer.product.id,
      variantId: v.id,
      productSlug: comboOffer.product.slug,
      productName: `Combo Offer (3 Attar 10ml: ${selectedNames})`,
      variantTitle: v.title,
      format: v.format,
      unitPriceInPaise: v.priceInPaise,
      quantity: 1,
    });
    setAddedId(comboOffer.product.id);
    if (onAudioGong) onAudioGong();
    setTimeout(() => setAddedId(null), 2200);
  };

  // Calculate regular price of selected 3 attars
  const comboRegularTotalPaise = comboSelection.reduce((acc, id) => {
    const attar = attars.find((a) => a.product.id === id);
    return acc + (attar?.variants[0]?.priceInPaise ?? 0);
  }, 0);
  const comboSavingsPaise = Math.max(0, comboRegularTotalPaise - 78600);

  return (
    <div className="relative mx-auto max-w-7xl">
      {/* View Switcher / Verification Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 px-2">
        <div className="flex items-center gap-2">
          <span className="flex h-3 w-3 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4AF37] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-[#D4AF37]"></span>
          </span>
          <p className="text-xs font-serif uppercase tracking-[0.2em] text-[#D4AF37]">
            Official Menu Board • 100% Faithful Digital Twin
          </p>
        </div>

        <button
          onClick={() => setShowPosterScan(true)}
          className="flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-black/60 px-4 py-1.5 text-xs font-semibold text-[#D4AF37] backdrop-blur-md hover:bg-[#D4AF37] hover:text-black transition-all shadow-[0_0_15px_rgba(212,175,55,0.2)]"
        >
          <Eye className="h-3.5 w-3.5" />
          <span>Compare with Original Menu Scan</span>
        </button>
      </div>

      {/* ======================================================== */}
      {/* THE ROYAL GILDED MASTER MENU BOARD CANVAS */}
      {/* ======================================================== */}
      <div className="relative rounded-3xl border-2 border-[#D4AF37]/80 bg-gradient-to-b from-[#03140e] via-[#020b08] to-[#010604] p-4 sm:p-8 lg:p-10 shadow-[0_0_60px_rgba(212,175,55,0.25)] overflow-hidden">
        {/* Subtle Ambient Volumetric Glow Behind Board */}
        <div className="absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.25)_0%,rgba(0,0,0,0)_70%)] blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 right-0 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(197,160,89,0.12)_0%,rgba(0,0,0,0)_70%)] blur-3xl pointer-events-none" />

        {/* Ornate Gold Filigree Corner Accents */}
        <div className="absolute top-3 left-3 h-10 w-10 border-t-2 border-l-2 border-[#D4AF37] pointer-events-none" />
        <div className="absolute top-3 right-3 h-10 w-10 border-t-2 border-r-2 border-[#D4AF37] pointer-events-none" />
        <div className="absolute bottom-3 left-3 h-10 w-10 border-b-2 border-l-2 border-[#D4AF37] pointer-events-none" />
        <div className="absolute bottom-3 right-3 h-10 w-10 border-b-2 border-r-2 border-[#D4AF37] pointer-events-none" />

        {/* ---------------------------------------------------- */}
        {/* 1. TOP CROWN EMBLEM & BRAND BANNER */}
        {/* ---------------------------------------------------- */}
        <div className="relative text-center pb-8 border-b border-[#C5A059]/30">
          <div className="flex flex-col items-center justify-center">
            {/* Iridescent Circular Emblem & Golden Crown */}
            <div className="relative mb-3 flex items-center justify-center">
              <div className="h-20 w-20 sm:h-24 sm:w-24 rounded-full border-2 border-[#D4AF37] bg-gradient-to-br from-black via-[#041a12] to-black p-2 shadow-[0_0_25px_rgba(212,175,55,0.5)] flex items-center justify-center">
                <span className="font-serif text-3xl sm:text-4xl filter drop-shadow-[0_2px_10px_rgba(212,175,55,0.8)]">
                  👑
                </span>
              </div>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-black tracking-wider text-gold-foil uppercase leading-tight">
              CROWN
            </h2>
            <h3 className="font-serif text-xl sm:text-3xl lg:text-4xl font-bold tracking-widest text-gold-foil uppercase -mt-1 sm:-mt-2">
              PERFUME & ATTAR
            </h3>

            <p className="mt-2 font-serif text-sm sm:text-base tracking-[0.25em] text-[#D4AF37] italic">
              Royal Fragrance • Ahmedabad, Gujarat
            </p>

            <div className="mt-3 inline-flex items-center gap-3">
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#D4AF37]" />
              <p className="font-serif text-xs sm:text-sm tracking-[0.2em] uppercase text-white/90">
                Fragrance For Every Moment
              </p>
              <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#D4AF37]" />
            </div>
          </div>
        </div>

        {/* ---------------------------------------------------- */}
        {/* 2. SECTION 1: PERFUME (50ml) — 13 ITEMS */}
        {/* ---------------------------------------------------- */}
        <div className="my-10">
          {/* Section Arch Header */}
          <div className="relative text-center mb-8">
            <div className="inline-block relative px-8 py-2 border-y-2 border-[#D4AF37] bg-gradient-to-r from-transparent via-[#C5A059]/20 to-transparent">
              <h4 className="font-serif text-2xl sm:text-3xl font-black uppercase tracking-[0.3em] text-[#D4AF37]">
                PERFUME
              </h4>
              <span className="block font-mono text-xs tracking-widest text-white/70 -mt-0.5">
                (50ml • Fancy bottle ₹50 extra per bottle)
              </span>
            </div>
          </div>

          {/* Row 1: 6 Perfumes (CR 7, Gucci Flora, Ultra Male, Musk Thara, Rave Now, Fresh Water) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 mb-4">
            {perfumeRow1.map((item) => (
              <PerfumeCell
                key={item.product.id}
                item={item}
                formatPrice={formatPrice}
                onAdd={handleAdd}
                isAdded={addedId === item.product.id}
                onInspect3D={onInspect3D}
                onAudioChime={onAudioChime}
              />
            ))}
          </div>

          {/* Row 2: 7 Perfumes */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-3 sm:gap-4">
            {perfumeRow2.map((item) => (
              <PerfumeCell
                key={item.product.id}
                item={item}
                formatPrice={formatPrice}
                onAdd={handleAdd}
                isAdded={addedId === item.product.id}
                onInspect3D={onInspect3D}
                onAudioChime={onAudioChime}
                isSignatureJewel={item.product.id === 'prod_crown_imperial_786'}
              />
            ))}
          </div>
        </div>

        {/* ---------------------------------------------------- */}
        {/* 3. SECTION 2: ATTAR (10ml) — 11 PURE OILS */}
        {/* ---------------------------------------------------- */}
        <div className="my-12 pt-8 border-t border-[#C5A059]/30">
          {/* Section Arch Header */}
          <div className="relative text-center mb-8">
            <div className="inline-block relative px-8 py-2 border-y-2 border-[#D4AF37] bg-gradient-to-r from-transparent via-[#C5A059]/20 to-transparent">
              <h4 className="font-serif text-2xl sm:text-3xl font-black uppercase tracking-[0.3em] text-[#D4AF37]">
                ATTAR
              </h4>
              <span className="block font-mono text-xs tracking-widest text-white/70 -mt-0.5">
                (10ml Concentrated Pure Oil • Fancy bottle ₹50 extra per bottle)
              </span>
            </div>
          </div>

          {/* Attar Flacons Gallery (11 Pure Oils) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {orderedAttars.map((item) => (
              <AttarCell
                key={item.product.id}
                item={item}
                formatPrice={formatPrice}
                onAdd={handleAdd}
                isAdded={addedId === item.product.id}
                onInspect3D={onInspect3D}
                onAudioChime={onAudioChime}
              />
            ))}
          </div>
        </div>

        {/* ---------------------------------------------------- */}
        {/* 4. SECTION 3: COMBO OFFER (3 Attar 10ml - ₹786) */}
        {/* ---------------------------------------------------- */}
        <div id="combosection" className="my-12 rounded-2xl border-2 border-[#D4AF37] bg-gradient-to-r from-[#06241a] via-[#02140d] to-[#06241a] p-5 sm:p-8 shadow-[0_0_40px_rgba(212,175,55,0.3)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Giant Golden Cartouche Offer Badge */}
            <div className="lg:col-span-4 text-center lg:text-left">
              <span className="inline-block rounded-full border border-[#D4AF37]/60 bg-[#D4AF37]/15 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-[#D4AF37] mb-2">
                👑 Auspicious House Bundle
              </span>
              <h4 className="font-serif text-3xl sm:text-4xl font-extrabold text-gold-foil uppercase">
                COMBO OFFER
              </h4>
              <p className="font-serif text-lg text-white/90">
                3 Attar (10ml each)
              </p>

              {/* Huge Golden Price Cartouche */}
              <div className="my-4 inline-block rounded-2xl border-2 border-[#D4AF37] bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#C5A059] px-8 py-3 shadow-[0_0_30px_rgba(212,175,55,0.6)]">
                <span className="font-serif text-4xl sm:text-5xl font-black text-black">
                  ₹786
                </span>
              </div>

              <p className="font-serif text-sm italic text-[#D4AF37]">
                Same Fragrance • More Happiness
              </p>
              <p className="text-xs text-white/70 mt-1">
                Regular Price: up to {formatPrice(comboRegularTotalPaise)} • Save {formatPrice(comboSavingsPaise)}!
              </p>

              {/* Combo Order Button */}
              <div className="mt-5 flex flex-wrap gap-2.5 justify-center lg:justify-start">
                <button
                  onClick={handleComboAdd}
                  className="flex items-center gap-2 rounded-full border border-[#D4AF37] bg-gradient-to-r from-[#D4AF37] to-[#C5A059] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-black shadow-lg hover:brightness-110 hover:scale-105 transition-all"
                >
                  {addedId === comboOffer?.product.id ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>Added to Bag!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-4 w-4" />
                      <span>Order Combo Set (₹786)</span>
                    </>
                  )}
                </button>

                <a
                  href={`https://wa.me/919825140115?text=${encodeURIComponent(
                    `Hello Crown Perfume & Attar! I would like to order the 3-Attar Combo Offer (₹786) with: ${comboSelection
                      .map((id) => attars.find((a) => a.product.id === id)?.product.posterName)
                      .join(', ')}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 rounded-full border border-[#25D366] bg-[#25D366]/20 px-4 py-2.5 text-xs font-bold text-[#25D366] hover:bg-[#25D366] hover:text-white transition-all shadow-md"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp: 9825140115</span>
                </a>
              </div>
            </div>

            {/* Middle: 3 Velvet Pedestals Displaying Chosen Bottles */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <span className="text-xs uppercase tracking-widest text-[#D4AF37] mb-3 font-semibold">
                Tap an alcove to customize your trio:
              </span>
              <div className="grid grid-cols-3 gap-3 sm:gap-4 w-full">
                {[0, 1, 2].map((slotIdx) => {
                  const selectedAttarId = comboSelection[slotIdx];
                  const attarData = attars.find((a) => a.product.id === selectedAttarId);
                  const isCurrentSlot = activeComboSlot === slotIdx;

                  return (
                    <button
                      key={slotIdx}
                      onClick={() => {
                        setActiveComboSlot(slotIdx);
                        if (onAudioChime) onAudioChime(880 + slotIdx * 100);
                      }}
                      className={`relative flex flex-col items-center justify-between rounded-xl border p-3 transition-all ${
                        isCurrentSlot
                          ? 'border-[#D4AF37] bg-[#D4AF37]/20 shadow-[0_0_20px_rgba(212,175,55,0.4)] scale-105'
                          : 'border-[#C5A059]/30 bg-black/50 hover:border-[#D4AF37]/60'
                      }`}
                    >
                      <span className="text-[10px] uppercase font-bold text-[#D4AF37] mb-1">
                        Bottle {slotIdx + 1}
                      </span>
                      <div className="h-24 w-full flex items-center justify-center p-1">
                        <img
                          src={attarData?.product.imageUrl ?? '/products/crown-imperial-786.jpg'}
                          alt={attarData?.product.posterName ?? 'Attar'}
                          className="h-full object-contain filter drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)]"
                          onError={(e) => {
                            e.currentTarget.src = '/products/crown-imperial-786.jpg';
                          }}
                        />
                      </div>
                      <span className="mt-2 text-xs font-serif font-bold text-white truncate max-w-full">
                        {attarData?.product.posterName ?? 'Select'}
                      </span>
                      <span className="text-[10px] text-white/60">
                        {attarData ? formatPrice(attarData.variants[0]?.priceInPaise ?? 0) : ''}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Quick Selection Ribbon of all 9 Attars */}
            <div className="lg:col-span-3 border-t lg:border-t-0 lg:border-l border-[#C5A059]/30 pt-4 lg:pt-0 lg:pl-6">
              <span className="block text-xs uppercase tracking-wider text-white/80 font-bold mb-2">
                Choose for Bottle {activeComboSlot + 1}:
              </span>
              <div className="grid grid-cols-3 sm:grid-cols-3 gap-1.5 max-h-52 overflow-y-auto pr-1">
                {orderedAttars.map((attar) => {
                  const pricePaise = attar.variants[0]?.priceInPaise ?? 0;
                  const isEligible = pricePaise <= 35000;
                  const isSelectedForActiveSlot = comboSelection[activeComboSlot] === attar.product.id;
                  const isPickedElsewhere = comboSelection.some(
                    (id, idx) => idx !== activeComboSlot && id === attar.product.id
                  );
                  const isDisabled = !isEligible || isPickedElsewhere;
                  return (
                    <button
                      key={attar.product.id}
                      disabled={isDisabled}
                      title={
                        !isEligible
                          ? 'Only ₹300–₹350 attars are eligible for the ₹786 combo'
                          : isPickedElsewhere
                            ? 'Already selected in another bottle — choose 3 different attars'
                            : attar.product.posterName
                      }
                      onClick={() => {
                        if (isDisabled) return;
                        const next = [...comboSelection];
                        next[activeComboSlot] = attar.product.id;
                        setComboSelection(next);
                        setActiveComboSlot((prev) => (prev + 1) % 3);
                        if (onAudioChime) onAudioChime(950);
                      }}
                      className={`rounded-lg border px-2 py-1.5 text-[10px] font-semibold text-center transition-all truncate ${
                        isSelectedForActiveSlot
                          ? 'border-[#D4AF37] bg-[#D4AF37] text-black font-bold shadow'
                          : isDisabled
                            ? 'border-[#C5A059]/15 bg-black/20 text-white/35 cursor-not-allowed line-through'
                            : 'border-[#C5A059]/30 bg-black/40 text-white/85 hover:border-[#D4AF37]'
                      }`}
                    >
                      {attar.product.posterName}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* ---------------------------------------------------- */}
        {/* 5. FOOTER RIBBON: SOCIAL, WHATSAPP, CALL & BADGES */}
        {/* ---------------------------------------------------- */}
        <div className="mt-12 pt-8 border-t-2 border-[#D4AF37]/50">
          {/* Contact Bar matching physical poster */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            {/* Instagram */}
            <a
              href="https://instagram.com/saiyedfaizan23"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 rounded-xl border border-[#C5A059]/40 bg-black/50 p-3 hover:border-[#E1306C] hover:text-[#E1306C] transition-all"
            >
              <Instagram className="h-5 w-5 text-[#E1306C]" />
              <div className="text-left">
                <span className="block text-[10px] text-white/60 uppercase">Instagram</span>
                <span className="text-xs sm:text-sm font-bold text-white">@saiyedfaizan23</span>
              </div>
            </a>

            {/* WhatsApp */}
            <a
              href="https://wa.me/919825140115"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 rounded-xl border border-[#25D366]/50 bg-[#25D366]/10 p-3 hover:bg-[#25D366]/20 transition-all"
            >
              <MessageCircle className="h-5 w-5 text-[#25D366]" />
              <div className="text-left">
                <span className="block text-[10px] text-white/70 uppercase">WhatsApp Order</span>
                <span className="text-xs sm:text-sm font-bold text-[#25D366]">9825140115</span>
              </div>
            </a>

            {/* Direct Call */}
            <a
              href="tel:+919825140115"
              className="flex items-center justify-center gap-2.5 rounded-xl border border-[#C5A059]/40 bg-black/50 p-3 hover:border-[#D4AF37] transition-all"
            >
              <Phone className="h-5 w-5 text-[#D4AF37]" />
              <div className="text-left">
                <span className="block text-[10px] text-white/60 uppercase">Call Us Directly</span>
                <span className="text-xs sm:text-sm font-bold text-white">9825140115</span>
              </div>
            </a>
          </div>

          {/* Business information and enquiry guidance */}
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-5 gap-3 text-center border-t border-[#C5A059]/20 pt-6">
            <div className="flex flex-col items-center">
              <span className="text-lg">🛡️</span>
              <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider mt-1">Owner Confirmation</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-lg">💎</span>
              <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider mt-1">Product Catalogue</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-lg">⏱️</span>
              <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider mt-1">Product Details</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-lg">🏷️</span>
              <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider mt-1">Displayed Prices</span>
            </div>
            <div className="col-span-2 sm:col-span-1 flex flex-col items-center">
              <span className="text-lg">👑</span>
              <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider mt-1">Direct Contact</span>
            </div>
          </div>

          {/* Final Calligraphy Tagline */}
          <div className="mt-8 text-center">
            <p className="font-serif text-sm sm:text-base italic text-[#D4AF37] tracking-wider">
              Crown Perfume & Attar — Fragrance that speaks your story
            </p>
          </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* MENU CARD REFERENCE */}
      {/* ======================================================== */}
      {showPosterScan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-xl">
          <div className="relative max-w-2xl w-full rounded-2xl border-2 border-[#D4AF37] bg-[#020b08] p-5 shadow-[0_0_50px_rgba(212,175,55,0.4)]">
            <button
              onClick={() => setShowPosterScan(false)}
              className="absolute top-4 right-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/80 text-white/80 hover:text-white border border-[#C5A059]/40"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="text-center mb-3">
              <h4 className="font-serif text-lg font-bold text-gold-foil">
                Crown Perfume & Attar Menu Card
              </h4>
              <p className="text-xs text-white/70">
                Menu card reference shared for Crown Perfume & Attar.
              </p>
            </div>

            <div className="max-h-[75vh] overflow-y-auto rounded-xl border border-[#C5A059]/30">
              <img
                src="/brand/client-authentic-menu-poster.jpg"
                alt="Crown Perfume & Attar menu card reference"
                className="w-full h-auto object-contain"
                onError={(e) => {
                  e.currentTarget.src = '/brand/crown-menu-poster.jpg';
                }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ==============================================================
// SUBCOMPONENT: PERFUME CELL (50ml)
// ==============================================================
function PerfumeCell({
  item,
  formatPrice,
  onAdd,
  isAdded,
  onInspect3D,
  onAudioChime,
  isSignatureJewel = false,
}: {
  item: SeedProductWithVariants;
  formatPrice: (p: number) => string;
  onAdd: (i: SeedProductWithVariants) => void;
  isAdded: boolean;
  onInspect3D?: (i: SeedProductWithVariants) => void;
  onAudioChime?: (f?: number) => void;
  isSignatureJewel?: boolean;
}) {
  const { product, variants } = item;
  const price = variants[0]?.priceInPaise ?? 0;

  return (
    <ThreeDTiltCard maxTilt={7} scale={1.02} className="rounded-xl">
    <div
      onMouseEnter={() => onAudioChime && onAudioChime(1046)}
      className={`group relative flex h-full flex-col justify-between rounded-xl border p-3 transition-all duration-300 ${
        isSignatureJewel
          ? 'border-2 border-[#D4AF37] bg-gradient-to-b from-[#113a2a] to-[#041911] shadow-[0_0_25px_rgba(212,175,55,0.35)]'
          : 'border-[#C5A059]/35 bg-gradient-to-b from-[#051c14] to-[#020e0a] hover:border-[#D4AF37] hover:shadow-[0_0_20px_rgba(212,175,55,0.25)]'
      }`}
    >
      <div>
        {/* Top Tag */}
        <div className="flex items-center justify-between text-[9px] mb-1.5 text-[#D4AF37]">
          <span className="font-serif truncate max-w-[70%] font-semibold">
            {product.arabicName}
          </span>
          <span className="font-mono">50ml</span>
        </div>

        {/* Flacon Showcase Image */}
        <div className="relative my-2 flex h-36 sm:h-40 w-full items-center justify-center overflow-hidden rounded-lg border border-[#C5A059]/20 bg-black/60 p-2">
          <img
            src={product.imageUrl}
            alt={product.posterName}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-contain filter drop-shadow-[0_6px_12px_rgba(0,0,0,0.9)] group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              e.currentTarget.src = '/products/crown-imperial-786.jpg';
            }}
          />

          <Link
            href={`/products/${product.slug}`}
            className="absolute bottom-1.5 right-1.5 flex items-center gap-1 rounded-full bg-black/80 px-2.5 py-0.5 text-[9px] font-bold text-[#D4AF37] border border-[#C5A059]/40 backdrop-blur-md hover:bg-[#D4AF37] hover:text-black transition-all"
            title="View Notes"
          >
            <Eye className="h-2.5 w-2.5" />
            <span>Notes</span>
          </Link>
        </div>

        {/* Title Matching Poster */}
        <div className="text-center mt-2">
          <h5 className="font-serif text-lg sm:text-xl font-extrabold text-white group-hover:text-[#D4AF37] transition-colors leading-tight">
            {product.posterName}
          </h5>
          <p className="text-xs font-medium text-white/75 truncate mt-0.5">
            {product.name !== product.posterName ? product.name : product.subtitle}
          </p>
        </div>
      </div>

      {/* Bottom Price Cartouche & Quick Order */}
      <div className="mt-3 flex flex-col items-center gap-2">
        {/* Gilded Price Pill */}
        <div className="rounded-full border-2 border-[#D4AF37] bg-[#D4AF37] px-5 py-1 text-center shadow">
          <span className="font-serif text-lg sm:text-xl font-black text-[#041812]">
            {formatPrice(price)}
          </span>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-1.5 w-full">
          <button
            onClick={() => onAdd(item)}
            className="flex items-center justify-center gap-1 rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/15 py-1 text-[10px] font-bold uppercase text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-all"
          >
            {isAdded ? <Check className="h-3 w-3" /> : <ShoppingBag className="h-3 w-3" />}
            <span>{isAdded ? 'Added' : 'Add'}</span>
          </button>

          <a
            href={`https://wa.me/919825140115?text=${encodeURIComponent(
              `Hello Crown Perfume & Attar! I would like to enquire about ${product.posterName} (50ml) - Displayed price: ${formatPrice(price)}.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1 rounded-full border border-[#25D366]/50 bg-[#25D366]/15 py-1 text-[10px] font-semibold text-[#25D366] hover:bg-[#25D366] hover:text-white transition-all"
          >
            <MessageCircle className="h-3 w-3" />
            <span>Enquire</span>
          </a>
        </div>
      </div>
    </div>
    </ThreeDTiltCard>
  );
}

// ==============================================================
// SUBCOMPONENT: ATTAR CELL
// ==============================================================
function AttarCell({
  item,
  formatPrice,
  onAdd,
  isAdded,
  onInspect3D,
  onAudioChime,
}: {
  item: SeedProductWithVariants;
  formatPrice: (p: number) => string;
  onAdd: (i: SeedProductWithVariants) => void;
  isAdded: boolean;
  onInspect3D?: (i: SeedProductWithVariants) => void;
  onAudioChime?: (f?: number) => void;
}) {
  const { product, variants } = item;
  const price = variants[0]?.priceInPaise ?? 0;

  return (
    <ThreeDTiltCard maxTilt={7} scale={1.03} className="rounded-xl">
    <div
      onMouseEnter={() => onAudioChime && onAudioChime(950)}
      className="group relative flex h-full flex-col justify-between rounded-xl border border-[#C5A059]/30 bg-gradient-to-b from-[#051c14] to-[#010805] p-2.5 transition-all duration-300 hover:border-[#D4AF37] hover:shadow-[0_0_20px_rgba(212,175,55,0.25)]"
    >
      <div>
        {/* Tola Bottle Showcase */}
        <div className="relative my-1 flex h-28 sm:h-32 w-full items-center justify-center overflow-hidden rounded-lg border border-[#C5A059]/15 bg-black/60 p-1.5">
          <img
            src={product.imageUrl}
            alt={product.posterName}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-contain filter drop-shadow-[0_4px_8px_rgba(0,0,0,0.85)] group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              e.currentTarget.src = '/products/crown-imperial-786.jpg';
            }}
          />

          <Link
            href={`/products/${product.slug}`}
            className="absolute bottom-1 right-1 flex items-center justify-center rounded-full bg-black/80 h-6 w-6 text-[#D4AF37] border border-[#C5A059]/40 hover:bg-[#D4AF37] hover:text-black transition-all"
            title="View Notes"
            aria-label={`View scent notes for ${product.posterName}`}
          >
            <Eye className="h-3 w-3" />
          </Link>
        </div>

        {/* Attar Title Matching Poster */}
        <div className="text-center mt-1.5">
          <h5 className="font-serif text-base sm:text-lg font-extrabold text-white group-hover:text-[#D4AF37] transition-colors leading-tight">
            {product.posterName}
          </h5>
          <span className="block font-serif text-xs font-semibold text-[#D4AF37] truncate">
            {product.arabicName}
          </span>
        </div>
      </div>

      {/* Price Cartouche & Fast Action */}
      <div className="mt-2.5 flex flex-col items-center gap-1.5">
        <div className="rounded-full border-2 border-[#D4AF37] bg-[#D4AF37] px-4 py-1 text-center shadow">
          <span className="font-serif text-base sm:text-lg font-black text-[#041812]">
            {formatPrice(price)}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-1 w-full">
          <button
            onClick={() => onAdd(item)}
            className="flex items-center justify-center gap-0.5 rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/15 py-0.5 text-[9px] font-bold text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-all"
            title="Add to Bag"
          >
            {isAdded ? <Check className="h-2.5 w-2.5" /> : <ShoppingBag className="h-2.5 w-2.5" />}
            <span>{isAdded ? '✓' : '+'}</span>
          </button>

          <a
            href={`https://wa.me/919825140115?text=${encodeURIComponent(
              `Hello Crown Perfume & Attar! I would like to enquire about ${product.posterName} (${variants[0]?.title ?? variants[0]?.format ?? 'Attar'}). Displayed price: ${formatPrice(price)}. Please confirm current availability, final price and delivery options.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center rounded-full border border-[#25D366]/50 bg-[#25D366]/15 py-0.5 text-[9px] font-semibold text-[#25D366] hover:bg-[#25D366] hover:text-white transition-all"
            title="WhatsApp Enquiry"
          >
            <MessageCircle className="h-2.5 w-2.5" />
          </a>
        </div>
      </div>
    </div>
    </ThreeDTiltCard>
  );
}
