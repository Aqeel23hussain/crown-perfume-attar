# Crown Perfume & Attar — Owner Guide

**Updated:** 2026-12-24

## 1. How the current website works

The website is a WhatsApp-first product discovery and enquiry channel.

1. Customer browses the catalogue.
2. Customer selects products in the enquiry bag.
3. Website opens WhatsApp with a pre-filled enquiry message.
4. Owner confirms stock, final price, delivery, payment method and terms directly.

The website does not collect payment, create a confirmed order, reserve inventory or provide order tracking.

## 2. Current product management

There is no working admin dashboard or persistent CMS yet.

The authoritative catalogue is currently stored in:
- `packages/commerce-domain/src/index.ts` — product records, variants, displayed prices and WhatsApp enquiry composition.

Live stock is not tracked by the website. The owner confirms availability directly with each customer. The current site does not apply coupon discounts or calculate shipping.

Changes to catalogue content currently require a source-code change, review, tests and a new static build. Do not expect browser-only admin edits to persist.

The separate owner console is reserved under `apps/admin` but is not implemented. Do not re-enable public admin routes until real authentication, authorization, durable storage and audit logs exist.

## 3. Contact details, combo and delivery terms

The current WhatsApp destination is defined by `WA_NUMBER` in `packages/commerce-domain/src/index.ts`. The call link is separately defined in `apps/storefront/src/components/enquiry-bag-modal.tsx`.

These values are duplicated business configuration and must be confirmed with the owner before changing or centralizing them.

The current three-attar gift-set price is read from the single `combo_offer` catalogue entry. Its selection rule is centralized as `ATTAR_COMBO_RULES` in the commerce domain; the owner must confirm the eligible products and rule before the offer is promoted.

The website does not calculate shipping charges, promise free delivery, apply coupon discounts or guarantee nationwide delivery. The owner confirms supported locations, delivery charges, dispatch timeline and any offer-specific terms directly on WhatsApp.

Before launch, the owner must also verify product formulation/ingredient claims, authenticity, displayed prices, current availability, combo eligibility, images, contact details, testimonials and any tax, refund or return wording.

## 4. Environment and deployment

- `NEXT_PUBLIC_SITE_URL` is the only currently consumed build-time public setting. Set it separately for Preview and Production.
- No API token, database password, private key or admin secret is required to build the static storefront.
- Never put credentials in `NEXT_PUBLIC_*` variables or commit them to GitHub.
- Build command: `npm ci && npm run build`.
- Static output: `apps/storefront/out`.
- Deployment settings: `docs/CLOUDFLARE_PAGES_SETUP.md`.

The current production deployment has not been migrated. Do not change DNS or merge to the production branch without owner approval.

## 5. Verification

```bash
npm test
npm run typecheck
npm run build
```

For PWA device testing, use `docs/PWA_DEVICE_QA.md`.
