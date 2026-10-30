'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, Compass, Eye, Sparkles, Sliders } from 'lucide-react';
import { BoutiqueCanvas } from '../../components/boutique-3d/boutique-canvas';
import { BoutiqueFallback } from '../../components/boutique-3d/boutique-fallback';
import { ZoneSelector, BOUTIQUE_ZONES, type BoutiqueZone } from '../../components/boutique-3d/zone-selector';
import { isWebGLAvailable } from '../../components/boutique-3d/webgl-detector';

export default function VirtualBoutiquePage() {
  const [activeZone, setActiveZone] = useState<BoutiqueZone>('entrance');
  const [isTourActive, setIsTourActive] = useState(false);
  const [hasWebGL, setHasWebGL] = useState(true);
  const [force2DView, setForce2DView] = useState(false);

  useEffect(() => {
    setHasWebGL(isWebGLAvailable());
  }, []);

  // Guided Tour auto-advance
  useEffect(() => {
    if (!isTourActive) return;
    const interval = setInterval(() => {
      setActiveZone((curr) => {
        const order: BoutiqueZone[] = ['entrance', 'perfume_gallery', 'attar_counter', 'sanctuary_vault'];
        const nextIdx = (order.indexOf(curr) + 1) % order.length;
        return order[nextIdx] ?? 'entrance';
      });
    }, 6000);
    return () => clearInterval(interval);
  }, [isTourActive]);

  const currentZoneMeta = BOUTIQUE_ZONES.find((z) => z.id === activeZone);

  return (
    <div className="relative min-h-[calc(100vh-65px)] w-full overflow-hidden bg-[var(--color-emerald)]">
      {/* Top Floating Bar */}
      <div className="absolute top-4 left-4 right-4 z-30 flex items-center justify-between pointer-events-none">
        <Link
          href="/"
          className="pointer-events-auto flex items-center gap-2 rounded-full border border-[var(--color-gold)]/40 bg-[var(--color-emerald)]/80 px-4 py-2 text-xs font-semibold text-[var(--color-ivory)] backdrop-blur-md shadow-lg hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] transition-all"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return to Storefront</span>
        </Link>

        {/* View Switcher (3D WebGL vs 2D Gallery) */}
        {hasWebGL && (
          <button
            onClick={() => setForce2DView((prev) => !prev)}
            className="pointer-events-auto flex items-center gap-1.5 rounded-full border border-[var(--color-gold)]/40 bg-[var(--color-emerald)]/80 px-3.5 py-2 text-xs font-medium text-[var(--color-gold)] backdrop-blur-md shadow-lg hover:bg-[var(--color-gold)]/20 transition-all"
          >
            <Sliders className="h-3.5 w-3.5" />
            <span>{force2DView ? 'Switch to 3D Experience' : 'Switch to 2D Gallery'}</span>
          </button>
        )}
      </div>

      {/* Main Experience View */}
      {hasWebGL && !force2DView ? (
        <div className="relative h-[calc(100vh-65px)] w-full">
          {/* Active Zone Label */}
          {currentZoneMeta && (
            <div className="absolute top-16 left-1/2 -translate-x-1/2 z-20 text-center pointer-events-none">
              <span className="font-serif text-xs uppercase tracking-widest text-[var(--color-gold)]">
                {currentZoneMeta.arabic}
              </span>
              <h1 className="font-serif text-xl sm:text-2xl font-bold text-[var(--color-ivory)] drop-shadow-md">
                {currentZoneMeta.name}
              </h1>
              <p className="text-[11px] text-[var(--color-ivory)]/75 max-w-sm mx-auto">
                {currentZoneMeta.description}
              </p>
            </div>
          )}

          {/* Interactive 3D Canvas */}
          <BoutiqueCanvas
            activeZone={activeZone}
            isTourActive={isTourActive}
            onZoneChange={(zone) => setActiveZone(zone)}
          />

          {/* Bottom Zone Controller */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 w-full max-w-2xl px-4">
            <ZoneSelector
              activeZone={activeZone}
              onSelectZone={(zone) => {
                setIsTourActive(false);
                setActiveZone(zone);
              }}
              isTourActive={isTourActive}
              onToggleTour={() => setIsTourActive((prev) => !prev)}
            />
          </div>
        </div>
      ) : (
        <div className="pt-16 pb-12">
          <BoutiqueFallback />
        </div>
      )}
    </div>
  );
}
