'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { 
  ArrowLeft, 
  Sparkles, 
  Sliders, 
  ShoppingBag, 
  Volume2, 
  VolumeX, 
  HelpCircle,
  Eye,
  Compass
} from 'lucide-react';
import { BoutiqueCanvas } from '../../components/boutique-3d/boutique-canvas';
import { BoutiqueFallback } from '../../components/boutique-3d/boutique-fallback';
import { BOUTIQUE_ZONES, type BoutiqueZone } from '../../components/boutique-3d/zone-selector';
import { isWebGLAvailable } from '../../components/boutique-3d/webgl-detector';
import { WelcomePortal } from '../../components/boutique-3d/welcome-portal';
import { InWorldProductDossier } from '../../components/boutique-3d/in-world-product-dossier';
import { InWorldComboCustomizer } from '../../components/boutique-3d/in-world-combo-customizer';
import { InWorldNavHud } from '../../components/boutique-3d/in-world-nav-hud';
import { SIGNATURE_FRAGRANCES, type SeedProductWithVariants } from '@crown/commerce-domain';
import { useCart } from '../../context/cart-context';

export default function VirtualBoutiquePage() {
  const [activeZone, setActiveZone] = useState<BoutiqueZone>('entrance');
  const [isTourActive, setIsTourActive] = useState(false);
  const [hasWebGL, setHasWebGL] = useState(true);
  const [force2DView, setForce2DView] = useState(false);
  const [isWelcomeOpen, setIsWelcomeOpen] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<SeedProductWithVariants | null>(null);
  const [isComboCustomizerOpen, setIsComboCustomizerOpen] = useState(false);

  const { summary, openCart } = useCart();

  // Telemetry event dispatcher
  const trackEvent = useCallback((eventName: string, payload?: Record<string, unknown>) => {
    try {
      if (typeof window === 'undefined') return;
      let sessionId = sessionStorage.getItem('crown_sess_id');
      if (!sessionId) {
        sessionId = `sess_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
        sessionStorage.setItem('crown_sess_id', sessionId);
      }

      fetch('/api/analytics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId,
          eventName,
          zoneId: activeZone,
          deviceClass: window.innerWidth < 768 ? 'mobile' : 'desktop',
          ...payload,
        }),
      }).catch(() => {});
    } catch {
      // Telemetry should never block UI
    }
  }, [activeZone]);

  // Initial WebGL capability check & World Entry event
  useEffect(() => {
    const webglOk = isWebGLAvailable();
    setHasWebGL(webglOk);
    trackEvent('WORLD_ENTRY', {
      payload: { is3D: webglOk && !force2DView },
    });
  }, [trackEvent, force2DView]);

  // Track zone transitions
  const handleZoneChange = (newZone: BoutiqueZone) => {
    setActiveZone(newZone);
    trackEvent('ZONE_NAVIGATED', { zoneId: newZone });
  };

  // Product inspection handler
  const handleProductSelect = (product: SeedProductWithVariants) => {
    setSelectedProduct(product);
    trackEvent('PRODUCT_INSPECTED', {
      zoneId: activeZone,
      productId: product.product.id,
      productSlug: product.product.slug,
      amountInPaise: product.variants[0]?.priceInPaise,
    });
  };

  // Guided Tour auto-advance loop
  useEffect(() => {
    if (!isTourActive) return;
    const interval = setInterval(() => {
      setActiveZone((curr) => {
        const order: BoutiqueZone[] = ['entrance', 'perfume_gallery', 'attar_counter', 'sanctuary_vault'];
        const nextIdx = (order.indexOf(curr) + 1) % order.length;
        const nextZone = order[nextIdx] ?? 'entrance';
        trackEvent('ZONE_NAVIGATED', { zoneId: nextZone, payload: { guidedTour: true } });
        return nextZone;
      });
    }, 7000);
    return () => clearInterval(interval);
  }, [isTourActive, trackEvent]);

  const currentZoneMeta = BOUTIQUE_ZONES.find((z) => z.id === activeZone);

  const formatINR = (paise: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(paise / 100);
  };

  return (
    <div className="relative min-h-[calc(100vh-65px)] w-full overflow-hidden bg-[var(--color-emerald)] selection:bg-[var(--color-gold)] selection:text-black">
      {/* Top Floating Glass Command Bar */}
      <header className="absolute top-4 left-4 right-4 z-40 flex items-center justify-between pointer-events-none gap-2">
        {/* Left: Navigation Actions */}
        <div className="pointer-events-auto flex items-center gap-2">
          <Link
            href="/"
            className="flex items-center gap-2 rounded-full border border-[var(--color-gold)]/40 bg-[var(--color-emerald)]/85 px-4 py-2 text-xs font-semibold text-[var(--color-ivory)] backdrop-blur-md shadow-xl hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] transition-all"
            title="Return to Crown Storefront"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Storefront</span>
          </Link>

          {hasWebGL && (
            <button
              onClick={() => {
                const nextMode = !force2DView;
                setForce2DView(nextMode);
                trackEvent(nextMode ? 'SWITCH_TO_2D' : 'SWITCH_TO_3D');
              }}
              className="flex items-center gap-1.5 rounded-full border border-[var(--color-gold)]/40 bg-[var(--color-emerald)]/85 px-3.5 py-2 text-xs font-medium text-[var(--color-gold)] backdrop-blur-md shadow-xl hover:bg-[var(--color-gold)]/20 transition-all"
              title="Toggle between 3D Virtual World and 2D Catalogue"
            >
              <Sliders className="h-3.5 w-3.5" />
              <span>{force2DView ? 'Enter 3D World' : '2D Catalogue'}</span>
            </button>
          )}

          <button
            onClick={() => setIsWelcomeOpen(true)}
            className="hidden md:flex items-center gap-1.5 rounded-full border border-[var(--color-gold)]/30 bg-black/50 px-3 py-2 text-xs text-white/80 backdrop-blur-md hover:bg-black/70 hover:text-[var(--color-gold)] transition-all"
            title="About Crown Virtual World"
          >
            <HelpCircle className="h-3.5 w-3.5" />
            <span>Guide</span>
          </button>
        </div>

        {/* Center: Zone Callout Header (Desktop) */}
        {hasWebGL && !force2DView && currentZoneMeta && (
          <div className="hidden lg:flex flex-col items-center pointer-events-none text-center">
            <span className="font-serif text-[11px] uppercase tracking-widest text-[var(--color-gold)] drop-shadow">
              {currentZoneMeta.arabic}
            </span>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-gold)] animate-pulse" />
              <h2 className="font-serif text-base font-bold text-[var(--color-ivory)] drop-shadow-md">
                {currentZoneMeta.name}
              </h2>
            </div>
          </div>
        )}

        {/* Right: Persistent In-World Cart HUD */}
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            onClick={openCart}
            className="flex items-center gap-2.5 rounded-full border border-[var(--color-gold)] bg-gradient-to-r from-[var(--color-gold)] to-[#D4AF37] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[var(--color-emerald)] shadow-[0_0_20px_rgba(197,160,89,0.35)] hover:brightness-110 active:scale-95 transition-all"
            title="Open Shopping Bag"
          >
            <div className="relative">
              <ShoppingBag className="h-4 w-4" />
              {summary.itemCount > 0 && (
                <span className="absolute -top-1.5 -right-2 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[var(--color-emerald)] px-1 text-[9px] font-bold text-[var(--color-gold)] ring-1 ring-[var(--color-gold)]">
                  {summary.itemCount}
                </span>
              )}
            </div>
            <span className="hidden sm:inline">Bag</span>
            {summary.itemCount > 0 && (
              <span className="font-mono text-xs font-bold border-l border-[var(--color-emerald)]/30 pl-2">
                {formatINR(summary.totalInPaise)}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Main Experience View */}
      {hasWebGL && !force2DView ? (
        <div className="relative h-[calc(100vh-65px)] w-full">
          {/* Active Zone Label Mobile */}
          {currentZoneMeta && (
            <div className="lg:hidden absolute top-16 left-1/2 -translate-x-1/2 z-20 text-center pointer-events-none px-4 w-full max-w-sm">
              <span className="font-serif text-[10px] uppercase tracking-widest text-[var(--color-gold)]">
                {currentZoneMeta.arabic}
              </span>
              <h1 className="font-serif text-lg font-bold text-[var(--color-ivory)] drop-shadow-md">
                {currentZoneMeta.name}
              </h1>
            </div>
          )}

          {/* Interactive 3D Canvas */}
          <BoutiqueCanvas
            activeZone={activeZone}
            isTourActive={isTourActive}
            onZoneChange={handleZoneChange}
            onProductSelect={handleProductSelect}
            onComboCustomizerOpen={() => {
              setIsComboCustomizerOpen(true);
              trackEvent('COMBO_CUSTOMIZER_OPENED', { zoneId: activeZone });
            }}
          />

          {/* Bottom In-World Navigation HUD */}
          <InWorldNavHud
            activeZone={activeZone}
            onSelectZone={(zone) => {
              setIsTourActive(false);
              handleZoneChange(zone);
            }}
            isTourActive={isTourActive}
            onToggleTour={() => setIsTourActive((prev) => !prev)}
            onOpenWelcome={() => setIsWelcomeOpen(true)}
          />
        </div>
      ) : (
        <div className="pt-20 pb-16 px-4 max-w-7xl mx-auto">
          <BoutiqueFallback />
        </div>
      )}

      {/* Welcome Portal Modal */}
      <WelcomePortal
        isOpen={isWelcomeOpen}
        onClose={() => setIsWelcomeOpen(false)}
        onSelectZone={(zone) => {
          handleZoneChange(zone);
          setIsWelcomeOpen(false);
        }}
        onSwitchTo2D={() => {
          setForce2DView(true);
          setIsWelcomeOpen(false);
        }}
      />

      {/* Slide-over In-World Product Dossier */}
      <InWorldProductDossier
        fragranceData={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCartSuccess={() => {
          if (selectedProduct) {
            trackEvent('CART_ITEM_ADDED', {
              productId: selectedProduct.product.id,
              productSlug: selectedProduct.product.slug,
              amountInPaise: selectedProduct.variants[0]?.priceInPaise,
            });
          }
        }}
      />

      {/* In-World ₹786 Auspicious 3-Attar Customizer */}
      <InWorldComboCustomizer
        isOpen={isComboCustomizerOpen}
        onClose={() => setIsComboCustomizerOpen(false)}
        onSuccess={() => {
          trackEvent('CART_ITEM_ADDED', {
            productId: 'prod_combo_3_attar',
            amountInPaise: 78600,
            payload: { comboTrio: true },
          });
        }}
      />
    </div>
  );
}
