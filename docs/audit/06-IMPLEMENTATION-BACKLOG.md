# CROWN PERFUME & ATTAR — PRIORITISED IMPLEMENTATION BACKLOG
**Date:** 2026-10-30  
**Status:** ACTIVE MILESTONE SCHEDULE  
**Delivery Model:** Loop-Engineered Iterative Verification  

---

## Milestone Roadmap Overview

```mermaid
flowchart LR
    M0["M0: Discovery & Audit"] --> M1["M1: Scaffold & Contracts"]
    M1 --> M2["M2: Design & Motion"]
    M2 --> M3["M3: Commerce Core"]
    M3 --> M4["M4: 3D Boutique"]
    M4 --> M5["M5: Crown Agent v1"]
    M5 --> M6["M6: Analytics & Growth"]
    M6 --> M7["M7: Verification & Deploy"]
```

---

## Detailed Milestone Backlog

### Milestone 0: Discovery, Auditing & Architecture Foundation (Current)
- [x] Forensic repository and host environment inspection (`00-REPOSITORY-AUDIT.md`).
- [x] Product Requirements Matrix with Hard Constraints (`01-PRODUCT-REQUIREMENTS-MATRIX.md`).
- [x] Architectural Decision Records for Edge & Three.js stack (`02-ARCHITECTURE-DECISION-RECORDS.md`).
- [x] Dependency & Licence Register with open-source audit (`03-DEPENDENCY-AND-LICENCE-REGISTER.md`).
- [x] Zero-fixed-cost financial register in INR (`04-COST-REGISTER-INR.md`).
- [x] Operational and technical Risk Register (`05-RISK-REGISTER.md`).
- [x] Open-source component research register (`07-OPEN-SOURCE-RESEARCH.md`).
- [x] Milestone 0 acceptance and baseline sign-off.

---

### Milestone 1: Clean Architecture Foundation & Project Scaffolding
- [ ] Initialize Git repository with branch `main` and production `.gitignore`.
- [ ] Scaffold Next.js 15 (App Router) + React 19 + TypeScript in strict mode.
- [ ] Configure Tailwind CSS v4 with luxury Arabian custom properties (`emerald`, `gold`, `ivory`, `walnut`).
- [ ] Establish Clean Architecture folder structure:
  - `src/domain`: Pure TypeScript entities, value objects (Money in paise), and repository interfaces.
  - `src/application`: Use-case interactors (Cart, Order, Inventory, Recommendation).
  - `src/infrastructure`: SQLite / Cloudflare D1 persistence, Drizzle schema, payment gateway adapters.
  - `src/presentation`: React components, 3D Canvas, pages, API route handlers.
- [ ] Configure Drizzle ORM schema for products, variants, orders, order items, inventory logs, and agent task queue.
- [ ] Create seed data script for the 6 signature Crown fragrances with authentic olfactory pyramids.
- [ ] Verification: Build succeeds with 0 errors; TypeScript typecheck passes; unit tests verify domain Money value object.

---

### Milestone 2: Luxury Design System & Motion Framework
- [ ] Install and configure Motion for React (`motion` / Framer Motion v12) with full `prefers-reduced-motion` compliance.
- [ ] Implement luxury typography scale (Cormorant Garamond serif + Montserrat clean sans).
- [ ] Build reusable UI primitives:
  - `LuxuryButton`: Magnetic hover effect, gold border shimmer, accessible focus state.
  - `LiquidGlassCard`: Dynamic refraction, optical blur, subtle emerald/gold edge glow.
  - `FragrancePyramid`: Interactive Top / Heart / Base accord visualization with sensory descriptions.
  - `Badge` & `Tag`: Handcrafted Arabian calligraphy accents and luxury metal finishes.
  - `AnimatedCounter`: Smooth integer paise and price reveal animations.
- [ ] Verification: Responsive cross-device tests (375px, 768px, 1280px); keyboard accessibility navigation verification; zero layout shift.

---

### Milestone 3: Unified Commerce Engine (2D Storefront & Dual Checkout)
- [ ] Build 2D Luxury Storefront:
  - Category selector (Pure Dehn Al Oudh, Musk, Taif Rose, Royal Mukhallat, Bakhoor).
  - Faceted olfactory filtering (Woody, Floral, Musky, Spicy, Amber).
  - Product Detail Page (PDP) with high-definition bottle gallery, size selector (3ml, 6ml, 12ml, 50ml), and longevity/sillage gauges.
- [ ] Build Reactive Cart Engine (Zustand):
  - Shared reactive state synchronized in `localStorage`.
  - Slide-over luxury cart drawer with animated item additions, quantity modification, and free shipping progress bar.
- [ ] Build Dual Checkout Pipeline:
  - **Pan-India Shipping Module:** 6-digit Indian PIN code validator with city/state auto-population and serviceability check.
  - **Online Gateway Integration:** Razorpay / Cashfree order creation with server-side integer paise calculation and HMAC-SHA256 webhook verification.
  - **WhatsApp Assisted Order:** Tamper-proof, signed order generator creating a structured `wa.me` customer message with order summary and unique reference ID.
- [ ] Verification: End-to-end cart-to-checkout automated test; integer paise math verification; signature forgery rejection test.

---

### Milestone 4: Interactive 3D Virtual Boutique
- [ ] Setup Three.js WebGL canvas via `@react-three/fiber` and `@react-three/drei`.
- [ ] Implement 4 architectural boutique zones:
  1. **Grand Entrance:** Mashrabiya arched doorway, marble floor reflections, warm ambient lantern lighting.
  2. **Perfume Gallery:** Wall niches displaying signature Eau de Parfum glass flacons with dynamic refractions.
  3. **Attar Counter:** Traditional wooden carved counter with crystal vials, velvet presentation trays, and testing strips.
  4. **Royal Collection:** Elevated central pedestal with golden spotlight and rotating flagship Oudh crystal decanter.
- [ ] Implement Tri-Modal Hybrid Navigation:
  - Free exploration (smooth OrbitControls / pointer-drag on mobile).
  - Guided Cinematic Tour (curated camera transitions lerping between waypoints).
  - Quick-Shopping Shortcuts (1-click focus directly on any product zone).
- [ ] Interactive Hotspot System:
  - 3D spatial HTML pins attached to each product model displaying product title, notes summary, and price in INR.
  - "Inspect & Add to Cart" action directly from 3D hotspot, instantaneously updating 2D cart drawer without leaving the scene.
- [ ] Performance & Fallback Optimization:
  - Automated GPU benchmark on mount; progressive texture loading; graceful degradation to 2D interactive floorplan on low-spec devices.
- [ ] Verification: Frame rate audit (>45 FPS target); memory leak checks; hotspot click accuracy tests.

---

### Milestone 5: Crown Agent v1 (Autonomous Operations Engine)
- [ ] Build Persistent Task Queue in SQLite (`agent_tasks`) with retry backoff, dead-letter classification, and idempotency keys.
- [ ] Implement 6 Autonomous Specialist Agents:
  1. **Customer Concierge:** Personalized fragrance recommendations based on user notes preference (e.g. "I love woody sweet scents with sandalwood").
  2. **Order Monitor:** Real-time tracking of order fulfillment, payment confirmations, and delayed dispatch detection.
  3. **Inventory Watcher:** Stock reorder alerts, low-stock threshold triggers, and velocity forecasting.
  4. **Growth Analyst:** Conversion rate calculations, 2D vs 3D revenue split, and cart abandonment alerts.
  5. **Campaign Planner:** Seasonal Arabian fragrance campaign ideation (Ramadan, Eid, Wedding Season).
  6. **Security Auditor:** Rapid scanner detecting suspicious payment velocity, repeated failed webhooks, or tampering attempts.
- [ ] Implement Cryptographic Human-in-the-Loop (HITL) Gate:
  - Write-restricted sandbox: Zero direct SQL.
  - Any financial mutation (refunds, coupon discounts >15%, price changes) stored in `agent_pending_approvals`.
  - Secure Admin Dashboard interface for owner 1-click approve/reject.
- [ ] Verification: Task queue retry test; prompt injection evasion test; HITL approval enforcement test.

---

### Milestone 6: First-Party Analytics & Growth Advisor
- [ ] Implement privacy-preserving edge event logger (anonymous session token, zero third-party cookies).
- [ ] Track full e-commerce conversion funnel:
  - `impression` → `boutique_entry` → `hotspot_click` → `add_to_cart_3d` vs `add_to_cart_2d` → `checkout_start` → `order_paid`.
- [ ] Build Automated Business Advisor Report Generator:
  - Generates structured operational insights following the canonical format:  
    `Observation → Evidence → Hypothesis → Recommended Action → Success Metric → Review Date`.
- [ ] Verification: Data aggregation test; report generation format validation.

---

### Milestone 7: Loop-Engineered Verification & Deployment Readiness
- [ ] Run full test suite: Typecheck (`tsc`), Lint (`eslint`), Unit tests (`vitest`), and E2E browser tests (`playwright`).
- [ ] Conduct comprehensive security audit (OWASP, CSP headers, rate-limiting, timing attacks).
- [ ] Generate Cloudflare Pages / Workers deployment bundle.
- [ ] Prepare operational runbooks: Database backup procedure, disaster recovery, secret rotation, and deployment rollback steps.
- [ ] Final milestone delivery sign-off.

