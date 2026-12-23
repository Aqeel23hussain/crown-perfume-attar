# Crown Perfume & Attar

Customer-facing fragrance catalogue and WhatsApp enquiry storefront.

## Current product behaviour

- Customers browse the fragrance catalogue and product details.
- Customers build an enquiry selection and hand off to the business through WhatsApp.
- The business owner confirms availability, final price, payment method and delivery directly.
- This repository does **not** implement online checkout, payment processing, order fulfilment or live order tracking.
- The owner admin area and analytics API are intentionally disabled until proper server-side authentication, authorization and persistent storage are implemented.

## Technology

- Next.js 15 App Router
- React 19 and TypeScript
- Tailwind CSS 4
- Motion
- npm workspaces monorepo
- Shared packages: `commerce-domain`, `design-system`, `motion-system`

## Repository layout

- `apps/storefront` — current customer storefront
- `packages/commerce-domain` — catalogue and commerce domain types/data
- `packages/design-system` — shared visual components and tokens
- `packages/motion-system` — shared motion primitives
- `tests` — domain, money and design-token tests
- `docs/PRODUCTION_MIGRATION_PLAN.md` — proposed production architecture and migration gates
- `.agents/skills` — project engineering skills and reference guidance

The architecture documents describe proposed target capabilities. They are not evidence that the corresponding backend, admin, analytics, database, 3D boutique or automation systems have been implemented.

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

Do not deploy using a root Wrangler configuration: the previous placeholder file was removed because it did not describe a valid Worker entry point or real database binding. A real Worker configuration belongs beside the Worker application once that application exists.

## Security rules

- Never commit `.env.local`, provider credentials, private keys or customer records.
- Keep production secrets in the deployment provider's secret manager.
- Do not enable the admin UI until server-side identity verification, role authorization, CSRF protections where applicable, audit logging and persistent storage are implemented and tested.
- Do not re-enable analytics until the API has validation, rate limiting, durable storage and appropriate privacy controls.
- Review all changes and CI results before merging or deploying.
