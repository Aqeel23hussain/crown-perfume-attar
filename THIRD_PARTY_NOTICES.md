# Third-Party Notices — Crown Perfume & Attar

**Updated:** 2026-12-24

This file records the current direct application dependencies and project-owned packages. The exact resolved versions are in `package-lock.json`. Transitive dependency notices remain governed by their upstream licence files and the release-time dependency inventory.

## Current direct application dependencies

| Package | Purpose | Licence |
|---|---|---|
| Next.js | React framework and static export | MIT |
| React / React DOM | UI runtime | MIT |
| Tailwind CSS / @tailwindcss/postcss | Styling and build integration | MIT |
| Motion | UI motion primitives | MIT |
| Lucide React | Icon set | ISC |
| clsx | Conditional class composition | MIT |
| tailwind-merge | Tailwind class conflict resolution | MIT |
| PostCSS | CSS transformation pipeline | MIT |
| TypeScript | Type checking and compilation | Apache-2.0 |

## Project-owned packages

- `@crown/commerce-domain`
- `@crown/design-system`
- `@crown/motion-system`

These are maintained in this repository and currently declare MIT in their package manifests.

## Research-only / not currently bundled

The historical research register mentions Three.js, React Three Fiber, Drei, GSAP, shader utility libraries and other UI libraries. They are not current direct storefront dependencies and must not be represented as shipped functionality or bundled third-party code.

Before adding any new library, verify its current licence and commercial terms, add the dependency through the workspace package manager, update the lockfile and record any required attribution here.
