'use client';

import React, { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

type ThemeMode = 'dark' | 'light';
const THEME_STORAGE_KEY = 'crown_theme';

export function RoyalAmbienceControls() {
  const [mode, setMode] = useState<ThemeMode>('dark');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'light' || saved === 'ivory' || saved === 'sand') {
        setMode('light');
        document.documentElement.setAttribute('data-theme', 'light');
      } else {
        setMode('dark');
        document.documentElement.setAttribute('data-theme', 'dark');
      }
    } catch {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  }, []);

  const toggle = () => {
    const next: ThemeMode = mode === 'dark' ? 'light' : 'dark';
    setMode(next);
    document.documentElement.setAttribute('data-theme', next);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${mode === 'dark' ? 'Light' : 'Dark'} mode`}
      title={`Switch to ${mode === 'dark' ? 'Light' : 'Dark'} mode`}
      className="flex items-center gap-1.5 rounded-full border-2 border-[var(--color-gold)]/70 bg-[var(--color-emerald)] px-3 py-1.5 text-xs font-bold text-[var(--color-gold)] hover:bg-[var(--color-gold)] hover:text-[#041812]"
    >
      {mode === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
      <span className="hidden sm:inline">{mode === 'dark' ? 'Light' : 'Dark'}</span>
    </button>
  );
}
