# Graphics Architecture Specification
## Crown Perfume & Attar — Technical Rendering & Pipeline Topology

This document details the rendering architecture, layer boundaries, and execution models governing 3D scenes, custom shaders, and motion choreography.

---

### System Topology

```mermaid
graph TD
    subgraph UI_Layer ["Next.js Experience Layer (React 19 / Tailwind CSS)"]
        Nav["Navigation Bar & Command Bar"]
        Dossier["In-World Product Dossier (HUD)"]
        Cart["Cart Drawer & Checkout Overlay"]
        Fallbacks["2D Fallback Gallery & High-Res Plates"]
    end

    subgraph Graphics_Pipeline ["Crown Graphics Engine"]
        Renderer["Three.js WebGLRenderer (Antialias, sRGB, ACESFilmicToneMapping)"]
        Scene["Scene Graph (Hierarchical Nodes, Culling, Fog)"]
        Camera["PerspectiveCamera (Adaptive FOV, Lerp Damping)"]
    end

    subgraph Shader_Subsystems ["Custom Shader Subsystems (GLSL)"]
        LiquidGold["Liquid Gold Flow & Caustics"]
        Arabesque["Girih 8-Fold Geometric Inlay"]
        GlassIridescence["Thin-Film Optical Dispersion"]
        VolumetricScatter["Atmospheric Raymarching & Dust"]
        CurlParticles["Bakhoor Curl-Noise Smoke Emitter"]
    end

    subgraph Hardware_Abstractions ["Hardware & Device Layer"]
        WebGL2["WebGL2 Context (Hardware Accelerated)"]
        Fall2D["Canvas2D / High-DPI Static WebP"]
        PerfGuard["Adaptive DPR (0.75x - 2.0x, FPS Monitoring)"]
    end

    UI_Layer --> Graphics_Pipeline
    Graphics_Pipeline --> Shader_Subsystems
    Shader_Subsystems --> WebGL2
    Graphics_Pipeline --> PerfGuard
    PerfGuard -.->|DPR Throttle or Context Loss| Fall2D
```

---

### Core Architectural Decisions

1. **Native Three.js Integration (Zero Framework Bloat):**
   - We utilize native Three.js constructs rather than wrapping with heavyweight abstractions when building specialized custom shader passes. This eliminates React reconciler overhead inside animation tick loops.

2. **Hierarchical Render Loop Management:**
   - Single `requestAnimationFrame` loop per active canvas.
   - Dynamic pause (`cancelAnimationFrame`) when tabs lose visibility (`document.visibilityState === 'hidden'`).
   - Strict resource disposal: Geometries, Materials, and Textures invoke `.dispose()` on component unmount.

3. **Color Science & Tone Mapping:**
   - **Tone Mapping:** `THREE.ACESFilmicToneMapping` with exposure tuned to `1.2`.
   - **Color Space:** `THREE.SRGBColorSpace` ensuring gold hues, emerald velvet, and crystal refractions accurately match luxury photography.

4. **Adaptive Resolution & Mobile Throttling:**
   - Desktop: `renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))`.
   - Mobile: Default DPR `Math.min(window.devicePixelRatio, 1.5)`, dynamic downscaling to `1.0` if frame time exceeds 16.6ms for 60 consecutive frames.
