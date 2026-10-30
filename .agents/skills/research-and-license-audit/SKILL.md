---
name: research-and-license-audit
description: Search, compare, inspect, and record licence evidence for third-party libraries and components in Crown Perfume & Attar.
---

# Research and Licence Audit Skill

## Purpose & Scope
This skill governs the investigation, licensing validation, and commercial clearance of all third-party software, UI components, animations, and assets considered for Crown Perfume & Attar.

## Non-Negotiable Licence Policy
1. **Permitted Licences:** MIT, Apache-2.0, BSD-2-Clause, BSD-3-Clause, ISC.
2. **Prohibited Licences:** GPL (v1/v2/v3), AGPL, SSPL, Commons Clause, or any copyleft / non-commercial license.
3. **Paid Subscriptions:** Strictly forbidden without written business owner approval.
4. **Third-Party Attribution:** Whenever a component is adapted from an open-source source, retain the original copyright notice in the header comments and record it in `THIRD_PARTY_NOTICES.md`.

## Audit Procedure for New Libraries / Components
1. **Locate Canonical Repository:** Identify the authoritative GitHub repository and active npm package.
2. **Inspect License File:** Verify the root `LICENSE`, `LICENSE.md`, or `package.json` license field directly.
3. **Check for Commons Clause:** Inspect for riders, restrictions on commercial redistribution, or dual licensing.
4. **Evaluate Dependencies:** Ensure the library does not pull in unvetted nested dependencies or heavy runtimes.
5. **Record in `RESEARCH_REGISTER.md`:** Document official source, version, license, commercial clearance, bundle impact, accessibility support, and intended placement in Crown.

