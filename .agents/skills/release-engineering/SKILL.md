---
name: release-engineering
description: Validate deployment bundles, Cloudflare free-tier quotas, database migrations, backups, and rollback runbooks for Crown Perfume & Attar.
---

# Release Engineering & Deployment Skill

## Purpose & Scope
This skill governs the compilation, quota verification, database migration execution, and release procedures for Cloudflare Pages and Workers.

## Release Gate Criteria
1. **Compilation & Typecheck:** `npm run build` and `tsc --noEmit` must complete with zero errors and zero warnings.
2. **Cloudflare Free-Tier Boundary Audit:**
   - Worker bundle size < 1MB compressed.
   - Max single static file size < 25 MiB (large 3D models routed to R2).
   - Expected daily worker invocations within 100,000 requests/day budget.
   - Expected D1 database operations within 5,000,000 row reads / 100,000 row writes.
3. **Database Migration Safety:**
   - Drizzle migrations must be forward-compatible and idempotent.
   - Rollback SQL script prepared and verified prior to applying production schema changes.
4. **Secret Scanning:**
   - Verify that no API keys, private credentials, or test tokens exist in committed code or public assets.
5. **Runbook Documentation:**
   - Every production release must have an entry in `docs/RUNBOOK.md` detailing migration steps, smoke testing, and rollback instructions.

