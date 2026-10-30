/**
 * Crown Perfume & Attar — Arabian Geometry & Architectural Tokens
 * Mashrabiya patterns, archway silhouettes, and royal gold border trims.
 */

export const geometry = {
  // Border radius hierarchy
  radii: {
    none: '0px',
    subtle: '4px',
    sm: '8px',
    md: '12px',
    lg: '16px',
    xl: '24px',
    pill: '9999px',
    // Archway curved top for luxury cards
    archTop: '32px 32px 4px 4px',
  },

  // Shadows & Luminous Edge Glows
  shadows: {
    // Subtle elevation
    subtle: '0 2px 8px -2px rgba(6, 35, 26, 0.08)',
    // Standard card float
    card: '0 8px 24px -4px rgba(6, 35, 26, 0.12), 0 2px 6px -1px rgba(6, 35, 26, 0.04)',
    // Royal gold edge glow (for flagship flacons and active hotspots)
    goldGlow: '0 0 20px -2px rgba(197, 160, 89, 0.35), 0 4px 16px -2px rgba(6, 35, 26, 0.2)',
    // Deep emerald ambient shadow
    emeraldDeep: '0 12px 36px -6px rgba(6, 35, 26, 0.45)',
  },

  // Mashrabiya geometric SVG path helpers
  patterns: {
    // 8-point Arabian geometric star motif
    islamicStar: 'M12,2 L14.5,7.5 L20,7.5 L15.5,11.5 L17.5,17 L12,13.5 L6.5,17 L8.5,11.5 L4,7.5 L9.5,7.5 Z',
    // Traditional arch curve
    archway: 'M0,40 Q20,0 40,40 L40,100 L0,100 Z',
  },
} as const;
