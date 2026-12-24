# Crown Perfume & Attar — Implementation Plan

**Updated:** 2026-12-24  
**Status:** Current delivery plan. This replaces the historical S0–S8 checkout/3D/agent blueprint.

## 1. Completed in the hardening branch

- Fail-closed security containment: removed the public admin UI, unauthenticated analytics handler, obsolete orders handler and fake order-tracking page.
- Removed invalid placeholder root Wrangler configuration.
- Pinned Next.js 15.5.31 and matching SWC packages; patched PostCSS 8.5.35, semver 7.8.6 and Sharp 0.35.5.
- Added full dependency audit, dependency-tree checks, version floors and full-history Gitleaks to CI.
- Converted the public storefront to Next.js static export.
- Added Cloudflare Pages headers and a Vercel-compatible header bridge.
- Added static-export regression tests and generated-artifact checks.
- Documented separate future `apps/api` and `apps/admin` boundaries.
- Added customer-owned Cloudflare Pages build settings and PWA device acceptance checklist.

These changes are committed to the hardening branch and remain under review; they are not deployed to production.

## 2. PWA work — draft PR #1

Implemented in the PWA branch:
- Web manifest and standalone metadata.
- 192px and 512px install icons plus 180px Apple touch icon.
- Install prompt and offline fallback page.
- Service worker caches public pages/assets only and excludes private/API routes.
- Cache version cleanup and no-cache handling for the service-worker script.

Still outstanding:
- Real Android Chrome installation and offline test.
- Real iOS Safari Add to Home Screen and offline test.
- Service-worker update lifecycle verification on a new Preview build.
- Enquiry-bag state persists in browser localStorage on the same device; verify offline restoration on Android/iOS. It is not server-synced or shared across devices.

## 3. Next delivery sequence

### A. Review and staging
1. Review PR #3 and PR #1 diffs.
2. Confirm the actual Vercel deployment project and its production branch.
3. Transfer repository ownership to the customer only after agreed IP and access terms are documented.
4. Create a customer-owned Cloudflare Pages Preview project using `docs/CLOUDFLARE_PAGES_SETUP.md`.
5. Verify headers, static routes, product pages, AEO JSON and WhatsApp handoff in Preview.

### B. Backend foundation
1. Confirm the catalogue fields and owner workflows with the business owner.
2. Design D1 migrations for products, variants, images, offers, publications and audit events.
3. Implement a separate Cloudflare Worker under `apps/api`.
4. Protect owner endpoints with verified identity, MFA, role checks, validation, rate limits and audit logs.
5. Implement customer-owned R2 image storage and short-lived upload authorization.
6. Choose and test the catalogue publication mechanism before connecting admin edits to the storefront.

### C. Private admin application
1. Create a separate deployable app under `apps/admin`.
2. Implement owner authentication and authorization before exposing any data or mutation controls.
3. Add product, variant, price, availability, image and offer management.
4. Add publish/rollback workflow and immutable audit history.
5. Keep payment, order and customer-account management out of scope.

## 4. Explicitly out of scope

- Online checkout, payment gateway integration, payment webhooks or automated stock reservation.
- Website order creation or live order tracking.
- Automatic refunds, fulfilment or customer messaging.
- 3D virtual boutique and AI business agents until separately scoped and approved.

## 5. Definition of done

A change is complete only when:
1. Code and data contracts exist.
2. Tests and TypeScript pass.
3. Dependency audit and secret scan pass.
4. Static build and generated artifacts are verified.
5. Browser/mobile behaviour is tested where relevant.
6. Security and accessibility are reviewed.
7. Deployment and rollback instructions are documented.
8. Production changes have explicit owner approval.
