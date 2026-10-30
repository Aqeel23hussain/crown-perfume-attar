# Crown Perfume & Attar — Production Operations & Rollback Runbook

> **Target Platform:** Cloudflare Pages + Workers + D1 (SQLite) + R2  
> **Architecture:** Hexagonal Composable Commerce (100% Zero-Fixed-Cost Free-Tier Target)  
> **Last Verified:** 31 October 2026  

---

## 1. Zero-Fixed-Cost Quota Governance

| Service | Cloudflare Free Limit | Safe Daily Budget | Alert Trigger Threshold |
| :--- | :--- | :--- | :--- |
| **Workers Requests** | 100,000 / day | 80,000 / day | 85% utilization |
| **Workers CPU Time** | 10 ms / invocation | < 5 ms / invocation | Edge caching on static assets |
| **D1 Row Reads** | 5,000,000 / day | 4,000,000 / day | Compound index `idx_products_slug` |
| **D1 Row Writes** | 100,000 / day | 75,000 / day | Batch writes on checkout |
| **D1 Storage** | 500 MB max | < 50 MB (catalog & orders) | Purge transient telemetry > 90 days |
| **R2 Storage** | 10 GB | < 1 GB (GLB 3D models & WebP) | Egress is ₹0 / free |

---

## 2. Daily Health Check Procedure

Run the daily health verification command:
```bash
npm test
npm run typecheck
```

Verify that:
1. All 13 core domain tests pass in < 150ms.
2. In-memory SQLite transaction rollback operates cleanly without leaks.
3. Cryptographic HMAC-SHA256 signature verifier rejects altered amounts.
4. Static routes prerender with zero server-side rendering overhead.

---

## 3. Database Migration Runbook (Drizzle ORM)

### Applying Forward Migrations
1. Generate migration SQL:
   ```bash
   npx drizzle-kit generate
   ```
2. Apply locally to D1:
   ```bash
   npx wrangler d1 execute crown-commerce-db --local --file=./database/migrations/xxxx.sql
   ```
3. Apply to production:
   ```bash
   npx wrangler d1 execute crown-commerce-db --remote --file=./database/migrations/xxxx.sql
   ```

### Emergency Database Rollback
If a schema change introduces an issue, apply the pre-tested rollback script:
```bash
npx wrangler d1 execute crown-commerce-db --remote --file=./database/migrations/rollback_xxxx.sql
```

---

## 4. Vendor Portability & Hexagonal Migration Runbook (ADR-009)

If Cloudflare D1 free daily quota is exceeded by viral traffic, migrate seamlessly to PostgreSQL and Medusa without touching storefront or 3D boutique code:

1. **Step 1:** Implement `PostgresProductRepository`, `PostgresOrderRepository`, and `PostgresInventoryRepository` implementing the existing ports:
   - `IProductRepository`
   - `IOrderRepository`
   - `IInventoryRepository`
2. **Step 2:** Swap the dependency injection container in `apps/storefront/src/app/api/orders/route.ts` to instantiate the Postgres repository.
3. **Step 3:** The storefront, 3D Virtual Boutique, and Crown Agent v1 require **zero lines of code changes** because all interactions proceed strictly through Hexagonal interfaces.

---

## 5. Security & Incident Protocols

1. **Tampered WhatsApp URL Detection:**
   - If an order URL signature mismatch occurs, Crown Agent v1 logs a security warning event and routes the customer to manual concierge review.
2. **High-Risk Actions (HITL Gate):**
   - No autonomous refund, catalog price decrease > 15%, or customer data export may be executed without administrator sign-off in `/admin/orders`.
