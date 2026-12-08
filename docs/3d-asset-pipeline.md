# 3D Asset Pipeline & Geometry Optimization
## Crown Perfume & Attar — Asset Specification & GLTF/GLB Guidelines

This document details the procedural geometry pipeline, polygon budgets, texture compression, and PBR material setup.

---

### 1. Polygon & Geometry Budgets

| Asset Type | Target Triangle Count | Max Texture Resolution | Draw Call Budget | Technique |
| :--- | :--- | :--- | :--- | :--- |
| **50ml Perfume Flacon** | 2,400 - 4,800 tris | Procedural / 1024x1024 WebP | 2 calls (Glass + Metal Cap) | Procedural Lathe / Extrude + PBR |
| **10ml Attar Tola** | 1,800 - 3,200 tris | Procedural / 1024x1024 WebP | 2 calls (Cut crystal + Wand) | Procedural Cylinder / Bevels |
| **Boutique Architecture** | 8,000 - 15,000 tris | Procedural tile & noise | 6-8 calls total | Instanced pillars, merged wall buffers |
| **Particle Systems** | 150 - 400 points | Procedural particle point sprite | 1 instanced call | BufferGeometry with Float32Array positions |

---

### 2. Texture & Material Rules

- **Zero Uncompressed PNG/JPG Textures in 3D:** Textures are either procedural (zero network weight) or WebP/Basis Universal compressed.
- **Physical Materials:** Use `THREE.MeshPhysicalMaterial` for high-end refractive glass (`transmission: 0.95`, `roughness: 0.05`, `ior: 1.52`, `thickness: 0.8`) and `THREE.MeshStandardMaterial` for metals (`metalness: 0.95`, `roughness: 0.15`).
- **Texture Packing:** Roughness, metalness, and ambient occlusion packed into single RMA texture channels where applicable.
