# Cloudflare Pages — storefront deployment settings

This document describes the static storefront build only. It does not provision Cloudflare resources or authorize a production cutover.

## Project settings

- Account owner: customer-owned Cloudflare account.
- Git repository: customer-owned GitHub repository after the agreed repository transfer.
- Production branch: `main` only after the migration PRs are reviewed and merged.
- Root directory: repository root.
- Build command: `npm ci && npm run build`.
- Build output directory: `apps/storefront/out`.
- Node.js version: `22`.
- Package manager: npm workspaces.

## Build-time environment

Set `NEXT_PUBLIC_SITE_URL` separately for Preview and Production.

- Preview: the exact Cloudflare Pages preview origin.
- Production: the customer's canonical HTTPS domain.

This value is embedded at build time into canonical metadata, sitemap, robots and AEO output. Changing it requires a new build.

No API token, database password, private key, or owner credential is required to build or serve the static storefront. Never add a Cloudflare API token to a `NEXT_PUBLIC_*` variable.

## Files and headers

- Next.js emits static assets to `apps/storefront/out`.
- `apps/storefront/public/_headers` is copied to the output root and configures Cloudflare Pages response headers.
- `/api/aeo` is a build-time static JSON asset, not a runtime API.
- `/llms.txt`, `/robots.txt` and `/sitemap.xml` are generated at build time.
- Product detail pages are generated from the catalogue during the build.

## Explicitly not provisioned

- No Cloudflare Worker or API subdomain.
- No D1 database.
- No R2 bucket.
- No Cloudflare Access application.
- No production custom domain or DNS change.
- No production deployment.

The API and owner console remain separate future applications under `apps/api` and `apps/admin`. They must be implemented and security-tested before any owner-only feature is re-enabled.

## Release gates

1. All CI checks pass on the exact commit.
2. Inspect the generated static output and confirm public routes, AEO JSON and headers.
3. Deploy to a customer-owned Preview project.
4. Verify canonical metadata, product images, WhatsApp handoff, 404 behaviour and cache headers.
5. Test PWA installation and offline behaviour on real Android/iOS devices after the PWA branch is integrated.
6. Load-test static delivery and separately measure any Worker traffic once the API exists.
7. Obtain explicit approval before custom-domain/DNS cutover; prepare rollback to the existing Vercel deployment.
