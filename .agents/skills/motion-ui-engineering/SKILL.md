---
name: motion-ui-engineering
description: Build accessible, performant, and luxury motion systems for Crown Perfume & Attar.
---

# Motion UI Engineering Skill

## Purpose & Scope
This skill defines the technical standards, choreography rules, and accessibility constraints for animations, transitions, and micro-interactions across Crown Perfume & Attar.

## Core Motion Principles
1. **Meaningful & Subservient:** Animation must guide user attention and communicate state (e.g., adding to cart, loading stock, opening drawer). It must never delay or impede shopping actions.
2. **Hardware Acceleration:** Only animate compositor properties: `transform` (translate3d, scale3d, rotate3d) and `opacity`. Never animate layout properties (`width`, `height`, `padding`, `margin`, `top`, `left`).
3. **Strict Accessibility (WCAG 2.2 AA):** Every animated component must integrate `useReducedMotion()`. When a user requests reduced motion (`prefers-reduced-motion: reduce`), all springs, delays, and transitions must immediately resolve to their final state (`duration: 0`).
4. **Mobile Fallback:** Heavy continuous particle canvas loops or 3D blur effects must be throttled or paused on mobile devices or when battery saver is detected.

## Approved Animation Stack
- **Primary Engine:** `motion` (Framer Motion v12 / Motion for React) under MIT licence.
- **CSS Transitions:** Standard hardware-accelerated CSS keyframes for ambient loops and pulse indicators.
- **Prohibited:** Proprietary commercial GSAP Club plugins.

