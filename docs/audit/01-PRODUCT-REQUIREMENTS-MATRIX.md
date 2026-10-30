# CROWN PERFUME & ATTAR — PRODUCT REQUIREMENTS MATRIX (PRM)
**Date:** 2026-10-30  
**Status:** APPROVED FOR PHASE 0  
**Classification:** Canonical Engineering Requirements  

---

## 1. Traceability Matrix: Primary Business Requirements

| Req # | Requirement Name | Description & Functional Scope | Acceptance Criteria | Target Phase |
|---|---|---|---|---|
| **PBR-01** | **Premium Arabian Identity** | Visual identity inspired by traditional heritage shops & architecture of Madina Sharif. Deep emerald (`#06231A`), warm ivory (`#FBF9F4`), antique gold (`#C5A059`), dark walnut (`#1A120B`). Mashrabiya patterns, refined serif typography, olfactory note triangles. | 100% brand consistency across 2D/3D; WCAG AA contrast compliance (≥4.5:1 for body text, ≥3.0:1 for large headings); zero generic or template appearance. | Phase 3 |
| **PBR-02** | **Photorealistic 3D Boutique** | Interactive virtual fragrance boutique featuring 4 physical zones: 1) Grand Entrance, 2) Perfume Gallery, 3) Attar Counter, 4) Royal Collection. | WebGL2 render pipeline, 60fps on modern desktop/mobile; PBR materials with gold reflections and glass refraction; full interaction hotspot system. | Phase 5 |
| **PBR-03** | **Hybrid Navigation** | Tri-modal navigation: 1) Free exploration (WASD/touch orbit), 2) Guided cinematic tour (curated waypoints), 3) Instant quick shopping drawer. | Smooth camera lerping; zero motion sickness; quick-drawer accessible within 1 tap from anywhere in 3D scene. | Phase 5 |
| **PBR-04** | **Conventional 2D Storefront** | Full-featured luxury e-commerce storefront: category filtering, faceted search, variant selectors, olfactory pyramids, rich reviews. | SSR/SSG initial page load < 1.2s; LCP < 2.0s; CLS < 0.05; complete keyboard navigability. | Phase 4 |
| **PBR-05** | **Unified Commerce Core** | Single shared database for products, variants, stock, user carts, and checkout across both 2D and 3D views. | Adding an item to cart in 3D immediately reflects in 2D cart drawer without page refresh; stock decrements atomically upon paid order. | Phase 4, 5 |
| **PBR-06** | **Dual Checkout (Online + WhatsApp)** | 1) Online payment gateway (Razorpay / Cashfree) with integer paise. 2) WhatsApp-assisted ordering with tamper-proof signed payload link. | Server-authoritative totals; HMAC-SHA256 signature verification for webhooks; idempotent payment confirmation. | Phase 4 |
| **PBR-07** | **Pan-India Shipping** | Domestic Indian shipping engine: pincode lookup, delivery estimate calculation, weight-tiered shipping fees in integer paise. | Fast pincode lookup (<50ms); Shiprocket/Delhivery adapter interface; tracking state machine (Placed → Confirmed → Dispatched → In Transit → Delivered). | Phase 4 |
| **PBR-08** | **Omnichannel Support** | Concierge live chat widget with automated fragrance consultation and direct WhatsApp escalation handoff. | Context-preserving handoff with cart summary and fragrance preference profile passed to support. | Phase 6 |
| **PBR-09** | **Crown Agent v1** | 6 guarded autonomous specialists: Concierge, Order Monitor, Inventory Watcher, Growth Analyst, Campaign Planner, Security Auditor. | Zero unauthorized database writes; deterministic state machine; human-in-the-loop (HITL) approval required for refunds, price changes, and mass marketing. | Phase 6 |
| **PBR-10** | **Luxury Motion System** | Refined micro-interactions, magnetic buttons, liquid glass refraction, ambient particle illumination, scroll-choreographed reveals. | Full `prefers-reduced-motion` compliance; zero layout thrashing; 60fps animations; graceful touch mobile fallbacks. | Phase 3 |
| **PBR-11** | **Zero-Fixed-Cost Infrastructure** | Deployable entirely within legitimate perpetual free tiers of Cloudflare (Pages, Workers, D1, R2) and open-source tooling. | Total fixed monthly hosting cost = ₹0.00 INR; no paywalled services; vendor-portable architecture. | Phase 2, 10 |

---

## 2. Hard Constraints Matrix

| Constraint Code | Directive Rule | Technical Enforcement Mechanism | Verification Method |
|---|---|---|---|
| **HC-01** | **Approved Open-Source Licences Only** | Whitelist: MIT, Apache-2.0, BSD-2/3-Clause, ISC. Zero GPL/AGPL dependencies. | Automated npm licence audit script in CI pipeline. |
| **HC-02** | **Zero Unapproved Paid Services** | No paid APIs, premium component subscriptions, or recurring cloud compute charges without written owner sign-off. | Cost register audit; hard billing caps; strictly free-tier compatible APIs. |
| **HC-03** | **No Unofficial WhatsApp Automation** | No Puppeteer/Playwright headless WhatsApp Web scraping. | Official `wa.me` customer-intent URI schemas and Meta Cloud API webhooks only. |
| **HC-04** | **No Unrestricted DB Access for AI** | Crown Agent cannot execute arbitrary SQL queries (`DROP`, `DELETE`, `UPDATE`). | Strictly typed tool contracts with validated Zod schemas and least-privilege SQLite prepared statements. |
| **HC-05** | **No Autonomous Financial Mutation** | AI agents cannot autonomously issue refunds, change product prices, or alter payment statuses. | Dual-key owner approval mechanism with cryptographically verified action tokens. |
| **HC-06** | **Integer Paise Financial Calculations** | All monetary calculations in database, backend, and cart state must use integer paise (`1 INR = 100 paise`). | TypeScript branded types (`type Paise = number & { __brand: 'paise' }`); zero floating-point arithmetic. |
| **HC-07** | **No Secrets in Source Control** | API keys, webhook signing secrets, and database tokens must never be committed to Git. | `.gitignore` enforcement + pre-commit secret scanning hooks. |
| **HC-08** | **No Fake Product Imagery** | All visual assets must accurately represent the luxury Arabian fragrance products and bottle aesthetics. | Controlled asset pipeline with authentic botanical and architectural textures. |
| **HC-09** | **Independent Portability** | Business logic must not be coupled to proprietary vendor APIs. | Domain entities and use-cases isolated behind abstract interfaces (Hexagonal Architecture). |

---

## 3. Non-Functional Specifications (NFRs)

### Performance (Core Web Vitals)
- **Largest Contentful Paint (LCP):** < 2.0s on 4G networks.
- **Cumulative Layout Shift (CLS):** < 0.05.
- **First Input Delay / Interaction to Next Paint (INP):** < 150ms.
- **3D Frame Budget:** Stable 60 FPS on standard desktop (Intel Iris / RTX / Apple Silicon); stable 30–60 FPS on mobile GPUs.

### Security & Compliance
- **OWASP Top 10 Protections:** Strict CSP headers, parameterized SQL queries, sanitized inputs, CSRF protection on mutation routes.
- **Payment Security:** Gateway webhook signatures verified via HMAC-SHA256 with timing-safe comparison (`crypto.timingSafeEqual`).
- **Data Privacy:** Zero invasive third-party tracking scripts; zero PII exposure to external LLMs.

### Accessibility (WCAG 2.2 AA)
- Full keyboard focus navigation with high-visibility luxury gold focus rings (`focus-visible:ring-2 focus-visible:ring-gold-500`).
- Screen reader ARIA roles (`role="dialog"`, `role="region"`, `aria-live="polite"`).
- Universal support for `prefers-reduced-motion: reduce`.

