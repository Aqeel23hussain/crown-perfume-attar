# CROWN PERFUME & ATTAR — DESIGN SYSTEM SPECIFICATION
**Document:** `docs/DESIGN_SYSTEM.md`  
**Date:** 2026-10-30  
**Status:** CANONICAL SPECIFICATION  
**Inspiration:** Heritage architecture, marble colonnades, and traditional fragrance shops of Madina Sharif.  

---

## 1. Brand Aesthetics & Visual Principles

1. **Sacred Elegance & Restraint:** The visual language avoids frantic gradients, neon accents, and generic e-commerce templates. It conveys dignity, deliberate pacing, and royal craftsmanship.
2. **Authentic Arabian Motifs:** Mashrabiya geometric latticework, arched doorways, fine gold wire-inlays, and traditional Arabic calligraphic accents.
3. **Pristine Contrast:** High readability adhering to WCAG 2.2 AA standards (≥4.5:1 text contrast for body text, ≥3.0:1 for large display titles).

---

## 2. Canonical Color Palette

### 2.1. Midnight Sacred Emeralds (Primary Brand Identity)
- `emerald-950` (`#06231A`): Canonical brand core. Deepest night emerald representing sacred heritage.
- `emerald-900` (`#0B3026`): Deep surface background for dark containers.
- `emerald-800` (`#144234`): Elevated surface card borders.
- `emerald-500` (`#3A8C76`): Active badge highlights and focus indicators.

### 2.2. Antique Royal Golds (Accents, Metallic Trims, Calligraphy)
- `gold-500` (`#C5A059`): Signature antique gold. Used for borders, primary CTA accents, and insignia.
- `gold-400` (`#D4AF37`): Luminous royal gold highlight used in shimmer animations and flacon caps.
- `gold-200` (`#E9D7A6`): Text highlight on dark emerald backgrounds.

### 2.3. Warm Silk Ivories (Surfaces, Light Canvases, Review Cards)
- `ivory-100` (`#FBF9F4`): Primary light canvas background. Reflects the sunlight on Madina marble courtyards.
- `ivory-50` (`#FDFBF7`): Elevated card surface background.
- `ivory-200` (`#F5F0E6`): Olfactory pyramid accord container background.

### 2.4. Aged Teak Walnuts (Typography, Perfume Counter Bases)
- `walnut-950` (`#1A120B`): Primary body text and dark display headings.
- `walnut-800` (`#31241B`): Secondary text for subtitles and metadata.

---

## 3. Typography Hierarchy

| Style Token | Font Family | Size (Fluid) | Weight | Tracking | Usage |
|---|---|---|---|---|---|
| **Display** | Cormorant Garamond | clamp(2.5rem, 5vw + 1rem, 4.5rem) | 600 | -0.02em | Hero headline |
| **Heading 1** | Cormorant Garamond | clamp(2rem, 3vw + 1rem, 3.25rem) | 600 | -0.015em | Zone titles, collection titles |
| **Heading 2** | Cormorant Garamond | clamp(1.5rem, 2vw + 0.5rem, 2.25rem) | 500 | 0.01em | Flacon product names |
| **Heading 3** | Cormorant Garamond | 1.25rem (20px) | 600 | 0.03em | Note headings, feature cards |
| **Body Large**| Montserrat | 1.125rem (18px) | 400 | 0.01em | Storytelling, hero subtext |
| **Body** | Montserrat | 1.0rem (16px) | 400 | 0.01em | Product descriptions, reviews |
| **Caption** | Montserrat | 0.8125rem (13px) | 500 | 0.08em | Tola size, longevity, badges |

---

## 4. UI Primitives

1. **`MagneticButton`:** Cursor-following magnetic physics with accessible gold focus rings (`focus-visible:ring-2 focus-visible:ring-[#C5A059]`).
2. **`LiquidGlassCard`:** Optical blur (`backdrop-blur-xl`), gold perimeter border, and interactive 3D pointer tilt.
3. **`LuxuryBadge`:** High-contrast pill tags with traditional Arabic translation subtitles.
4. **`AnimatedCounter`:** Mathematical integer paise formatter converting paise to Indian Rupees (`en-IN` format).
