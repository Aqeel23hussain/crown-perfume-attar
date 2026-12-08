# Crown Perfume & Attar — Owner Configuration Guide

This website is a **WhatsApp-first fragrance discovery and enquiry platform**. It does **not** process online payments, collect GST invoices, or reserve stock automatically.

## 1. Business & Contact Details
- **Primary WhatsApp Number:** `9825140115` (`+91 9825140115`)
- **Direct Call Number:** `9998237861` (`+91 9998237861`)
- **Instagram:** `@saiyedfaizan23`

To update the WhatsApp number:
- Update `WA_NUMBER` in `packages/commerce-domain/src/index.ts`
- Update `WA_CALL_NUMBER` in `apps/storefront/src/components/enquiry-bag-modal.tsx`
- Update `CALL_NUMBER` in `apps/storefront/src/app/orders/[orderNumber]/page.tsx`

## 2. Managing Products & Prices
All products, descriptions, scent notes, images, and displayed prices (in **integer paise**, where `1 INR = 100 paise`, e.g. `59900` = ₹599) live in:
- `packages/commerce-domain/src/index.ts` (`SIGNATURE_FRAGRANCES`)

## 3. Promo Codes (Indicative Enquiry Discounts)
Configured in `COUPON_REGISTRY` inside `packages/commerce-domain/src/index.ts`:
- `MADINA10` — 10%
- `ROYAL15` — 15%
- `CROWN20` — 20%

## 4. Environment Variables
- `NEXT_PUBLIC_SITE_URL` — Canonical URL for `sitemap.xml` and `robots.txt` (default: `https://crownperfume.in`)
- `ADMIN_AUTH_SECRET` — Leave unset in production unless owner authentication is enabled; `/admin/*` is restricted by default when unset.

## 5. Verification Commands
```bash
npm test
npm run typecheck
npm run build --workspace=@crown/storefront
```
