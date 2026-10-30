# CROWN PERFUME & ATTAR — COST REGISTER (INR)
**Date:** 2026-10-30  
**Status:** ZERO-FIXED-COST MODEL AUDITED & CONFIRMED  
**Currency:** Indian Rupees (₹ INR)  

---

## 1. Fixed Monthly Infrastructure Costs (Perpetual Free Tiers)

| Infrastructure Service | Provider | Published Free Tier Allowance | Crown Estimated Consumption (Monthly) | Fixed Monthly Cost (INR) |
|---|---|---|---|---|
| **Web & App Hosting** | **Cloudflare Pages** | Unlimited bandwidth, 500 builds/month, 20,000 files/deploy | 20 builds/month, ~45 GB bandwidth | **₹0.00** |
| **Edge Compute & APIs** | **Cloudflare Workers** | 100,000 requests/day (~3,000,000 requests/month) | ~25,000 requests/day (~750,000/mo) | **₹0.00** |
| **Serverless Database** | **Cloudflare D1** | 5,000,000 row reads/day, 100,000 row writes/day, 500 MB storage | ~350,000 reads/day, ~2,000 writes/day, ~25 MB storage | **₹0.00** |
| **3D & Media Storage** | **Cloudflare R2** | 10 GB storage, 10M Class B reads/mo, 1M Class A writes/mo, **₹0 egress fees** | ~1.5 GB storage (3D GLBs + 4K textures), ~150,000 reads/mo | **₹0.00** |
| **Source Control & CI/CD** | **GitHub** | Unlimited public/private repos, 2,000 Actions minutes/month | ~120 Actions minutes/month | **₹0.00** |
| **AI Inference Engine** | **Gemini API (Free Tier)** | 15 RPM, 1,000,000 TPM, 1,500 Requests/day (Gemini 1.5/2.0 Flash) | ~120 requests/day (advisory & concierge summaries) | **₹0.00** |
| **SSL / TLS Certificate** | **Cloudflare Universal SSL** | Unlimited edge certificates, automated renewal, HTTP/3 support | Automated managed certificate | **₹0.00** |
| **DDoS & Web Shield** | **Cloudflare WAF (Free)** | Unmetered DDoS mitigation, bot fight mode | Standard edge filtering | **₹0.00** |
| **First-Party Analytics** | **Crown SQLite Engine** | Unlimited internal edge event capture via Cloudflare D1 | ~10,000 events/day batched | **₹0.00** |
| **Total Fixed Monthly Hosting Cost** | — | — | — | **₹0.00 INR / month** |

---

## 2. Variable (Per-Transaction / Success-Only) Costs

These costs only occur when an actual customer completes a purchase. They are deducted directly from customer revenue, requiring zero upfront investment:

| Operational Service | Partner / Provider | Commercial Model | Cost Per Order (INR Example for ₹1,999 Sale) |
|---|---|---|---|
| **Domestic Payment Gateway** | **Razorpay / Cashfree** | 2.0% + 18% GST per successful transaction (₹0 setup, ₹0 annual) | ~₹47.18 on a ₹1,999 order |
| **WhatsApp Customer Handoff** | **Direct `wa.me` Protocol** | Uses standard web hyperlinks (`https://wa.me/...`) with pre-filled cart payload | **₹0.00** (Zero API cost) |
| **Official WhatsApp Business API** | **Meta Cloud API** *(Optional)* | 1,000 free service (user-initiated) conversations every month | **₹0.00** for first 1,000 monthly customer support conversations |
| **Domestic Pan-India Shipping** | **Shiprocket / Delhivery** | Pay-as-you-go based on package weight (e.g. 500g: ~₹45 - ₹65 depending on zone) | Fully passed through to customer or absorbed in retail markup |

---

## 3. One-Time Setup Assets (Preserving Customer Ownership)

| Asset Description | Ownership Holder | Estimated Market Cost | Notes |
|---|---|---|---|
| **Custom Domain Name** (e.g., `crownperfumes.in` or `.com`) | Customer-Owned Registrar (Cloudflare Registrar / Namecheap / GoDaddy) | ~₹750 – ₹1,100 / year | Direct customer ownership; zero agency lock-in; at-cost renewal via Cloudflare Registrar. |

---

## 4. Financial Audit Verdict

Crown Perfume & Attar achieves a **true 100% Zero-Fixed-Cost operating threshold**:
- **Fixed Monthly Burn Rate:** **₹0.00 INR**
- **Hosting & Infrastructure Risk:** **Zero**
- **Autonomous Spend Vulnerability:** **Zero** (no recurring credits or unbounded cloud APIs connected).

