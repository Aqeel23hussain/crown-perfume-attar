/**
 * Crown Perfume & Attar — Typography System
 * Pairing: Cormorant Garamond (Editorial luxury serif) + Montserrat (Geometric legible sans)
 */

export const typography = {
  fonts: {
    serif: 'var(--font-serif, "Cormorant Garamond", Georgia, serif)',
    sans: 'var(--font-sans, "Montserrat", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif)',
    arabic: 'var(--font-arabic, "Amiri", "Traditional Arabic", serif)',
  },

  scale: {
    // Majestic Hero Titles
    display: {
      fontSize: 'clamp(2.5rem, 5vw + 1rem, 4.5rem)',
      lineHeight: '1.05',
      letterSpacing: '-0.02em',
      fontFamily: 'var(--font-serif, "Cormorant Garamond", serif)',
      fontWeight: '600',
    },
    // Zone & Collection Headings
    h1: {
      fontSize: 'clamp(2rem, 3vw + 1rem, 3.25rem)',
      lineHeight: '1.15',
      letterSpacing: '-0.015em',
      fontFamily: 'var(--font-serif, "Cormorant Garamond", serif)',
      fontWeight: '600',
    },
    // Product Flacon Titles
    h2: {
      fontSize: 'clamp(1.5rem, 2vw + 0.5rem, 2.25rem)',
      lineHeight: '1.25',
      letterSpacing: '0.01em',
      fontFamily: 'var(--font-serif, "Cormorant Garamond", serif)',
      fontWeight: '500',
    },
    // Olfactory Accord Subtitles
    h3: {
      fontSize: '1.25rem',
      lineHeight: '1.35',
      letterSpacing: '0.03em',
      fontFamily: 'var(--font-serif, "Cormorant Garamond", serif)',
      fontWeight: '600',
      textTransform: 'uppercase' as const,
    },
    // Body & Storytelling
    bodyLarge: {
      fontSize: '1.125rem',
      lineHeight: '1.7',
      letterSpacing: '0.01em',
      fontFamily: 'var(--font-sans, "Montserrat", sans-serif)',
      fontWeight: '400',
    },
    body: {
      fontSize: '1rem',
      lineHeight: '1.6',
      letterSpacing: '0.01em',
      fontFamily: 'var(--font-sans, "Montserrat", sans-serif)',
      fontWeight: '400',
    },
    // Metadata, Tola Vial Capacity, Fragrance Longevity
    caption: {
      fontSize: '0.8125rem',
      lineHeight: '1.5',
      letterSpacing: '0.08em',
      fontFamily: 'var(--font-sans, "Montserrat", sans-serif)',
      fontWeight: '500',
      textTransform: 'uppercase' as const,
    },
  },
} as const;

export type TypographyTokens = typeof typography;
