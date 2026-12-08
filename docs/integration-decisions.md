# Integration Decisions & Architecture Log
## Crown Perfume & Attar — Graphics Engineering Decision Records

This document logs architectural, algorithmic, and package integration choices made under the Antigravity Master Loop.

---

### Decision Log

#### ADR-001: Native Three.js over R3F React Tree Wrapping for Core Shaders
- **Context:** Deciding whether to adopt `@react-three/fiber` or use native Three.js lifecycle hooks inside React `useEffect` containers.
- **Decision:** Use native Three.js encapsulated in clean React hooks/components.
- **Rationale:** Prevents React 19 reconciliation overhead inside 60fps render ticks. Allows precise control over memory cleanup (`.dispose()`), avoids multi-library version mismatches, and saves ~120KB in initial bundle size.

#### ADR-002: Procedural Geometry vs External GLTF Downloads for Flacons
- **Context:** Loading external 5-10MB GLTF flacon models versus generating procedural crystal flacons with Three.js Lathe and Extrude geometries.
- **Decision:** Procedural parametric geometry generated in-memory.
- **Rationale:** Zero network download latency, instant cold starts on mobile, exact material parameterization (liquid depth, glass thickness, crown carving), and 100% copyright safety.

#### ADR-003: First-Party Telemetry & Analytics Isolation
- **Context:** Recording user exploration within the 3D boutique without third-party tracking cookies or latency.
- **Decision:** First-party lightweight REST endpoint (`/api/analytics`) with zero external client SDKs.
- **Rationale:** Maintains 0-fixed-cost footprint, 100% GDPR/privacy compliance, and unblocked checkout funnels.
