'use client';

import React from 'react';
import { Compass, Eye, MapPin, Keyboard, Sparkles } from 'lucide-react';
import { BOUTIQUE_ZONES, type BoutiqueZone } from './zone-selector';

interface InWorldNavHudProps {
  activeZone: BoutiqueZone;
  onSelectZone: (zone: BoutiqueZone) => void;
  isTourActive: boolean;
  onToggleTour: () => void;
  onOpenWelcome: () => void;
}

export function InWorldNavHud({
  activeZone,
  onSelectZone,
  isTourActive,
  onToggleTour,
  onOpenWelcome,
}: InWorldNavHudProps) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-4 z-30 flex flex-col items-center gap-3 px-4">
      {/* Mini Keyboard & Touch Controls Guide */}
      <div className="hidden sm:flex items-center gap-3 rounded-full border border-[var(--color-gold)]/30 bg-black/60 px-4 py-1.5 text-[10px] text-white/70 backdrop-blur-md">
        <span className="flex items-center gap-1 text-[var(--color-gold)] font-bold">
          <Keyboard className="h-3 w-3" />
          <span>Navigation:</span>
        </span>
        <span>
          <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[9px] text-[var(--color-gold)]">WASD</kbd> or <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[9px] text-[var(--color-gold)]">Arrows</kbd> to Walk
        </span>
        <span className="text-white/20">•</span>
        <span>
          <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[9px] text-[var(--color-gold)]">1-4</kbd> Warp Zones
        </span>
        <span className="text-white/20">•</span>
        <span>Click Any Flacon to Inspect & Buy</span>
      </div>

      {/* Main Bottom HUD: Zone Pills & Guided Tour */}
      <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2 rounded-full border border-[var(--color-gold)]/40 bg-[var(--color-emerald)]/90 p-1.5 backdrop-blur-md shadow-2xl max-w-2xl">
        <button
          onClick={onOpenWelcome}
          className="rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 px-3 py-1.5 text-xs font-semibold text-[var(--color-gold)] hover:bg-[var(--color-gold)] hover:text-black transition-all"
          title="Open Boutique Welcome Portal"
        >
          <span>Welcome Menu</span>
        </button>

        {BOUTIQUE_ZONES.map((zone) => {
          const isActive = activeZone === zone.id;
          return (
            <button
              key={zone.id}
              onClick={() => onSelectZone(zone.id)}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-[var(--color-gold)] to-[#D4AF37] text-[var(--color-emerald)] font-bold shadow-md'
                  : 'text-[var(--color-ivory)]/75 hover:bg-[var(--color-gold)]/15 hover:text-[var(--color-gold)]'
              }`}
            >
              <span className="font-serif text-[10px] opacity-75">{zone.arabic}</span>
              <span>{zone.name}</span>
            </button>
          );
        })}

        <button
          onClick={onToggleTour}
          className={`flex items-center gap-1.5 rounded-full border border-[var(--color-gold)]/40 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider transition-all ${
            isTourActive
              ? 'bg-[var(--color-gold)] text-[var(--color-emerald)] font-bold shadow'
              : 'bg-black/30 text-[var(--color-gold)] hover:bg-[var(--color-gold)]/20'
          }`}
        >
          <Eye className="h-3 w-3" />
          <span>{isTourActive ? 'Stop Tour' : 'Auto Tour'}</span>
        </button>
      </div>
    </div>
  );
}
