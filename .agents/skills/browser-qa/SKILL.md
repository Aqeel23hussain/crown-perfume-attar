---
name: browser-qa
description: Inspect actual browser behavior, responsive viewports, and visual regression screenshots for Crown Perfume & Attar.
---

# Browser QA & Visual Inspection Skill

## Purpose & Scope
This skill defines the multi-viewport browser testing, visual inspection, and accessibility evaluation process required before accepting any frontend or 3D feature.

## Verification Checklist
1. **Multi-Viewport Visual Inspection:**
   - **Desktop:** 1440×900 px (Primary luxury shopping experience).
   - **Tablet:** 768×1024 px (Responsive grid, collapsed navigation).
   - **Mobile:** 375×812 px (Touch targets ≥44×44px, zero horizontal scrolling, bottom-sheet cart drawer).
2. **WebGL Performance Inspection:**
   - Frame rate monitored during 3D boutique camera rotation.
   - Target: ≥45 FPS on standard hardware.
   - Graceful fallback: If WebGL fails or FPS < 25, verify that the 2D floorplan engages smoothly.
3. **Accessibility Audits:**
   - Verify keyboard tab navigation across all interactive elements with visible gold focus rings.
   - Verify screen reader announcements for cart drawer additions (`aria-live="polite"`).
   - Verify `prefers-reduced-motion` compliance.
4. **Evidence Capture:**
   - Document actual test execution output, browser screenshots, and console logs. A feature is not done until visual evidence is recorded.

