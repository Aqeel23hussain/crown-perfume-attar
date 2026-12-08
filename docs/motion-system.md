# Motion System & Interaction Physics
## Crown Perfume & Attar — Motion Choreography & Transitions

This document defines the physics constants, animation orchestration, and accessibility contracts for all motion within the Crown experience.

---

### 1. Motion Principles

- **Regal Restraint:** Motion is purposeful, stately, and elegant. Never bouncy, erratic, or frivolous.
- **Continuous Fluidity:** Screen transitions and 3D camera shifts use critically damped springs (`damping: 28`, `stiffness: 120`).
- **Immediate Feedback:** Hover and tap interactions register in under 16ms with smooth visual feedback.
- **Zero Sickness:** 3D camera transitions restrict sudden roll or extreme pitch excursions, damping user target angles through `Vector3.lerp(target, 0.04)`.

---

### 2. Spring Tokens & Physics Presets

```typescript
export const MOTION_TOKENS = {
  spring: {
    regal: { stiffness: 120, damping: 28, mass: 1 },
    snappy: { stiffness: 240, damping: 24, mass: 0.8 },
    fluid: { stiffness: 80, damping: 20, mass: 1.2 },
  },
  duration: {
    micro: 0.15,
    prompt: 0.3,
    narrative: 0.6,
    architectural: 1.2,
  },
  ease: {
    luxury: [0.16, 1, 0.3, 1], // Custom cubic bezier
    enter: [0.0, 0.0, 0.2, 1],
    exit: [0.4, 0.0, 1, 1],
  }
};
```

---

### 3. Accessibility & `prefers-reduced-motion`

When a user enables `prefers-reduced-motion: reduce`:
1. All 3D camera auto-rotations and panning transitions instantly clamp to immediate teleportation (`camera.position.copy(target)`).
2. Continuous particle oscillations (Bakhoor smoke, golden dust) drop to a static, low-density snapshot.
3. UI modals and slide-over dossiers toggle with zero transition duration (`duration: 0`).
