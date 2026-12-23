# Crown Perfume & Attar — Production Migration Plan

Status: Audit blueprint only. No deployment or DNS change has been made.

## Decision

Adopt a static-first public storefront and a separately deployed API Worker. Keep the current Next.js storefront as the authoring source, export public pages to static assets on Cloudflare Pages, and move all mutable/private operations to an isolated API on an API subdomain.

This fits the current WhatsApp-first business model. Product browsing should not require a database query or backend invocation for every visitor.

## Current repository audit

- Monorepo currently contains one real application: apps/storefront. No independently deployed backend app exists.
- Stack: Next.js 15.1.7, React 19, TypeScript, Tailwind 4, with shared commerce-domain, design-system and motion-system packages.
- Product pages already use generateStaticParams and can be generated at build time.
- Public routes include home, product detail, design system and an enquiry-reference page.
- API routes include AEO, analytics and orders. The orders API correctly returns 410 for the WhatsApp-first model.
- Analytics currently uses a process-local in-memory array. It is not durable and resets on cold starts. Its POST and GET handlers have no demonstrated rate limiting or admin authentication.
- Admin layout only checks whether ADMIN_AUTH_SECRET exists. It does not authenticate a user. If the variable is configured, the admin page renders for any visitor.
- Admin orders page contains hard-coded sample names, phone-number-shaped values and fake order states. Its actions only change browser state; there is no persistent order system.
- Analytics approval actions are also local UI state, not persisted approvals.
- The old wrangler.toml points main at a build directory instead of a Worker entry point and contains a placeholder D1 database ID. It is not a verified deployable configuration.
- The PWA implementation is in draft PR #1, not merged or deployed. Its service worker should exclude /orders/ and all private/customer-specific paths from caching.
- The current repository is public. Browser-delivered frontend code is always inspectable; privacy of the repository does not hide browser code.

## Target topology

Customer browser / installed PWA
  -> Cloudflare Pages: static Next.js export, product pages, images, JS/CSS, SEO files
  -> api.<customer-domain>: separate Cloudflare Worker API
       -> D1: products if runtime editing is required, audit records and operational data
       -> R2: uploaded product images
       -> Cloudflare Access or server-verified session authentication

Public browsing must not call the API on every page view. WhatsApp handoff remains browser-side and does not need a server.

## Route disposition

| Current route | Target |
|---|---|
| / | Static Pages asset |
| /products/[slug] | Static generated product pages |
| /design-system | Internal QA route; remove from public indexing/navigation |
| /orders/[orderNumber] | Generic WhatsApp enquiry-reference page only; no live tracking claims |
| /llms.txt | Build-time static text asset |
| /api/aeo | Build-time static JSON asset if public content remains accurate |
| /api/analytics | Move to Worker; batch, validate, rate-limit and protect admin readout |
| /api/orders | Remove from frontend; keep 410 only if compatibility requires it |
| /admin/* | Static shell at most; all data and mutations require backend authentication and authorization |

Static-export feasibility must be proven for every route. Unsupported dynamic route handlers must move to the Worker or become build-time assets. The Next.js default image optimizer must be disabled or replaced with a static-compatible image strategy.

## Backend design

Create apps/api as a small Cloudflare Worker using TypeScript, a Fetch-native router (Hono or native routing), Zod validation and typed contracts.

- D1 for structured business data; R2 for product image objects.
- Owner identity must be verified server-side. Use Cloudflare Access or secure HttpOnly sessions, MFA, role checks, CSRF protection for cookie-authenticated writes and audit logs.
- Restrict CORS to the exact storefront origin.
- Apply rate limits, request body limits, schema validation and safe error responses.
- Keep all credentials in provider secret bindings. Never expose them through NEXT_PUBLIC variables, browser bundles, Git or logs.
- Separate public reads from owner writes.
- Do not store customer personal data unless the business genuinely needs it and has an appropriate retention policy.

## Capacity and cost model

Cloudflare Pages static asset requests are published as free and unlimited. Cloudflare Workers Free currently includes 100,000 Worker requests/day and 10 ms CPU per invocation. D1 Free currently includes 5 million rows read/day, 100,000 rows written/day and 500 MB per database.

These are separate limits. 100,000 visitors do not automatically mean 100,000 Worker requests, and 100,000 simultaneous users is not a promise implied by a free plan. A static site can serve large browsing traffic without invoking the API, but API bursts, D1 query latency, image payload size and third-party services still require load testing.

Do not send one analytics API request per click. Batch events, cap payload sizes, sample where appropriate, and never treat client-submitted events as verified revenue.

## Security blockers

1. Implement actual owner authentication; an environment-variable presence check is not authentication.
2. Remove hard-coded sample customer-like records and fake operational data from the frontend bundle.
3. Secure analytics writes and reads; add rate limits and strict payload schemas.
4. Keep admin, API, auth and customer-specific pages out of the PWA cache.
5. Run Gitleaks or equivalent over all branches and full Git history. A current-tree search is not a complete secret audit.
6. Rotate any real credential ever committed; removing it from Git does not revoke it.
7. Keep the repository private if source/IP confidentiality is required, while recognizing that public browser code remains visible.

## PWA release gate

Draft PR #1 is not yet production-ready. Add 192px and 512px raster icons plus an Apple touch icon; exclude /admin/, /api/, /orders/, auth paths and private/no-store responses from caching; test offline fallback, update lifecycle, cache cleanup, and Android/iOS installation on real devices. The enquiry bag must never be represented as a confirmed order.

## Execution order

1. Containment: remove default secrets, remove demo customer-like data, and fail closed on admin until authentication exists.
2. Prove static export for all public routes and verify SEO, images and PWA paths.
3. Build the isolated API Worker and D1 migrations.
4. Implement owner authentication, roles, audit trail and persistent catalogue editing.
5. Add batched privacy-minimized analytics.
6. Finish PWA hardening and CI security checks.
7. Deploy to staging, run browser/integration tests and load tests, then cut over DNS with a tested rollback plan.

## Acceptance criteria

- Normal public navigation creates zero API/database requests.
- No secrets or private records appear in generated browser assets.
- Every admin API read/write returns 401/403 without valid identity and permission.
- Owner mutations are validated, persisted and audited.
- PWA never caches admin, API, auth or customer-specific responses.
- CI passes typecheck, unit, integration, build and browser tests.
- Load test reports concurrency, requests/sec, p50/p95/p99 latency, errors, cache hit ratio, Worker CPU and D1 read/write usage.
- Rollback to the existing deployment is documented and tested before DNS cutover.

No WordPress, no microservices, no online payments and no production DNS change are required for this migration.
