# Private owner console — reserved application boundary

This directory reserves the separate owner-console application. It is intentionally not a runnable or deployable app yet.

The old admin pages have been removed from the public storefront. Do not rebuild them inside `apps/storefront`.

Before this app can be implemented or deployed, it must have:
- Server-verified owner identity and session validation.
- Role-based authorization and MFA.
- CSRF protection for cookie-authenticated mutations.
- A separately deployed API with strict request validation and rate limits.
- Durable audit logs for price, catalogue, availability and image changes.
- No production secrets in browser bundles, source control or public build artifacts.

The customer owns the production identity, domain and infrastructure accounts. FAMONA should receive delegated least-privilege operator access.
