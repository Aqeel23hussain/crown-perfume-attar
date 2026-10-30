/**
 * Crown Perfume & Attar — Calibrated Luxury Spring Physics
 * Restrained, elegant transitions reflecting the deliberate luxury of fine fragrance.
 */

export const springs = {
  // Ultra-gentle, serene deceleration for modals and panels
  luxuryGentle: {
    type: 'spring' as const,
    stiffness: 180,
    damping: 24,
    mass: 1,
  },

  // Magnetic snap for interactive CTA buttons and icons
  magnetic: {
    type: 'spring' as const,
    stiffness: 300,
    damping: 20,
    mass: 0.8,
  },

  // Smooth slide-over for the cart drawer and filters
  drawer: {
    type: 'spring' as const,
    stiffness: 240,
    damping: 28,
    mass: 1.1,
  },

  // Subtle flacon bottle tilt physics on hover
  cardTilt: {
    type: 'spring' as const,
    stiffness: 220,
    damping: 22,
    mass: 0.9,
  },

  // Instant snap for users with prefers-reduced-motion
  reducedMotionInstant: {
    type: 'tween' as const,
    duration: 0,
  },
} as const;
