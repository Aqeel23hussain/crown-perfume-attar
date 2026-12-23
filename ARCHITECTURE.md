# CROWN PERFUME & ATTAR — SYSTEM ARCHITECTURE & GOVERNANCE
**Document:** `ARCHITECTURE.md`  
**Date:** 2026-10-30  
**Status:** PROPOSED TARGET ARCHITECTURE — NOT AN IMPLEMENTED SYSTEM  
**Architect:** Lead Autonomous Engineering Architect  

---

## 1. Architectural Philosophy: Composable Commerce with Three Loops

Crown Perfume & Attar is engineered not as a static monolithic template, but as a **Composable Commerce Platform** driven by three continuously improving feedback loops:

```mermaid
flowchart TD
    subgraph LoopA["LOOP A: Development & Quality Loop"]
        D1["Discover & Plan"] --> D2["Implement Feature"]
        D2 --> D3["Automated Tests (Type, Unit, E2E)"]
        D3 --> D4["Browser & Mobile Screenshot Inspection"]
        D4 --> D5{"Criteria Met?"}
        D5 -- No --> D6["Critique & Repair (Max 3 Tries)"]
        D6 --> D3
        D5 -- Yes --> D7["Verified Milestone Release"]
    end

    subgraph LoopB["LOOP B: 24/7 Business Operations Loop"]
        B1["Incoming Event (Order / Payment / Stock)"] --> B2["Validate Signature & Idempotency Key"]
        B2 --> B3["Classify against Deterministic Policy"]
        B3 --> B4{"Risk Level?"}
        B4 -- Low Risk --> B5["Execute Permitted Tool"]
        B4 -- Financial Mutation --> B6["Create Pending HITL Approval Token"]
        B5 --> B7["Append to Immutable Audit Trail"]
        B6 --> B8["Push Owner Alert (WhatsApp / Dashboard)"]
        B7 --> B9["Event Accounted For"]
    end

    subgraph LoopC["LOOP C: Growth & Intelligence Loop"]
        C1["Collect Privacy-Conscious Storefront Events"] --> C2["Reconcile Funnel (2D vs 3D, Margin, Returns)"]
        C2 --> C3["Detect Statistical Anomalies / Friction"]
        C3 --> C4["Generate Structured Action Blueprint"]
        C4 --> C5["Observation -> Evidence -> Hypothesis -> Action"]
        C5 --> C6["Owner Signs Off Experiment"]
        C6 --> C7["Measure Delta Against Baseline"]
    end
```

---

## 2. Monorepo Structure & File Ownership

The codebase is organized as a unified monorepo to guarantee that business invariants (prices in paise, catalogue records, validation schemas) are defined in one authoritative package and consumed across all applications:

```
crown-perfume/
├── apps/
│   ├── storefront/             # Next.js 15 customer web application (SSR / SSG)
│   ├── virtual-boutique/       # React Three Fiber 3D interactive boutique canvas
│   ├── admin/                  # Owner operations & HITL approval dashboard
│   └── api/                    # Cloudflare Worker / edge API route handlers
│
├── packages/
│   ├── design-system/          # Shared luxury theme tokens, Radix UI & components
│   ├── motion-system/          # Motion choreography, spring presets, reduced-motion hooks
│   ├── commerce-domain/        # Pure domain entities: Money, Product, Cart, Order, Inventory
│   ├── agent-core/             # Deterministic policies, state machine & orchestration
│   ├── agent-tools/            # Allowlisted, Zod-typed tool contracts (Zero SQL)
│   ├── analytics/              # First-party privacy event definitions & metric math
│   ├── contracts/              # Zod schemas for all API payloads and webhooks
│   └── security/               # HMAC signing, constant-time compare, token verification
│
├── database/
│   ├── migrations/             # Drizzle ORM declarative SQL migrations
│   ├── seed/                   # 6 signature Madina Sharif fragrances seed data
│   └── tests/                  # Database integrity & transactional isolation tests
│
├── assets/
│   ├── product-photography/    # High-resolution flacon & packaging imagery
│   ├── 3d-models/              # Compressed GLB assets (DRACO / Meshopt)
│   ├── textures/               # Power-of-two WebP PBR maps
│   └── fonts/                  # Cormorant Garamond & Montserrat web fonts
│
├── .agents/
│   └── skills/                 # Antigravity persistent Agent Skills (SKILL.md)
│       ├── research-and-license-audit/
│       ├── motion-ui-engineering/
│       ├── commerce-implementation/
│       ├── agent-security/
│       ├── browser-qa/
│       └── release-engineering/
│
├── docs/
│   ├── PRODUCT_SPEC.md
│   ├── ARCHITECTURE.md
│   ├── DESIGN_SYSTEM.md
│   ├── MOTION_GUIDE.md
│   ├── SECURITY_MODEL.md
│   ├── DATA_DICTIONARY.md
│   ├── LICENCE_REGISTER.md
│   ├── COST_REGISTER.md
│   ├── RUNBOOK.md
│   └── ACCEPTANCE_TESTS.md
├── THIRD_PARTY_NOTICES.md
├── SECURITY.md
└── README.md
```

---

## 3. Cost Boundaries & Quota Limits (Cloudflare Free Tier)

All architecture decisions are grounded in Cloudflare’s current published quotas:

| Service | Published Free Tier Quota | Crown Architectural Enforcement | Failure Mode Mitigation |
|---|---|---|---|
| **Cloudflare Workers** | 100,000 requests / day<br>10 ms CPU time per request<br>5 Cron Triggers per account | Thin edge functions (<3ms CPU); all heavy rendering offloaded to client WebGL; batch background tasks. | Daily monitoring alert at 75,000 requests. |
| **Cloudflare D1 (SQLite)** | 5,000,000 row reads / day<br>100,000 row writes / day<br>500 MB max DB size | Strict compound indexes (`slug`, `status`, `created_at`) to eliminate full table scans. In-memory edge cache (`stale-while-revalidate`) for product catalogue. | D1 queries stop on exhaustion; static cached JSON catalog serves browse traffic. |
| **Cloudflare R2** | 10 GB storage / month<br>1,000,000 Class A writes / mo<br>10,000,000 Class B reads / mo<br>**Zero Egress Fees** | 3D models and high-res photography hosted on R2. Client caches assets via HTTP `Cache-Control: public, max-age=31536000, immutable`. | Assets compressed before upload (<8MB total scene). |
| **Cloudflare Pages** | Unlimited bandwidth<br>500 builds / month<br>25 MiB max single file size | Single-page application build output optimized; files >25 MiB routed to R2. | Zero bandwidth overages possible. |

---

## 4. Day-One Migration Strategy (Hexagonal Architecture)

To eliminate vendor lock-in, all commerce operations follow **Hexagonal Ports & Adapters**:

```
                       ┌──────────────────────────────────────────────┐
                       │          Pure Domain Core (TypeScript)       │
                       │   Entities: Money(Paise), Product, Order     │
                       │   Rules: Stock reservation, Discount limits  │
                       └──────────────────────┬───────────────────────┘
                                              │
                     ┌────────────────────────┴────────────────────────┐
                     ▼                                                 ▼
        ┌─────────────────────────┐                       ┌─────────────────────────┐
        │  IProductRepository     │                       │  IPaymentGateway        │
        │  IOrderRepository       │                       │  IShippingAdapter       │
        └────────────┬────────────┘                       └────────────┬────────────┘
                     │                                                 │
          ┌──────────┴──────────┐                           ┌──────────┴──────────┐
          ▼                     ▼                           ▼                     ▼
┌──────────────────┐  ┌──────────────────┐        ┌──────────────────┐  ┌──────────────────┐
│ Cloudflare D1    │  │ PostgreSQL /     │        │ Razorpay /       │  │ Cashfree /       │
│ Drizzle Adapter  │  │ Medusa Adapter   │        │ Stripe Adapter   │  │ Delhivery Adapt. │
│ (Current Tier 0) │  │ (Migration Ready)│        │ (Current Tier 0) │  │ (Configurable)   │
└──────────────────┘  └──────────────────┘        └──────────────────┘  └──────────────────┘
```

**Portability Invariant:** If Crown scales beyond D1 free quotas, switching persistence to PostgreSQL / Medusa requires implementing the `IOrderRepository` and `IProductRepository` interfaces in `packages/commerce-domain/`. The Next.js storefront, 3D boutique, and Crown Agent remain 100% untouched.

---

## 5. Non-Negotiable Engineering Contracts

### 5.1. Commerce Contract
1. **Integer Paise Financial Representation:** All monetary values are strictly stored and computed as integer paise (`type Paise = number & { readonly __brand: unique symbol }`). Zero floating point calculations.
2. **Single Authoritative Record:** Inventory is reserved atomically in the database during order creation.
3. **Verified Gateway Evidence:** Order payment state can ONLY transition from `PENDING` to `PAID` via cryptographically verified webhook payload with HMAC-SHA256 signature.
4. **Idempotency:** Every checkout initiation and webhook event requires a unique idempotency key (`idempotency_key = hash(order_id, event_type, timestamp)`).

### 5.2. Motion Contract
1. **Zero Blocking:** No animation may ever block user navigation, product inspection, or checkout.
2. **Accessibility First:** All motion components must query `useReducedMotion()`. If reduced motion is requested, transitions snap immediately (`duration: 0`).
3. **Hardware Acceleration:** Animations strictly utilize `transform` (GPU translate/scale) and `opacity`. Never animate `width`, `height`, `margin`, or `top` to prevent layout thrashing.
4. **Zero Autoplay Audio:** Sound effects, if ever added, are opt-in only.

### 5.3. Crown Agent v1 Governance Contract
1. **Zero Direct Database Mutation:** The AI agent possesses zero raw SQL privileges. It cannot run `DROP`, `UPDATE`, or `DELETE`.
2. **Allowlisted Tools with Zod Schemas:** The agent interacts exclusively through typed tools (`findProductsByNote`, `checkPincodeServiceability`, `getOrderTrackingStatus`).
3. **Human-in-the-Loop (HITL) Gate:** The agent cannot autonomously:
   - Issue refunds.
   - Change product prices or create discount codes > 15%.
   - Override payment statuses.
   - Send mass broadcast marketing messages.
   - Export customer personal phone numbers or addresses.
   Any such proposal creates a signed record in `agent_pending_approvals` requiring human owner sign-off.
4. **Untrusted Model Output:** All model inferences are treated as untrusted user input until validated against strict business rules.

---

## 6. Dual Checkout Architecture

```mermaid
sequenceDiagram
    autonumber
    actor Customer
    participant Store as Storefront (Next.js)
    participant Edge as Cloudflare Edge API
    participant D1 as D1 Database
    participant Gateway as Razorpay / Cashfree
    participant WhatsApp as WhatsApp wa.me

    Customer->>Store: Click "Checkout" (Select Online or WhatsApp)
    Store->>Edge: POST /api/checkout/initiate (Items, Address, Method)
    Edge->>Edge: Server recalculates integer paise total & reserves stock
    Edge->>D1: Insert Order (Status: PAYMENT_PENDING)

    alt Online Payment Selected
        Edge->>Gateway: Create Gateway Order (Paise Total)
        Gateway-->>Edge: Gateway Order ID
        Edge-->>Store: Return Gateway Credentials
        Store->>Customer: Launch Hosted Payment Modal
        Customer->>Gateway: Complete UPI / Card Payment
        Gateway->>Edge: POST /api/webhooks/payment (HMAC-SHA256 Signature)
        Edge->>Edge: Verify Signature (crypto.timingSafeEqual)
        Edge->>D1: Update Order (Status: PAID), Decrement Reserved Stock
        Edge-->>Gateway: HTTP 200 OK
        Store->>Customer: Display Order Confirmation
    else WhatsApp Assisted Order Selected
        Edge->>Edge: Generate Tamper-Proof Signed Link (HMAC of Order Payload)
        Edge-->>Store: Return https://wa.me/91XXXXXXXXXX?text=SignedPayload
        Store->>Customer: Redirect to WhatsApp with Structured Order Summary
        Customer->>WhatsApp: Send Message to Official Store Number
    end
```

---

## 7. Security, DPDP & Threat Model

- **India DPDP Act (2023) Compliance:** Minimal PII storage. Customer phone numbers are masked in internal agent logs (`+91 98****1234`).
- **Input Sanitization:** All user inputs (chat concierge, checkout address fields) sanitized against XSS and SQL injection via Zod schemas.
- **Constant-Time Verification:** All signature verifications employ `crypto.timingSafeEqual` to eliminate timing attack vectors.
- **Audit Logging:** Every administrative action, agent tool invocation, and approval decision is immutably logged with timestamp, actor ID, and IP address hash.

