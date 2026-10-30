---
name: commerce-implementation
description: Follow and enforce commerce domain invariants, integer paise monetary calculations, and dual checkout protocols for Crown Perfume & Attar.
---

# Commerce Implementation Skill

## Purpose & Scope
This skill governs the implementation of product catalog, inventory management, cart state, order life-cycle, payment verification, and Indian domestic shipping.

## Non-Negotiable Commerce Invariants
1. **Integer Paise Financial Storage & Math:**
   - All currency values in the database, API contracts, and calculations are strictly stored in integer paise (`1 INR = 100 paise`).
   - Use the branded type `Paise`. Never perform floating-point currency arithmetic (`0.1 + 0.2` errors are prohibited).
2. **Server-Authoritative Pricing & Stock:**
   - Client applications submit product IDs and quantities; the server recomputes prices, discounts, taxes, and shipping from the authoritative database.
   - Client-submitted price fields are strictly rejected.
3. **Atomic Stock Reservation:**
   - Inventory decrements must occur inside database transactions. Over-selling an item is an architectural failure.
4. **Idempotency Keys:**
   - Every checkout attempt, webhook notification, and inventory mutation must supply an idempotency key to prevent duplicate charge or double order creation.
5. **Gateway Signature Verification:**
   - Payment status may only transition from `PENDING` to `PAID` after verifying gateway webhook cryptographic signatures using `crypto.timingSafeEqual` with HMAC-SHA256.
6. **WhatsApp Assisted Order Integrity:**
   - WhatsApp order links must contain an HMAC signature of the cart payload to detect URL tampering.

