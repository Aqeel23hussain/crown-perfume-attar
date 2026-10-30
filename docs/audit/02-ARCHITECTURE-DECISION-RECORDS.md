# CROWN PERFUME & ATTAR — ARCHITECTURE DECISION RECORDS (ADR)
**Date:** 2026-10-30  
**Status:** ACCEPTED  
**Scope:** Canonical Engineering Decisions  

---

## ADR-001: Web Framework & Edge Runtime Portability
- **Status:** ACCEPTED
- **Context:** The application requires high-performance server-side rendering (SSR), static site generation (SSG) for luxury product SEO, dynamic API endpoints for checkout, and deployment capability to zero-fixed-cost edge hosting (Cloudflare Pages / Workers).
- **Decision:** Adopt **Next.js 15 (App Router)** with **React 19** and **TypeScript** in strict mode. Abstract all data access behind a domain repository layer (`IProductRepository`, `IOrderRepository`, `ICartRepository`). Use `@cloudflare/next-on-pages` or standalone Cloudflare Worker adapters for deployment.
- **Consequences:** 
  - *Positive:* World-class developer experience, optimized image pipeline, edge compilation, zero lock-in to proprietary cloud APIs.
  - *Negative:* Edge runtime imposes a 128MB RAM and 10ms CPU limit per invocation. Addressed by offloading heavy 3D rendering to client WebGL and keeping API handlers lean (<5ms execution).

---

## ADR-002: Luxury Design System & Styling Architecture
- **Status:** ACCEPTED
- **Context:** Crown Perfume requires an evocative, regal Arabian aesthetic (Madina Sharif architectural motifs, deep emerald `#06231A`, warm ivory `#FBF9F4`, antique gold `#C5A059`, dark walnut `#1A120B`) with high responsiveness and WCAG AA accessibility.
- **Decision:** Utilize **Tailwind CSS v4** combined with unstyled **Radix UI** primitives and custom CSS custom properties (CSS variables). Adopt the "Liquid Glass" and "Feature-Rich Luxury Showcase" patterns established in our UI/UX intelligence research.
- **Consequences:**
  - *Positive:* Zero runtime CSS-in-JS overhead; atomic styling minimizes stylesheet size; complete keyboard accessibility out-of-the-box via Radix UI.
  - *Negative:* Requires disciplined naming conventions for custom color scales (`emerald-950`, `gold-500`, `ivory-50`).

---

## ADR-003: Motion & Animation Engine
- **Status:** ACCEPTED
- **Context:** Requirement PBR-10 mandates premium motion graphics, magnetic buttons, scroll choreography, and micro-interactions while obeying Hard Constraint HC-01 (permissive licenses only, no paid plugins).
- **Decision:** Use **Motion for React (`motion` / Framer Motion v12)** (MIT License) as the primary animation engine, complemented by lightweight CSS hardware-accelerated transforms. Explicitly **REJECT GSAP Club GreenSock plugins** due to proprietary paid licensing restrictions.
- **Consequences:**
  - *Positive:* 100% MIT license compliance; native React integration; built-in `useReducedMotion()` support for full accessibility compliance.
  - *Negative:* Complex SVG morphing must be handled via CSS paths or Motion path interpolations rather than GSAP MorphSVG.

---

## ADR-004: 3D Virtual Boutique Architecture
- **Status:** ACCEPTED
- **Context:** The boutique must render an authentic 3D environment with 4 distinct zones (Entrance, Perfume Gallery, Attar Counter, Royal Collection) with interactive product hotspots, while never blocking shopping usability or failing on low-end devices.
- **Decision:** Build the 3D boutique using **Three.js** with **React Three Fiber (`@react-three/fiber`)** and **`@react-three/drei`** (all MIT). Implement:
  1. Procedural architectural geometry with PBR metallic-roughness materials and compressed textures.
  2. Progressive Level of Detail (LOD) and texture mipmapping.
  3. Dynamic WebGL capability detection: If WebGL is unavailable or FPS drops below 25, automatically prompt the user to switch to the lightweight 2D interactive floorplan.
  4. Non-blocking decoupled loading: The 2D store and checkout remain interactive immediately regardless of 3D asset streaming status.
- **Consequences:**
  - *Positive:* Immersive experience without external runtime fees; shared reactive state with 2D store via Zustand.
  - *Negative:* 3D assets require strict budget management (total scene bundle < 8MB compressed).

---

## ADR-005: Persistence & Edge Database
- **Status:** ACCEPTED
- **Context:** Zero-fixed-cost requirement necessitates using Cloudflare D1 (Serverless SQLite), which provides 5,000,000 row reads/day and 100,000 row writes/day free.
- **Decision:** Use **Drizzle ORM** (Apache-2.0) targeting SQLite / Cloudflare D1. Model all tables with compound indexes on frequently filtered columns (`slug`, `category`, `status`, `created_at`). Domain logic accesses persistence through repository interfaces to permit switching to PostgreSQL / Supabase / Turso if needed.
- **Consequences:**
  - *Positive:* Zero monthly cost; sub-15ms edge read latencies across India; automated, type-safe migrations.
  - *Negative:* D1 writes are single-region serialized. Given e-commerce scale (<1,000 orders/day initially), 100k daily write allowance is more than 100x required capacity.

---

## ADR-006: Asset Storage & Content Delivery
- **Status:** ACCEPTED
- **Context:** High-resolution product photography and 3D GLB models must be served globally with zero egress bandwidth charges.
- **Decision:** Static website assets (<25MB) are deployed on **Cloudflare Pages CDN**. Large 3D models and high-res bottle photography are hosted on **Cloudflare R2** (S3-compatible, 10GB free storage, zero egress fees).
- **Consequences:**
  - *Positive:* 100% free egress bandwidth; no bandwidth bills even during traffic spikes.
  - *Negative:* R2 requires configured custom domain or Worker proxy for public distribution.

---

## ADR-007: Commerce Engine & Integer Paise Financial Invariance
- **Status:** ACCEPTED
- **Context:** Currency rounding errors, floating-point vulnerabilities, and client-side price tampering are fatal flaws in e-commerce.
- **Decision:** All monetary values in Crown are stored and computed exclusively as **integer paise** (`1 INR = 100 paise`). All discounts, taxes, and shipping fees are calculated on the server. Client-submitted prices are ignored. Dual payment checkout:
  1. **Razorpay / Cashfree Gateway:** Webhook events verified using HMAC-SHA256 with timing-safe comparisons and idempotent event processing.
  2. **WhatsApp Assisted Checkout:** Signed, base64-encoded cart payload with HMAC hash to prevent order tampering via URL manipulation.
- **Consequences:**
  - *Positive:* Mathematical precision guaranteed; zero floating point drift; tamper-proof order lifecycle.
  - *Negative:* UI presentation layer must format integer paise to display strings (e.g., `149900` → `₹1,499.00`).

---

## ADR-008: AI Agent Guardrail Architecture (Crown Agent v1)
- **Status:** ACCEPTED
- **Context:** Crown Agent v1 provides 24/7 autonomous operations (Concierge, Order Monitor, Inventory Watcher, Growth Analyst, Campaign Planner, Security Auditor) but must never leak customer PII, corrupt data, or issue unauthorized refunds/price cuts.
- **Decision:** Architect Crown Agent with:
  1. **Strictly Typed Tool Contracts:** Every tool is defined with a Zod schema. LLMs generate JSON tool calls; code validates and executes them.
  2. **Zero Arbitrary SQL:** The agent has zero direct SQL execution capability. It can only call designated read-only or staged-write tools.
  3. **Human-in-the-Loop (HITL) Approval Barrier:** Any action categorized as financial mutation (refunds, coupon generation >15%, price changes, broadcast marketing) is written to a persistent `agent_pending_approvals` queue and requires explicit cryptographic admin confirmation.
  4. **Persistent Task Queue:** SQLite-backed queue with exponential backoff, dead-letter classification, and idempotency keys.
- **Consequences:**
  - *Positive:* Complete immunity to prompt injection financial exploits; enterprise-grade operational auditability.
  - *Negative:* Admin intervention required for high-risk actions (intended security feature).

---

## ADR-009: Privacy-Preserving Analytics & Growth Advisor
- **Status:** ACCEPTED
- **Context:** Business intelligence requires tracking conversion, cart abandonment, and 2D vs 3D boutique engagement without relying on paid tracking tools (Mixpanel, GA4) or violating customer privacy.
- **Decision:** Implement a **first-party edge event logging pipeline** into Cloudflare D1. Anonymous session IDs (rotated daily) record funnel checkpoints (`view_boutique`, `interact_hotspot`, `add_to_cart_3d`, `add_to_cart_2d`, `checkout_started`, `order_completed`). The Growth Advisor computes deterministic metrics and outputs structured reports following the format:  
  `Observation → Evidence → Hypothesis → Recommended Action → Success Metric → Review Date`.
- **Consequences:**
  - *Positive:* Zero monthly cost; GDPR/DPDP Act compliant; 100% first-party data ownership.
  - *Negative:* Database writes must be batched to respect D1 free-tier write allowances.

