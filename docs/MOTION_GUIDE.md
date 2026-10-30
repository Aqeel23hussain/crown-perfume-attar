# CROWN PERFUME & ATTAR — MOTION ENGINEERING GUIDE
**Document:** `docs/MOTION_GUIDE.md`  
**Date:** 2026-10-30  
**Status:** CANONICAL SPECIFICATION  
**Primary Engine:** `motion` (Framer Motion v12 / Motion for React) — MIT Licence  

---

## 1. Architectural Rules for Animation

1. **Subservience to Shopping:** Animation must never block navigation, item selection, or checkout.
2. **GPU Acceleration Only:** All transitions must be restricted to compositor properties (`transform: translate3d/scale3d/rotate3d` and `opacity`). Animating `width`, `height`, or layout box properties is strictly forbidden.
3. **Accessibility (WCAG 2.2 AA):** All motion components must query `useReducedMotion()`. If reduced motion is requested, all durations snap to `0ms`.
4. **Frame Budget:** 60 FPS target on desktop and modern mobile devices; minimum 30 FPS floor on low-spec hardware.

---

## 2. Spring Physics Presets

```typescript
export const springs = {
  // Ultra-gentle deceleration for modals and panels
  luxuryGentle: {
    type: 'spring',
    stiffness: 180,
    damping: 24,
    mass: 1,
  },

  // Magnetic snap for CTA buttons and cursor interactions
  magnetic: {
    type: 'spring',
    stiffness: 300,
    damping: 20,
    mass: 0.8,
  },

  // Slide-over cart drawer
  drawer: {
    type: 'spring',
    stiffness: 240,
    damping: 28,
    mass: 1.1,
  },

  // Flacon 3D card tilt
  cardTilt: {
    type: 'spring',
    stiffness: 220,
    damping: 22,
    mass: 0.9,
  },

  // Instant snap for prefers-reduced-motion
  reducedMotionInstant: {
    type: 'tween',
    duration: 0,
  },
};
```

---

## 3. Motion Token Matrix

| Interaction | Target Element | Physics / Preset | Reduced-Motion Fallback |
|---|---|---|---|
| **Magnetic Hover** | `MagneticButton` | `springs.magnetic` (damping 20, mass 0.8) | Static button with hover color change |
| **Flacon Card Tilt** | `LiquidGlassCard` | `springs.cardTilt` (max 6° tilt, pointer spotlight) | Static card with subtle gold border transition |
| **Drawer Slide-over**| `CartDrawer` | `springs.drawer` (stiffness 240, damping 28) | Instant open / close (0ms) |
| **Price Animation** | `AnimatedCounter` | Eased cubic interpolation (800ms) | Immediate rendered integer price text |
| **Title Reveal** | `TextReveal` | Word-by-word spring stagger (delayChildren 0.08s) | Immediate static heading render |
