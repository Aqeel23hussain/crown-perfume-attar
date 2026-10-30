'use client';

import React from 'react';
import { Compass, Sparkles, Eye } from 'lucide-react';

export type BoutiqueZone = 'entrance' | 'perfume_gallery' | 'attar_counter' | 'sanctuary_vault';

interface ZoneSelectorProps {
  activeZone: BoutiqueZone;
  onSelectZone: (zone: BoutiqueZone) => void;
  isTourActive?: boolean;
  onToggleTour?: () => void;
}

export const BOUTIQUE_ZONES: Array<{
  id: BoutiqueZone;
  name: string;
  arabic: string;
  description: string;
}> = [
  {
    id: 'entrance',
    name: 'Grand Mashrabiya Entrance',
    arabic: 'المدخل الملكي',
    description: 'Carved teak arches & warm lantern illumination',
  },
  {
    id: 'perfume_gallery',
    name: 'Royal Perfume Gallery',
    arabic: 'رواق العطور',
    description: 'Gold pedestals & Extrait de Parfum spray flacons',
  },
  {
    id: 'attar_counter',
    name: 'Traditional Attar Counter',
    arabic: 'مجلس دهن العود',
    description: 'Crystal tolas, glass wands & vintage aged distillations',
  },
  {
    id: 'sanctuary_vault',
    name: 'Sanctuary Incense Vault',
    arabic: 'خزانة البخور',
    description: 'Aromatic mabkhara smoke & sacred agarwood chips',
  },
];

export function ZoneSelector({
  activeZone,
  onSelectZone,
  isTourActive,
  onToggleTour,
}: ZoneSelectorProps) {
  return (
    <div className="flex flex-col gap-3">
      {/* Zone Switcher Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-2 rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-emerald)]/80 p-1.5 backdrop-blur-md shadow-xl">
        {BOUTIQUE_ZONES.map((zone) => {
          const isActive = activeZone === zone.id;
          return (
            <button
              key={zone.id}
              onClick={() => onSelectZone(zone.id)}
              className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-[var(--color-gold)] to-[#D4AF37] text-[var(--color-emerald)] font-bold shadow-md'
                  : 'text-[var(--color-ivory)]/75 hover:bg-[var(--color-gold)]/15 hover:text-[var(--color-gold)]'
              }`}
            >
              <span className="font-serif text-[11px] text-[var(--color-emerald)]/80">
                {zone.arabic}
              </span>
              <span>{zone.name}</span>
            </button>
          );
        })}

        {onToggleTour && (
          <button
            onClick={onToggleTour}
            className={`flex items-center gap-1.5 rounded-full border border-[var(--color-gold)]/40 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider transition-all ${
              isTourActive
                ? 'bg-[var(--color-gold)] text-[var(--color-emerald)]'
                : 'bg-[var(--color-gold)]/10 text-[var(--color-gold)] hover:bg-[var(--color-gold)]/20'
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            <span>{isTourActive ? 'Stop Tour' : 'Guided Tour'}</span>
          </button>
        )}
      </div>
    </div>
  );
}
