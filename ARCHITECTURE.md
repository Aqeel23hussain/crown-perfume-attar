# Crown Perfume & Attar — Current Architecture

**Updated:** 2026-12-24  
**Status:** Current verified implementation plus explicitly separated future architecture.

## 1. Business model

Crown is a WhatsApp-first fragrance discovery and enquiry storefront.

- Customers browse products, select items and prepare an enquiry.
- The website opens WhatsApp with a pre-filled message.
- The owner confirms availability, final price, delivery, payment method and terms directly with the customer.
- The website does not collect payments, create confirmed orders, reserve stock or provide live order tracking.

Online checkout, payment gateways, order processing and automated fulfilment are out of scope unless the business owner explicitly changes the model.

## 2. Current verified implementation

| Area | Current state |
|---|---|
| Public storefront | Next.js 15.5.31, React 19, TypeScript, Tailwind CSS 4 |
| Rendering | Next.js static export to `apps/storefront/out` |
| Catalogue source | `packages/commerce-domain/src/index.ts` |
| Catalogue size | 25 current product/offer entries; source data is code-managed |
| Customer conversion | Enquiry bag → WhatsApp handoff |
| SEO assets | Build-time AEO JSON, `llms.txt`, `robots.txt`, `sitemap.xml` |
| Security headers | Cloudflare Pages `_headers` and Vercel `vercel.json` transition configuration |
| Admin | No public admin routes; separate private app is not implemented |
| Backend | No production Worker, database or object-storage integration |
| Analytics | No production analytics API or durable analytics store |
| PWA | Draft PR #1; real Android/iOS acceptance tests remain outstanding |

The public app contains no owner-only API handlers, order API or dynamic order-tracking route.

## 3. Repository boundaries

- `apps/storefront`: public static website only.
- `apps/admin`: documented boundary for a future private owner console; not a runnable application.
- `apps/api`: documented boundary for a future backend; no Worker entry point or bindings yet.
- `packages/commerce-domain`: shared product data, money calculations and WhatsApp enquiry composition.
- `packages/design-system`, `packages/motion-system`: shared presentation components.
- `database/`: no production schema or migrations are currently implemented.

## 4. Target architecture — not yet implemented

The intended separation is:

1. **Storefront:** static public assets delivered through a CDN. No private credentials or owner operations in the browser.
2. **API:** separate Cloudflare Worker, customer-owned, with D1 for structured catalogue data and R2 for product images if approved.
3. **Admin:** separately deployed private owner console. Authenticate with a verified identity provider/Cloudflare Access, enforce MFA and roles, and call only protected API endpoints.
4. **Audit:** record every owner mutation with actor, timestamp, request ID and before/after values.
5. **Publishing:** define a tested catalogue publication mechanism before implementing product editing. The current static catalogue is compiled from source, so changing product data currently requires a code update and rebuild.

The exact public catalogue delivery mechanism (runtime read-only JSON versus build-triggered static publication) remains an architecture decision to settle before the admin app is implemented.

## 5. Security invariants

- Never place secrets in `NEXT_PUBLIC_*`, browser bundles or Git history.
- Public storefront code must not contain admin credentials or privileged API operations.
- Keep owner routes outside the public storefront.
- Require server-side authorization for every admin mutation; hiding a button or checking whether an environment variable exists is not authentication.
- Validate all inputs, restrict CORS to known origins, rate-limit public ingestion and avoid collecting unnecessary personal data.
- Never cache private or no-store responses in the service worker or CDN.
- Customer owns the production GitHub, domain, Cloudflare and business data accounts; FAMONA receives delegated least-privilege access.

## 6. Hosting and capacity

The static storefront is designed for CDN delivery. Public browsing should not require a Worker or database request per page view. Any future Worker usage must be measured separately against the customer's actual plan and current provider quotas.

No claim of 100,000 concurrent visitors is made. Validate real traffic with staged load tests and p95/p99 latency, error rate, cache hit ratio and backend request counts.

## 7. Owner content sign-off

Before production, the business owner must verify the legal/business name, address and contact channels; every product name, image, note and formulation/ingredient claim; authenticity/originality claims; displayed prices and combo eligibility; current stock; delivery service areas, charges and timelines; packaging promises; testimonials and permissions; refund/return terms; and tax/invoice wording. Do not publish a claim merely because it exists in old source data.

## 8. Release gates

- Exact commit passes dependency audit, Gitleaks, tests, TypeScript, static build and generated-artifact checks.
- Preview deployment verifies headers, content types, product pages, AEO JSON and WhatsApp handoff.
- PWA passes the checklist in `docs/PWA_DEVICE_QA.md` on real devices.
- Admin remains disabled until identity, authorization, persistence and audit logging are implemented.
- No production merge, deployment or DNS cutover without explicit owner approval.
