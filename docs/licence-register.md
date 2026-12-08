# Licence Register & Commercial Safety Matrix
## Crown Perfume & Attar — Legal & Intellectual Property Audit

This register documents the commercial eligibility, attribution requirements, and redistribution restrictions for every graphics, shader, 3D, and motion library integrated into Crown Perfume & Attar.

---

### Strict Licensing Policy

- **Allowed by Default:** MIT, Apache-2.0, BSD-2-Clause, BSD-3-Clause, ISC.
- **Allowed with Attribution:** CC-BY 4.0 (requires clear credit in `THIRD_PARTY_NOTICES.md`).
- **Strictly Prohibited:** CC-BY-NC (Non-Commercial), Commons Clause (Restricts commercial redistribution), GPL-v2/v3 without exception (Viral copyleft), Proprietary single-user licenses for web bundles.

---

### Registered Dependencies & Assets

| Package / Resource | Version | Licence | Commercial Permissibility | Attribution Requirement | Redistribution Rights | Approved By |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`three`** | `^0.187.0` | MIT | Permitted unconditionally | Standard MIT notice | Full unrestricted bundling | Lead Architect |
| **`@types/three`** | `^0.187.0` | MIT | Permitted unconditionally | None (TypeScript types) | Full | Lead Architect |
| **`motion`** | `^12.4.2` | MIT | Permitted unconditionally | Standard MIT notice | Full unrestricted bundling | Lead Architect |
| **`lucide-react`** | `^0.475.0` | ISC | Permitted unconditionally | Standard ISC notice | Full | Lead Architect |
| **`tailwind-merge`** | `^3.0.1` | MIT | Permitted unconditionally | None | Full | Lead Architect |
| **`clsx`** | `^2.1.1` | MIT | Permitted unconditionally | None | Full | Lead Architect |
| **Ashima Arts Simplex Noise** | Algorithmic GLSL | MIT | Permitted unconditionally | Code comment & notice | Full inclusion in GLSL | Shader Engineer |
| **Patricio Gonzalez Vivo (Lygia)** | Algorithmic GLSL | MIT | Permitted unconditionally | License text preservation | Full inclusion in GLSL | Shader Engineer |
| **Custom Girih Star Tiling** | Mathematical GLSL | MIT (Proprietary to Crown) | Permitted (100% Original) | None | Full Crown Ownership | Lead Architect |

---

### Transitive Dependency Review

A complete scan of `npm ls --all` confirms:
1. Zero copyleft licenses (GPL/AGPL) in runtime client bundles.
2. Zero Commons Clause restrictions.
3. Zero recurring SaaS or seat fees.
