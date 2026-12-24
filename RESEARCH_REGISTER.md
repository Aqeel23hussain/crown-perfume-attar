# Crown Perfume & Attar — Research and Licence Register

**Updated:** 2026-12-24  
**Status:** Research record only. This file is not proof that every researched library, AI provider, 3D engine or component is installed or implemented.

## 1. Source of truth

The active dependency inventory is the set of workspace `package.json` files and `package-lock.json`. Before adding a package:
- Confirm its current licence and commercial-use terms.
- Check maintenance, security advisories and transitive dependencies.
- Record attribution in `THIRD_PARTY_NOTICES.md` where required.
- Add it only when a concrete feature needs it.

## 2. Current direct storefront dependencies

The current storefront directly declares Next.js, React, Tailwind CSS, Motion, Lucide React, clsx, tailwind-merge, PostCSS and TypeScript tooling. Their locked versions are recorded in `package-lock.json`.

The current app does not declare Three.js, React Three Fiber, Drei, GSAP, an AI provider SDK or a payment gateway SDK. References to those tools in older research notes are proposals only.

## 3. Research-only items

Earlier research evaluated animation/component libraries, 3D/WebGL techniques and free-tier AI inference. Those evaluations are historical and must be rechecked against current versions, licences, quotas and the actual product scope before adoption.

No free-tier quota, AI request limit or provider entitlement in this document should be treated as a current guarantee.

## 4. Commercial and licensing guardrails

- Prefer permissive licences compatible with the company's commercial use.
- Avoid GPL/AGPL or restrictive commercial clauses unless explicitly reviewed and approved.
- Do not copy assets, shaders, fonts or UI components without confirming their licence and attribution requirements.
- Keep third-party notices aligned with packages and assets actually shipped.
