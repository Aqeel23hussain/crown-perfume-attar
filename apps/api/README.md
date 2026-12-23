# Backend API — reserved application boundary

This directory reserves the standalone backend application. There is no Worker entry point, database binding or production API implementation here yet.

The public storefront is being converted to static output and must not contain server secrets or owner-only API handlers.

Target responsibilities:
- Public, read-only published catalogue and availability snapshots.
- Owner-authorized catalogue, price, offer and image-management operations.
- Validated, rate-limited privacy-conscious analytics ingestion.
- Signed, short-lived image upload authorization for customer-owned object storage.
- Audit events for all owner mutations.

Target deployment:
- Cloudflare Worker in the customer's Cloudflare account.
- D1 for structured business data and R2 for image objects, provisioned only after the customer account and migration are approved.
- Cloudflare Access or equivalent verified identity for private admin access.
- Strict origin allowlist, schema validation, rate limits, no-store responses for private data, and no credentials in the storefront.

No checkout, payment processing or order API is planned for the current WhatsApp-first sales model. Do not create placeholder bindings or commit real credentials.
