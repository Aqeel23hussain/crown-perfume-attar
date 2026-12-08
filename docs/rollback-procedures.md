# Rollback Procedures & Incident Response
## Crown Perfume & Attar — Emergency Graphics Degradation Runbook

This runbook outlines automated and manual procedures to gracefully degrade or roll back graphics systems if GPU exceptions or performance anomalies occur.

---

### 1. Automated Client-Side Degradation

The 3D canvas includes autonomous safety guards:

1. **Context Loss Recovery:**
   - On `webglcontextlost`: Event listener catches error, displays user-friendly toast, and auto-switches UI state to `force2DView: true`.
2. **Low-FPS Detection:**
   - If frame time exceeds 33ms (< 30 FPS) for more than 5 seconds continuously, particle counts drop by 50% and DPR scales to 1.0.
   - If frame rate remains below 20 FPS, user receives a gentle prompt to toggle "2D Speed Mode".

---

### 2. Manual Emergency Rollback via Environment Variables

To force all customers onto the 2D catalogue without code deployments:
1. Set `NEXT_PUBLIC_FORCE_2D_MODE=true` in Cloudflare Pages / Next.js environment.
2. Storefront instantly skips WebGL initialization and mounts `<BoutiqueFallback />`.

---

### 3. Git Code Rollback
To revert any graphics integration:
```bash
git checkout HEAD~1 -- apps/storefront/src/components/boutique-3d/
npm run build
```
The architecture maintains complete decoupling: removing the 3D canvas never breaks cart, inventory, checkout, or admin routes.
