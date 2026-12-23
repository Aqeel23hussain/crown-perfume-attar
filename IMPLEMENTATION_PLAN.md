# CROWN PERFUME & ATTAR — MASTER IMPLEMENTATION PLAN
**Document:** `IMPLEMENTATION_PLAN.md`  
**Date:** 2026-10-30  
**Status:** HISTORICAL PROPOSED EXECUTION BLUEPRINT — VERIFY AGAINST CURRENT SOURCE  
**Delivery Model:** Loop-Engineered Iterative Verification (Sprints S0 – S8)  

---

## 1. Roadmap & Sprint Overview

```mermaid
flowchart LR
    S0["S0: Foundations & Research (DONE)"] --> S1["S1: Design System & Tokens"]
    S1 --> S2["S2: Commerce Domain & Database"]
    S2 --> S3["S3: Storefront & Dual Checkout"]
    S3 --> S4["S4: 3D Virtual Boutique"]
    S4 --> S5["S5: Crown Agent v1 & HITL"]
    S5 --> S6["S6: WhatsApp Integration"]
    S6 --> S7["S7: Analytics & Growth Loop"]
    S7 --> S8["S8: Hardening & Cloudflare Release"]
```

---

## 2. Sprint-by-Sprint Execution Blueprint

### Sprint S0: Foundations, Architecture & Research Register (STATUS: COMPLETE)
- **Objective:** Forensic workspace inspection, licensing research, zero-fixed-cost boundary definition, and architectural decision records.
- **Deliverables:**
  - `RESEARCH_REGISTER.md` (licence compliance, component review, Three.js pipeline).
  - `ARCHITECTURE.md` (composable commerce, three feedback loops, day-one migration strategy).
  - `IMPLEMENTATION_PLAN.md` (canonical sprint backlog).
  - Antigravity persistent Agent Skills created in `.agents/skills/`.
- **Exit Verification:** All 10 mandated component libraries analyzed; zero GPL/AGPL dependencies; root Git commit established.

---

### Sprint S1: Monorepo Scaffold, Design System & Motion Tokens
- **Objective:** Scaffold the monorepo workspace, establish luxury Arabian visual tokens, and author reusable, accessible motion primitives.
- **Tasks:**
  1. Initialize monorepo structure (`apps/`, `packages/`, `database/`, `assets/`).
  2. Setup Next.js 15 App Router with React 19, TypeScript (strict), and Tailwind CSS v4 in `apps/storefront`.
  3. Author `packages/design-system` with Madina Sharif tokens:
     - Emerald: `#06231A`, `#0B3026`, `#144234`
     - Antique Gold: `#C5A059`, `#D4AF37`, `#996515`
     - Warm Ivory: `#FBF9F4`, `#F5F0E6`, `#EDE4D3`
     - Dark Walnut: `#1A120B`, `#2C1E14`, `#3E2C1E`
  4. Author `packages/motion-system` wrapping `motion` (MIT):
     - `MagneticButton`: Accessible magnetic hover physics with gold shimmer.
     - `LiquidGlassCard`: Backdrop blur, refraction borders, and subtle elevation.
     - `useReducedMotion`: Built-in media query hook enforcing instant snap for accessibility.
  5. Build interactive Component Catalog showcase page (`/design-system`) for browser inspection.
- **Acceptance Criteria & Test Evidence:**
  - TypeScript compilation passes with zero errors (`tsc --noEmit`).
  - Playwright visual snapshot at desktop (1440px), tablet (768px), and mobile (375px).
  - Lighthouse accessibility score ≥ 95; zero contrast failures on gold/emerald tokens.

---

### Sprint S2: Commerce Domain Core, Drizzle SQLite Schema & Seeding
- **Objective:** Build the pure TypeScript commerce domain, declarative Drizzle ORM schema, and seed the 6 signature Arabian fragrances.
- **Tasks:**
  1. Implement `packages/commerce-domain`:
     - Branded type `Paise` with strict arithmetic methods (add, multiply, discount, tax).
     - Product, Variant, Cart, and Order domain entities.
     - Repository interfaces (`IProductRepository`, `IOrderRepository`, `IInventoryRepository`).
  2. Implement `database/` with Drizzle ORM (SQLite / Cloudflare D1):
     - Tables: `products`, `variants`, `inventory_levels`, `orders`, `order_items`, `agent_tasks`, `agent_pending_approvals`, `analytics_events`.
     - Compound indexes on `slug`, `status`, `created_at`.
  3. Create seed script with 6 signature Crown fragrances:
     1. *Dehn Al Oudh Al-Maliki* (Pure aged Indian & Cambodian Oud)
     2. *Musk Tahara Al-Safwa* (Velvety white musk & lotus)
     3. *Ward Taifi Royal* (First-distillation Taif mountain rose)
     4. *Amber Al-Haramain* (Golden fossilized amber & frankincense)
     5. *Mukhallat Madina* (Royal blend of Oud, Rose, Saffron, Sandalwood)
     6. *Bakhoor Al-Rawdah* (Pure agarwood incense chips infused with attar oils)
  4. Unit test suite for Money calculations, stock reservations, and tax computations.
- **Acceptance Criteria & Test Evidence:**
  - 100% unit test pass rate on financial calculations (zero floating-point drift).
  - Database migration and seed scripts execute cleanly on local SQLite.

---

### Sprint S3: Customer Storefront & Dual Checkout (Online + WhatsApp)
- **Objective:** Deliver the luxury 2D e-commerce storefront, reactive cart engine, Indian pincode engine, and dual checkout pipeline.
- **Tasks:**
  1. Storefront homepage with cinematic hero, storytelling sections, and olfactory pyramids.
  2. Product Detail Page (PDP) with capacity selectors (3ml, 6ml, 12ml tola; 50ml spray) and sillage/longevity gauges.
  3. Shared cart drawer (Zustand) synchronized across sessions with slide-over physics.
  4. Pan-India shipping engine: Indian 6-digit PIN code validator with city/state auto-population.
  5. Dual Checkout:
     - **Razorpay / Cashfree Adapter:** Server-side order creation in integer paise; HMAC-SHA256 webhook signature verification with `crypto.timingSafeEqual`.
     - **WhatsApp Assisted Checkout:** Signed, tamper-proof payload generator creating `https://wa.me/` customer intent URLs.
- **Acceptance Criteria & Test Evidence:**
  - Full end-to-end checkout flow test in local sandbox.
  - Webhook forgery test: spoofed payload rejected with HTTP 401.

---

### Sprint S4: 3D Virtual Boutique & Shared Cart Synchronization
- **Objective:** Build the photorealistic, interactive 3D fragrance boutique in WebGL with seamless 2D store synchronization.
- **Tasks:**
  1. Implement Three.js canvas in `apps/virtual-boutique` using React Three Fiber and Drei.
  2. Procedural Madina Sharif architectural structure:
     - Grand Entrance with Mashrabiya lattice windows and marble floors.
     - Lit wall alcoves (Perfume Gallery).
     - Carved walnut counter (Attar Counter).
     - Golden pedestal (Royal Collection).
  3. Interactive 3D spatial product hotspots displaying product card overlays.
  4. Synchronize 3D hotspot "Add to Cart" directly with the shared 2D cart state without page reload.
  5. Tri-modal navigation: Free exploration (OrbitControls), Guided Cinematic Tour, and Quick Shopping Drawer.
  6. Automatic WebGL capability test with instant graceful fallback to the 2D interactive floorplan.
- **Acceptance Criteria & Test Evidence:**
  - Frame rate audit: ≥45 FPS on Intel Iris / integrated GPU; ≥60 FPS on dedicated GPU.
  - Adding item in 3D reflects immediately in the 2D cart drawer.
  - Total 3D geometry bundle < 250 KB (procedural + compressed).

---

### Sprint S5: Crown Agent v1 Core, 6 Specialists & HITL Approvals
- **Objective:** Deploy the guarded 24/7 business operations engine with strict typed tool calling and human-in-the-loop safety gates.
- **Tasks:**
  1. Author persistent task queue in SQLite (`agent_tasks`) with exponential backoff, dead-letter classification, and idempotency keys.
  2. Implement the 6 logical specialists in `packages/agent-core`:
     - *Customer Concierge:* Scent recommendation engine matching user notes preference.
     - *Order Monitor:* Real-time fulfillment tracking and dispatch alert generation.
     - *Inventory Watcher:* Stock velocity forecasting and reorder threshold alerts.
     - *Growth Analyst:* Conversion rate calculations and 2D vs 3D revenue split.
     - *Campaign Planner:* Drafts seasonal promotional proposals (draft only).
     - *Security Auditor:* Scans for suspicious payment velocities and failed webhooks.
  3. Implement Human-in-the-Loop (HITL) approval barrier:
     - Zero direct SQL capability.
     - Write requests for refunds, price adjustments, or mass broadcasts stored in `agent_pending_approvals`.
     - Owner dashboard (`apps/admin`) with 1-click cryptographic approve/reject actions.
- **Acceptance Criteria & Test Evidence:**
  - Automated injection test: Agent refuses unauthorized discount or refund request.
  - Task queue retry and dead-letter test passes.

---

### Sprint S6: WhatsApp Customer Handoff & Owner Incident Notifications
- **Objective:** Connect official customer WhatsApp ordering handoff and real-time owner operations alerts.
- **Tasks:**
  1. Implement structured `wa.me` message formatting with order summary, customer reference ID, and signature.
  2. Optional Meta Cloud API webhook receiver for verified automated customer updates.
  3. Owner notification dispatcher: Outbound alerts for high-value orders (≥₹5,000), low stock alerts, and security incidents.
- **Acceptance Criteria & Test Evidence:**
  - URL schema verification test for WhatsApp handoff.
  - Zero unofficial WhatsApp Web scraping dependencies.

---

### Sprint S7: First-Party Privacy Analytics & Growth Advisor
- **Objective:** Implement privacy-preserving edge analytics and the automated business advisor report generator.
- **Tasks:**
  1. Author privacy-conscious edge event logger in `packages/analytics` (anonymous session tokens, zero third-party cookies).
  2. Funnel tracking: `boutique_entry` → `hotspot_click` → `add_to_cart_3d` vs `add_to_cart_2d` → `checkout_start` → `order_paid`.
  3. Implement automated Business Advisor reporting engine following the canonical schema:
     `Observation → Evidence → Hypothesis → Recommended Action → Success Metric → Review Date`.
- **Acceptance Criteria & Test Evidence:**
  - Reconciled metrics report test verifying calculations against synthetic order data.
  - Zero PII exposed in analytics tables.

---

### Sprint S8: Production Hardening, Security Audit & Cloudflare Deployment
- **Objective:** Comprehensive security hardening, disaster recovery testing, and Cloudflare Pages / Workers deployment preparation.
- **Tasks:**
  1. Security audit: CSP headers, OWASP Top 10 validation, rate limiting on API endpoints.
  2. Disaster recovery testing: Database backup extraction and point-in-time restoration.
  3. Cloudflare Pages build verification with `@cloudflare/next-on-pages` or standalone Cloudflare Worker adapter.
  4. Author operational runbooks (`docs/RUNBOOK.md`) covering database migrations, rollback procedures, and secret rotation.
- **Acceptance Criteria & Test Evidence:**
  - End-to-end clean production build.
  - Zero security vulnerabilities in `npm audit`.
  - Deployment bundle fits within Cloudflare free-tier quotas.

---

## 3. Definition of Done (DoD) for Every Sprint

A feature or sprint is strictly **NOT COMPLETE** until all eight gates pass:
1. **Code Exists:** Clean, formatted TypeScript code adhering to repository architecture.
2. **Dependencies & Licences Documented:** Every new package verified against `RESEARCH_REGISTER.md`.
3. **Tests Pass:** 100% pass rate on unit, integration, and contract tests.
4. **Desktop Browser Inspected:** Verified in desktop viewport (1440px) with screenshots.
5. **Mobile Browser Inspected:** Verified in mobile viewport (375px) with screenshots.
6. **Accessibility Passed:** WCAG 2.2 AA compliant with zero keyboard traps and full reduced-motion support.
7. **Security Reviewed:** Zero untrusted input execution, zero PII leaks, and strict signature verification.
8. **Rollback Path Documented:** Clear git commit and migration rollback instructions provided.

---

## 4. Antigravity Agent Roles & Worktree Governance

To prevent parallel agents from creating merge conflicts, each role operates within explicit file boundaries:

| Agent Role | Primary Focus | Strict File Ownership Boundaries |
|---|---|---|
| **Lead Architect** | Overall system coherence, code review, merge integration | `ARCHITECTURE.md`, `IMPLEMENTATION_PLAN.md`, root configs |
| **Research & Licence Agent** | Open-source vetting, licence audits, component inspection | `RESEARCH_REGISTER.md`, `THIRD_PARTY_NOTICES.md` |
| **Frontend Agent** | Customer storefront, Next.js pages, responsive layouts | `apps/storefront/`, `packages/design-system/` |
| **Motion Agent** | Micro-interactions, spring physics, reduced-motion fallbacks | `packages/motion-system/` |
| **3D Agent** | WebGL canvas, shaders, Three.js procedural boutique, hotspots | `apps/virtual-boutique/`, `assets/3d-models/` |
| **Backend & Commerce Agent** | Integer paise math, checkout, database, payment webhooks | `packages/commerce-domain/`, `apps/api/`, `database/` |
| **Agent Engineer** | Crown Agent v1, policies, task queue, HITL approvals | `packages/agent-core/`, `packages/agent-tools/`, `apps/admin/` |
| **QA & Security Agent** | Independent testing, vulnerability challenges, browser inspection | `tests/`, `docs/ACCEPTANCE_TESTS.md`, `SECURITY.md` |

