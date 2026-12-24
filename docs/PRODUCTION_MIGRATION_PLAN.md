# Crown Perfume & Attar — Production Migration Plan

Status: Audit blueprint only. No deployment or DNS change has been made.

## Decision

Adopt a static-first public storefront and a separately deployed API Worker. Keep the current Next.js storefront as the authoring source, export public pages to static assets on Cloudflare Pages, and move all mutable/private operations to an isolated API on an API subdomain.

This fits the current WhatsApp-first business model. Product browsing should not require a database query or backend invocation for every visitor.

## Current repository audit

- Monorepo contains one runnable application: apps/storefront. `apps/admin` and `apps/api` are documented boundaries only; neither is a runnable app yet.
- Stack: Next.js 15.5.31, React 19.3.1, TypeScript, Tailwind 4, with shared commerce-domain, design-system and motion-system packages.
- Product pages already use generateStaticParams and can be generated at build time.
- Public routes include the home page, statically generated product details, `llms.txt` and a build-time AEO JSON asset. The internal design-system preview route has been removed.
- The public storefront is configured for static export. Dynamic enquiry tracking, owner admin routes, analytics API and order API have been removed from this app.
- On the main branch before this hardening PR, analytics used a process-local in-memory array, reset on cold starts, and exposed unauthenticated GET/POST handlers. Those handlers have been removed from the static storefront; future analytics ingestion belongs in the separate Worker.
- On the main branch before this hardening PR, the admin layout treated the presence of ADMIN_AUTH_SECRET as authorization. That is not authentication. The public admin routes have been removed; a private admin app is not implemented.
- On the main branch, the admin orders page contained illustrative customer-like records and browser-only state changes. This PR removes those records and mutations.
- Analytics approval actions were local UI state, not persisted approvals; they are not production workflow capabilities.
- A legacy root wrangler.toml pointed main at a build directory instead of a Worker entry point and contained a placeholder D1 database ID. It has been removed; no deployable Cloudflare Worker configuration exists yet.
- The PWA implementation is in draft PR #1, not merged or deployed. It caches only public home/product navigations and excludes private/customer-specific routes; real-device testing remains outstanding.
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
| /orders/[orderNumber] | Removed; no real order/enquiry tracking system exists |
| /llms.txt | Build-time static text asset |
| /api/aeo | Build-time static JSON asset if public content remains accurate |
| /api/analytics | Removed from static storefront; future validated batched ingestion belongs in Worker |
| /api/orders | Removed; WhatsApp-first flow does not create online orders |
| /admin/* | Removed from public app; rebuild only in separately deployed private `apps/admin` after authentication and authorization |

### Static-export blockers — implementation status

The blockers identified in the original audit have been addressed on `infra/static-storefront-export`:

1. Removed the unbounded `/orders/[orderNumber]` route because no persistent order/enquiry tracking exists.
2. Removed the analytics and orders handlers from the public app. Future analytics ingestion belongs in the Worker.
3. Kept `/api/aeo` as a GET-only `force-static` route so it is emitted as a static JSON asset.
4. Enabled `output: 'export'` and removed unsupported `headers()` configuration.
5. Set `images.unoptimized: true` for static hosting.
6. Added Cloudflare Pages `_headers` for security headers, immutable Next static assets, safe image caching, service-worker revalidation and explicit content types for AEO JSON and `llms.txt`; added matching root `vercel.json` headers to preserve the same policy during the Vercel-to-Cloudflare transition.
7. Removed the old public admin pages and internal design-system preview route. The private owner console is reserved under `apps/admin`; no admin implementation is deployed.
8. Added automated tests that fail if dynamic/private routes or unverified commerce rules are reintroduced into the public storefront.

The hardening branch passed GitHub Actions on commit `596dcec`: tests, TypeScript, production static build, generated-artifact checks, dependency audit and full-history Gitleaks scan. A staging deployment and browser/device inspection are still outstanding.

Product route `/products/[slug]` already has `generateStaticParams()` and is the right static-generation pattern.

Static export is deliberately preferred here over running the full Next.js server at request time. If a feature later requires server rendering or Server Actions, reassess Cloudflare Workers with the supported Next.js adapter rather than forcing it into Pages.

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

Cloudflare Pages static asset requests are published as free and unlimited; the Free plan limits a site to 20,000 files and 25 MiB per individual asset. Cloudflare Workers Free includes 100,000 requests/day and 10 ms CPU per invocation. D1 Free includes 5 million rows read/day, 100,000 rows written/day and 5 GB total storage. R2 Free includes 10 GB-month storage, 1 million Class A operations and 10 million Class B operations per month, with no internet egress charge. Re-check provider limits before launch because quotas can change.

These are separate limits. Static HTML, CSS, JavaScript and product-image delivery should remain on the CDN and must not invoke the Worker. 100,000 visitors do not automatically mean 100,000 Worker requests, and 100,000 simultaneous users is not a promise implied by a free plan. One Worker request per visitor would consume the full 100,000/day quota with no headroom; five analytics events per visitor would exceed it. Batch or sample analytics, and keep public browsing API-free. API bursts, D1 query latency, image payload size and third-party services still require load testing.

Do not send one analytics API request per click. Batch events, cap payload sizes, sample where appropriate, and never treat client-submitted events as verified revenue.

## Security blockers

The hardening branch pins Next.js to 15.5.31, PostCSS to 8.5.35, semver to 7.8.6 and Sharp to 0.35.5, including matching SWC packages. CI enforces these patched dependency floors, validates the dependency tree and audits all dependencies for high-severity advisories. This does not replace review of application-level authorization or deployment configuration.

1. Implement actual owner authentication; an environment-variable presence check is not authentication.
2. Remove hard-coded sample customer-like records and fake operational data from the frontend bundle.
3. Secure analytics writes and reads; add rate limits and strict payload schemas.
4. Keep admin, API, auth and customer-specific pages out of the PWA cache.
5. Run Gitleaks or equivalent over all branches and full Git history. A current-tree search is not a complete secret audit.
6. Rotate any real credential ever committed; removing it from Git does not revoke it.
7. Keep the repository private if source/IP confidentiality is required, while recognizing that public browser code remains visible.

## Owner content and compliance sign-off

Before production, obtain owner approval for business identity/contact details, product names and images, formulation/ingredient claims, authenticity claims, prices and combo eligibility, live stock, delivery coverage/charges/timelines, packaging promises, testimonial permissions, refund/return terms and tax/invoice wording. Old code or research notes are not evidence that a claim is true.

## PWA release gate

Draft PR #1 now includes 192px and 512px raster icons, a 180px Apple touch icon, and a service worker that excludes private routes and responses marked private/no-store/no-cache. CI checks its syntax and icon assets. It still needs real Android/iOS installation, offline fallback, update lifecycle and cache-cleanup tests. Persistent enquiry-bag state is already stored in browser localStorage by the storefront. That persistence is device/browser-local, not server-synced, and must be verified during real-device offline testing. The enquiry bag must never be represented as a confirmed order.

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
