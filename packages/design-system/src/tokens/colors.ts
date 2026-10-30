/**
 * Crown Perfume & Attar — Canonical Arabian Luxury Palette
 * Inspired by traditional architecture, marble courtyards, and gold embellishments of Madina Sharif.
 */

export const colors = {
  // Deep Sacred Emeralds (Primary brand identity)
  emerald: {
    50: '#F0F7F4',
    100: '#DCEFE8',
    200: '#B8DFD1',
    300: '#8AC7B3',
    400: '#5BA993',
    500: '#3A8C76',
    600: '#2A6F5D',
    700: '#205548',
    800: '#144234',
    900: '#0B3026',
    950: '#06231A', // Signature Midnight Emerald
  },

  // Royal Antique Golds (Metallic accents, highlights, calligraphic borders)
  gold: {
    50: '#FAF7EE',
    100: '#F4ECD4',
    200: '#E9D7A6',
    300: '#DDC077',
    400: '#D4AF37', // Pure Royal Gold
    500: '#C5A059', // Signature Antique Gold
    600: '#A9833D',
    700: '#87652D',
    800: '#684B22',
    900: '#4C361A',
    950: '#2D1F0E',
  },

  // Warm Marble & Sand Ivories (Backgrounds, cards, silk backdrops)
  ivory: {
    50: '#FDFBF7', // Pristine Silk Ivory
    100: '#FBF9F4', // Signature Warm Ivory
    200: '#F5F0E6',
    300: '#EDE4D3',
    400: '#DFD1BC',
    500: '#C8B79F',
    600: '#A8947C',
    700: '#86735E',
    800: '#645444',
    900: '#44382D',
    950: '#241D17',
  },

  // Dark Carved Walnut Woods (Display counters, packaging bases, deep typography)
  walnut: {
    50: '#F7F5F3',
    100: '#EBE5DF',
    200: '#D6C9BD',
    300: '#BBA897',
    400: '#9B8470',
    500: '#7B6450',
    600: '#604C3B',
    700: '#48372A',
    800: '#31241B',
    900: '#1F1610',
    950: '#1A120B', // Signature Aged Walnut
  },

  // Semantic UI feedback (Restrained, elegant)
  status: {
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    info: '#3B82F6',
  },
} as const;

export type ColorTokens = typeof colors;
