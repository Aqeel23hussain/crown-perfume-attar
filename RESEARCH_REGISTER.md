# CROWN PERFUME & ATTAR — OPEN-SOURCE RESEARCH & LICENCE REGISTER
**Document:** `RESEARCH_REGISTER.md`  
**Date:** 2026-10-30  
**Target:** Production-Grade Luxury Arabian Digital Commerce Platform  
**Licence Policy:** MIT, Apache-2.0, BSD-2/3, ISC Only. Zero Copyleft (GPL/AGPL). Zero Hidden Commercial Subscriptions.  

---

## 1. Executive Summary & Policy Statement

To achieve a true **Zero-Fixed-Cost** foundation while maintaining an ultra-premium, cinematic luxury aesthetic, every third-party component, animation preset, and shader must be scrutinized for:
1. **Legal & Commercial Autonomy:** Permissive licensing without restrictive redistribution or Commons Clauses.
2. **Bundle & Performance Impact:** Zero dependency bloat; sub-10ms CPU execution at Cloudflare Edge; 60 FPS WebGL frame budget.
3. **Accessibility & Usability:** Uncompromising compliance with WCAG 2.2 AA and `prefers-reduced-motion`.
4. **Modularity:** Isolated components adapted into the Crown design system without deep framework coupling.

---

## 2. Component & Animation Ecosystem Evaluation Matrix

| Ecosystem / Registry | Repository & Publisher | Published Scale | Exact Licence | Commercial-Use Rights | Accessibility / Reduced Motion | Status in Crown | Strategic Placement & Rationale |
|---|---|---|---|---|---|---|---|
| **Animata** | `codse/animata` | 157+ components | **MIT** | Unrestricted commercial use | Native CSS media queries (`motion-reduce`) | **APPROVED & SELECTED** | **Homepage & Storefront:** Scroll reveals, animated fragrance cards, marquee testimonials, ambient light sweeps. |
| **Motion Primitives** | `ibelick/motion-primitives` | Core animation building blocks | **MIT** | Unrestricted commercial use | Built-in `useReducedMotion()` from Motion | **APPROVED & SELECTED** | **Interactive UI:** Magnetic CTA buttons, luxury cart drawer slide-over, animated typography reveals, modal physics. |
| **Magic UI** | `magicuidesign/magicui` | Extensive component library | **MIT** (Open core) | Unrestricted for open-source registry items | Verified keyboard focus & ARIA markup | **APPROVED & SELECTED** | **Luxury Elements:** Ambient golden particle canvas, shimmering metallic borders, animated numerical counters (hours longevity, customer reviews). |
| **Watermelon UI** | `WatermelonCorp/watermelon-platform` | 130+ animated React blocks | **MIT** | Unrestricted commercial use | Built on Radix UI (Gold standard WCAG AA) | **APPROVED & SELECTED** | **Accessible Primitives:** Luxury size dropdowns, bottom sheet drawers, olfactory accord accordions, mobile navigation. |
| **Vengeance UI** | `ashutoshx7/vengeanceui` | Specialized UI components | **MIT** | Unrestricted commercial use | Semantic HTML5 structure | **APPROVED & SELECTED** | **Catalogue & Storytelling:** High-contrast promotional callouts, fragrance notes breakdown tabs (Top / Heart / Base). |
| **Skiper UI** | `skiper-ui.com` | Micro-interaction catalog | Free public components | Free for commercial application | Keyboard navigable | **SELECTIVE INTEGRATION** | **Micro-interactions:** Interactive bottle capacity gauges (3ml, 6ml, 12ml tola vials; 50ml flacons), accord intensity meters. |
| **AnimateKit UI** | `ZkHaider/AnimateKit` | CSS & lightweight JS animations | **Apache-2.0** | Permissive with notice | Standard CSS `@media (prefers-reduced-motion)` | **RESERVE / UTILITY** | **Lightweight Micro-animations:** Secondary fallback for lightweight spinners, pulse indicators, and status badges. |
| **AIMRAN Library** | Curated catalog | 100+ UI components | Component-level review | Approved for verified MIT/CSS snippets | CSS-based fallbacks | **SELECTIVE INTEGRATION** | **Glassmorphism & Form Elements:** Refined liquid glass panels, custom quantity toggles, and search inputs. |
| **React Bits** | `DavidHDev/react-bits` | WebGL & animated components | **MIT** (Official repo) | Permissive for core repository files | WebGL canvas with DOM fallbacks | **SELECTIVE INTEGRATION** | **Hero & Visual Effects:** Spotlight cards on bottle hover, text scramble reveals for royal collection titles. |
| **Animate UI** | `imskyleen/animate-ui` | Pre-built primitives | **MIT + Commons Clause** | **RESTRICTED** (Commons Clause prohibits selling software) | Unknown | **REJECTED** | **REJECTED:** Commons Clause introduces legal ambiguity regarding commercial redistribution. Excluded to ensure pristine open-source licensing hygiene. |
| **GSAP Club GreenSock** | `greensock/GSAP` | Proprietary animation engine | **Paid Commercial Subscription** | Requires recurring commercial license | Manual implementation | **REJECTED** | **REJECTED:** Violates Hard Constraint HC-02 (Zero unapproved paid services). Replaced entirely with 100% free MIT `motion` (Framer Motion v12). |

---

## 3. Placement & Architectural Mapping

```
Crown Luxury Experience
│
├── Homepage & Brand Storytelling
│   ├── Cinematic Hero Section ────────────> Magic UI (Golden particle background + shimmering title)
│   ├── Heritage Scroll Story ─────────────> Animata (Scroll-choreographed image reveals)
│   ├── Magnetic Action Triggers ──────────> Motion Primitives (Magnetic button physics)
│   └── Olfactory Note Pyramids ───────────> Vengeance UI + Skiper UI (Top/Heart/Base interactive accords)
│
├── 2D Product Storefront
│   ├── Magnetic Product Cards ────────────> Animata + Motion Primitives (Smooth hover elevation & bottle preview)
│   ├── Variant & Capacity Selector ───────> Skiper UI (Interactive 3ml / 6ml / 12ml tola vial selector)
│   ├── Slide-over Cart Drawer ────────────> Watermelon UI (Radix-backed accessible sheet with spring physics)
│   └── Price & Currency Display ──────────> Magic UI (Animated number counter displaying integer paise)
│
├── 3D Virtual Boutique
│   ├── WebGL Scene Canvas ────────────────> Three.js + React Three Fiber + Drei (PBR materials, procedural architecture)
│   ├── 3D Spatial Product Hotspots ───────> Drei <Html> + Motion Primitives (Interactive floating spatial tags)
│   └── 2D Fallback Luxury Floorplan ──────> Watermelon UI + Animata (Accessible alternative for low-spec devices)
│
└── Crown Agent Dashboard (Admin)
    ├── Live Operational Status ───────────> Motion Primitives (Pulsing status beacons)
    ├── Event & Task Timeline ─────────────> Animata (Animated vertical task queue log)
    ├── Inventory & Fraud Gauges ──────────> Magic UI (Number counters and metric cards)
    └── HITL Approval Modal ───────────────> Watermelon UI (Radix Dialog with cryptographic action token display)
```

---

## 4. 3D WebGL, Three.js & Asset Pipeline Specifications

### 4.1. Scene Architecture & Zones
The virtual boutique models the authentic ambience of traditional Madina Sharif fragrance houses:
1. **Zone 1: Grand Entrance** — Mashrabiya lattice archway, polished marble floor reflections, warm lantern ambient lighting.
2. **Zone 2: Perfume Gallery** — Lit wall alcoves showcasing luxury Eau de Parfum flacons with refraction and caustic highlights.
3. **Zone 3: Attar Counter** — Hand-carved walnut wood counter, velvet presentation trays, crystal attar vials with golden applicator wands.
4. **Zone 4: Royal Collection** — Elevated central pedestal with golden spotlight and rotating flagship Oudh crystal decanter.

### 4.2. Asset Optimization & Budget
- **Geometry Format:** Binary glTF (`.glb`) compressed with **DRACO** and **Meshopt**.
- **Procedural Geometry:** Structural walls, columns, arches, and display counters are generated procedurally in code using Three.js buffer geometries, keeping initial asset download under **250 KB**.
- **Textures:** Power-of-two (512×512 and 1024×1024) WebP images for diffuse, roughness, and normal maps, streaming asynchronously.
- **Lighting Budget:** Single shadow-casting directional light + ambient cubemap lighting; baked ambient occlusion to ensure 60 FPS on integrated GPUs.
- **Graceful Degradation:** Automatic WebGL capability detection. If WebGL is unavailable or FPS drops below 25, the interface seamlessly switches to the 2D interactive floorplan without interrupting the user.

---

## 5. Free-Tier AI Inference & Orchestration Research

| Layer | Provider / Architecture | Quota / Cost | Latency | Strategic Role |
|---|---|---|---|---|
| **Deterministic Policy Engine** | In-Process TypeScript Rules Machine | Unlimited (Local execution, 0ms latency) | <1ms | **Core Operations:** Order lookup, stock threshold triggers, integer paise verification, security scans. |
| **Conversational Concierge** | **Google Gemini API (Free Tier)** | 15 RPM, 1,000,000 TPM, 1,500 Requests/day | ~600ms | **Fragrance Discovery:** Natural language perfume consultations ("I want a warm woody scent for winter evenings"). |
| **Tool Calling & Serialization** | **Zod Schemas + JSON RPC** | Zero cost (Local runtime) | <1ms | **Guardrails:** Strictly validates all tool inputs and outputs before any policy execution. |

---

## 6. Dependency Clearance & Installation Governance

1. All external UI patterns will be vendor-copied into `packages/design-system/` and `packages/motion-system/` following the shadcn component-ownership pattern, rather than importing bloated monolithic npm packages.
2. Every component copied into the repository retains its original MIT/Apache-2.0 author attribution header in accordance with legal requirements.
3. `THIRD_PARTY_NOTICES.md` will catalog all upstream copyrights prior to production release.

