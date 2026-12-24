# Crown Perfume & Attar

Customer-facing fragrance catalogue and WhatsApp enquiry storefront.

## Current product behaviour

- Customers browse the fragrance catalogue and product details.
- Customers build an enquiry selection and hand off to the business through WhatsApp.
- The business owner confirms availability, final price, payment method and delivery directly.
- This repository does **not** implement online checkout, payment processing, order fulfilment or live order tracking.
- The public storefront is configured for Next.js static export; it contains no public admin routes, customer/order APIs or analytics API.
- Separate `apps/admin` and `apps/api` boundaries are documented but are not runnable applications yet.

## Technology

- Next.js 15 App Router
- React 19 and TypeScript
- Tailwind CSS 4
- Motion
- npm workspaces monorepo
- Shared packages: `commerce-domain`, `design-system`, `motion-system`

## Repository layout

- `apps/storefront` — public static customer storefront
- `apps/admin` — reserved private owner-console boundary; not implemented or deployable
- `apps/api` — reserved backend API boundary; no Worker entry point or database binding yet
- `packages/commerce-domain` — catalogue and commerce domain types/data
- `packages/design-system` — shared visual components and tokens
- `packages/motion-system` — shared motion primitives
- `tests` — domain, money, design-token and static-export boundary tests
- `docs/PRODUCTION_MIGRATION_PLAN.md` — proposed production architecture and migration gates
- `.agents/skills` — project engineering skills and reference guidance

The architecture documents describe proposed target capabilities. They are not evidence that the backend Worker, admin console, analytics, database, 3D boutique or automation systems have been implemented.

## Local development

Requirements: Node.js 22 and npm.

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Set `NEXT_PUBLIC_SITE_URL` in `.env.local` to the local or deployed canonical site URL.

## Verification

```bash
npm test
npm run typecheck
npm run build
```

The GitHub Actions workflow runs tests, TypeScript checks, production build, full-history Gitleaks scanning, a full dependency audit, dependency-tree validation, and patched Next.js/PostCSS/semver/Sharp version checks. When PWA assets are present, it also checks service-worker syntax and required install icons. Dependabot checks npm and GitHub Actions dependencies weekly.

## Deployment status

The current production deployment has not been migrated by this repository cleanup. No Cloudflare Worker, D1 database, R2 bucket or production DNS configuration is provisioned here.

The static storefront build emits `apps/storefront/out`. Cloudflare Pages configuration should point to the root workspace build command and that output directory. `apps/storefront/public/_headers` configures Pages responses; root `vercel.json` preserves the same security-header policy while the existing Vercel host remains in use. No Cloudflare account, Worker, D1 database, R2 bucket or production DNS configuration is provisioned here. Do not add a Worker config until `apps/api` has a real entry point and customer-owned bindings.

## Security rules

- Never commit `.env.local`, provider credentials, private keys or customer records.
- Keep production secrets in the deployment provider's secret manager.
- Do not enable the admin UI until server-side identity verification, role authorization, CSRF protections where applicable, audit logging and persistent storage are implemented and tested.
- Do not re-enable analytics until the API has validation, rate limiting, durable storage and appropriate privacy controls.
- Review all changes and CI results before merging or deploying.
