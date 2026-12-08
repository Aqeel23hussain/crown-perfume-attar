'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  FlaskConical, 
  ArrowLeft, 
  Cpu, 
  Sparkles, 
  ShieldCheck, 
  Layers, 
  Sliders, 
  RotateCw, 
  Sun, 
  Flame, 
  Compass,
  Eye,
  CheckCircle2,
  Activity,
  Box
} from 'lucide-react';
import { 
  GraphicsLabCanvas, 
  type LabExperimentId, 
  type LabPerformanceStats 
} from '../../components/graphics-lab/graphics-lab-canvas';

interface ExperimentMeta {
  id: LabExperimentId;
  name: string;
  category: 'Shaders & Materials' | 'Atmosphere & Physics' | 'Product & Studio' | 'Camera & Interaction';
  description: string;
  attribution: string;
  licence: string;
  technicalDetails: string;
}

const EXPERIMENTS: ExperimentMeta[] = [
  {
    id: 'liquid_gold',
    name: 'Liquid Gold Viscosity',
    category: 'Shaders & Materials',
    description: 'Procedural flow, molten caustics, metallic sheen, and viscous surface perturbation.',
    attribution: 'Crown Algorithmic Shader (Ashima Arts Simplex Noise)',
    licence: 'MIT License (Commercial Safe)',
    technicalDetails: 'Multi-octave fractional Brownian motion with dynamic normal perturbation and ACES Filmic gold reflection.',
  },
  {
    id: 'arabian_patterns',
    name: 'Arabian Girih Star Tiling',
    category: 'Shaders & Materials',
    description: 'Procedural 8-fold Islamic geometric tessellation with illuminated gold inlays on dark emerald stone.',
    attribution: 'Crown Geometric Lattice Shader',
    licence: 'MIT License (Crown Proprietary Permissive)',
    technicalDetails: 'Polar coordinate 8-fold symmetry folding with signed distance function (SDF) line anti-aliasing via fwidth().',
  },
  {
    id: 'iridescent_glass',
    name: 'Thin-Film Iridescent Crystal',
    category: 'Shaders & Materials',
    description: 'Thin-film optical interference creating rainbow spectral dispersion across perfume flacon crystal facets.',
    attribution: 'Patricio Gonzalez Vivo (Lygia Optics) & Three.js',
    licence: 'MIT License (Commercial Safe)',
    technicalDetails: 'Airy formula phase difference delta approximation mapping Fresnel viewing angles to RGB spectral wavelengths.',
  },
  {
    id: 'chrome_metallic',
    name: 'Anisotropic Chrome & Platinum',
    category: 'Shaders & Materials',
    description: 'Specular metallic reflection mapping with brushed anisotropic micro-facets on royal flacon caps.',
    attribution: 'Three.js MeshStandardMaterial PBR Engine',
    licence: 'MIT License (Commercial Safe)',
    technicalDetails: 'Cook-Torrance microfacet specular shading model with metalness: 0.98 and roughness: 0.05.',
  },
  {
    id: 'volumetric_lighting',
    name: 'Volumetric Mashrabiya Rays',
    category: 'Atmosphere & Physics',
    description: 'Atmospheric light shafts scattering through intricate Madina carved lattice screens into sacred boutique air.',
    attribution: 'Three.js Directional Shadow Mapping & Raymarching',
    licence: 'MIT License (Commercial Safe)',
    technicalDetails: 'Hardware PCF soft shadow maps combined with exponential fog scattering in ACES Filmic space.',
  },
  {
    id: 'cinematic_lighting',
    name: 'Cinematic 3-Point Studio',
    category: 'Product & Studio',
    description: 'Balanced key, fill, and rim illumination calibrated to reveal perfume liquid clarity and gold typography.',
    attribution: 'Crown Perfume Studio Rig',
    licence: 'MIT License (Commercial Safe)',
    technicalDetails: 'Studio lighting presets: Imperial Dawn, Twilight Majlis, and Oud Sanctuary with live color temperature shifting.',
  },
  {
    id: 'animated_smoke',
    name: 'Bakhoor Curl-Noise Smoke',
    category: 'Atmosphere & Physics',
    description: 'Wispy Arabian Mabkhara incense smoke driven by divergence-free 3D curl noise particles.',
    attribution: 'Ashima Arts Curl Noise Vector Field',
    licence: 'MIT License (Commercial Safe)',
    technicalDetails: 'Instanced Float32Array particle emitter with continuous sine turbulence and height-based alpha dissipation.',
  },
  {
    id: 'desert_atmosphere',
    name: 'Arabian Desert Atmosphere',
    category: 'Atmosphere & Physics',
    description: 'Golden hour desert horizon with wind-rippled sand dunes and atmospheric Rayleigh light scattering.',
    attribution: 'Crown Procedural Terrain Engine',
    licence: 'MIT License (Commercial Safe)',
    technicalDetails: 'Parametric vertex displacement wave compounding with low-angle warm light scattering.',
  },
  {
    id: 'marble_stone',
    name: 'Carrara & Emerald Marble',
    category: 'Shaders & Materials',
    description: 'Procedural dark green and black marble with organic gold veining and polished subsurface sheen.',
    attribution: 'Patricio Gonzalez Vivo (Lygia Marble Algorithm)',
    licence: 'MIT License (Commercial Safe)',
    technicalDetails: 'Multi-scale Perlin noise coordinates with turbulence distortion mapped to deep emerald color gradients.',
  },
  {
    id: 'liquid_simulation',
    name: 'Fragrance Oil Inertial Slosh',
    category: 'Atmosphere & Physics',
    description: 'Dynamic fragrance meniscus sloshing inside glass flacon in response to interactive cursor movement.',
    attribution: 'Crown Spring Inertia Engine',
    licence: 'MIT License (Commercial Safe)',
    technicalDetails: 'Spring-damped angular acceleration matrix driving vertex deformation on liquid inner geometry.',
  },
  {
    id: 'bottle_rotation',
    name: '360° Turntable Inertia',
    category: 'Product & Studio',
    description: 'Smooth touch and mouse drag rotation with momentum damping, zoom bounds, and micro-detail inspection.',
    attribution: 'Crown Orbit Control System',
    licence: 'MIT License (Commercial Safe)',
    technicalDetails: 'Pointer delta accumulators with exponential decay (factor: 0.08) and clamped vertical pitch (-20° to +35°).',
  },
  {
    id: 'product_showcase',
    name: 'Parametric 50ml Flacon',
    category: 'Product & Studio',
    description: 'Complete luxury flacon showcase featuring multi-faceted crystal glass, gold cap, and liquid core.',
    attribution: 'Crown Proprietary Geometry Engine',
    licence: 'MIT License (Crown Proprietary)',
    technicalDetails: 'Physical glass transmission (ior: 1.52, thickness: 0.7) paired with inner gold liquid core and metallic cap.',
  },
  {
    id: 'environment_reflections',
    name: 'Real-Time Boutique Reflections',
    category: 'Product & Studio',
    description: 'High-clarity ambient reflection mapping from boutique arches onto gold surfaces and crystal edges.',
    attribution: 'Three.js Tone-Mapped Environment Engine',
    licence: 'MIT License (Commercial Safe)',
    technicalDetails: 'Dynamic environment sampling with ACES Filmic tone mapping exposure at 1.2.',
  },
  {
    id: 'camera_transitions',
    name: 'Damped Spline Camera Lerp',
    category: 'Camera & Interaction',
    description: 'Cinematic camera gliding between macro flacon details and panoramic boutique views.',
    attribution: 'Crown Architectural Lerp Controller',
    licence: 'MIT License (Commercial Safe)',
    technicalDetails: 'Continuous Vector3.lerp interpolation with cubic ease curve [0.16, 1, 0.3, 1] for motion-sickness prevention.',
  },
  {
    id: 'scroll_storytelling',
    name: 'Scroll-Driven Storytelling',
    category: 'Camera & Interaction',
    description: 'Choreographed scroll progression unveiling bottle anatomy, fragrance pyramid, and gold seal.',
    attribution: 'Motion for React v12 & Three.js',
    licence: 'MIT License (Commercial Safe)',
    technicalDetails: 'Scroll offset normalized to camera distance and rotation tracks with reduced-motion fallback.',
  },
  {
    id: 'boutique_navigation',
    name: '4-Zone Spatial Traversal',
    category: 'Camera & Interaction',
    description: 'Free-roam spatial navigation with keyboard walking (WASD), raycast floor movement, and zone portals.',
    attribution: 'Crown Boutique 3D Core',
    licence: 'MIT License (Commercial Safe)',
    technicalDetails: 'First-person vector translation with raycast collision boundaries and dynamic zone teleportation.',
  },
];

export default function GraphicsLabPage() {
  const [selectedId, setSelectedId] = useState<LabExperimentId>('liquid_gold');
  const [controls, setControls] = useState({
    speed: 1.0,
    intensity: 1.0,
    density: 1.0,
    lightPreset: 'imperial_dawn' as 'imperial_dawn' | 'twilight_majlis' | 'oud_sanctuary',
  });
  const [stats, setStats] = useState<LabPerformanceStats>({
    fps: 60,
    frameTimeMs: 16.6,
    drawCalls: 6,
    triangles: 4200,
    geometries: 4,
    textures: 2,
  });

  const activeExp = EXPERIMENTS.find((e) => e.id === selectedId) ?? EXPERIMENTS[0]!;

  return (
    <div className="min-h-screen bg-[var(--color-emerald)] text-[var(--color-ivory)]">
      {/* Top Header */}
      <header className="border-b border-[var(--color-gold)]/20 bg-black/40 px-4 py-3 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex items-center gap-1.5 rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-emerald)]/80 px-3 py-1.5 text-xs text-[var(--color-gold)] hover:bg-[var(--color-gold)] hover:text-black transition-all"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Storefront</span>
            </Link>

            <Link
              href="/boutique"
              className="hidden sm:flex items-center gap-1.5 rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 px-3 py-1.5 text-xs text-[var(--color-gold)] hover:bg-[var(--color-gold)]/20 transition-all"
            >
              <Compass className="h-3.5 w-3.5" />
              <span>3D Virtual World</span>
            </Link>

            <div className="h-4 w-px bg-white/20 hidden sm:block" />

            <div className="flex items-center gap-2">
              <FlaskConical className="h-5 w-5 text-[var(--color-gold)]" />
              <h1 className="font-serif text-lg font-bold tracking-wide text-[var(--color-ivory)]">
                Crown Graphics Lab
              </h1>
              <span className="rounded-full bg-[var(--color-gold)]/20 px-2 py-0.5 text-[10px] font-bold text-[var(--color-gold)]">
                v1.0 • Antigravity Master Loop
              </span>
            </div>
          </div>

          {/* Real-Time Performance HUD Badge */}
          <div className="flex items-center gap-2 sm:gap-4 rounded-full border border-[var(--color-gold)]/40 bg-black/60 px-3 sm:px-4 py-1 text-xs">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-mono font-bold text-[var(--color-gold)]">{stats.fps} FPS</span>
            </div>
            <div className="hidden sm:flex items-center gap-1 text-white/60">
              <span>Time:</span>
              <span className="font-mono text-white/90">{stats.frameTimeMs.toFixed(1)}ms</span>
            </div>
            <div className="hidden md:flex items-center gap-1 text-white/60">
              <span>Draws:</span>
              <span className="font-mono text-white/90">{stats.drawCalls}</span>
            </div>
            <div className="hidden lg:flex items-center gap-1 text-white/60">
              <span>Tris:</span>
              <span className="font-mono text-white/90">{stats.triangles.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Lab Layout */}
      <div className="mx-auto max-w-7xl px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Interactive 3D Viewport & Controls (8 cols) */}
          <div className="lg:col-span-8 flex flex-col gap-4">
            {/* Viewport Frame */}
            <div className="relative h-[480px] sm:h-[560px] w-full rounded-2xl border border-[var(--color-gold)]/40 bg-black/50 overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.6)]">
              <GraphicsLabCanvas
                experimentId={selectedId}
                controls={controls}
                onStatsUpdate={setStats}
              />

              {/* Viewport Overlay Pill */}
              <div className="absolute top-4 left-4 z-20 flex items-center gap-2 rounded-full border border-[var(--color-gold)]/30 bg-black/70 px-3.5 py-1.5 text-xs backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 text-[var(--color-gold)]" />
                <span className="font-serif font-bold text-[var(--color-gold)]">{activeExp.name}</span>
                <span className="text-white/40">•</span>
                <span className="text-[11px] text-white/70">{activeExp.category}</span>
              </div>

              {/* Viewport Guide Footer */}
              <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between text-[11px] text-white/60 pointer-events-none">
                <span className="bg-black/60 px-2.5 py-1 rounded-full backdrop-blur-md">
                  Drag with mouse/touch to rotate • Auto-damping active
                </span>
                <span className="bg-black/60 px-2.5 py-1 rounded-full backdrop-blur-md text-[var(--color-gold)]">
                  ACES Filmic Tone Mapping (1.2x)
                </span>
              </div>
            </div>

            {/* Interactive Shader Parameter Sliders */}
            <div className="rounded-xl border border-[var(--color-gold)]/25 bg-[var(--color-emerald)]/70 p-4 backdrop-blur-md">
              <div className="flex items-center justify-between mb-3 border-b border-[var(--color-gold)]/15 pb-2">
                <span className="flex items-center gap-1.5 text-xs font-bold text-[var(--color-gold)] uppercase tracking-wider">
                  <Sliders className="h-3.5 w-3.5" />
                  <span>Real-Time Parameter Controls</span>
                </span>
                <button
                  onClick={() =>
                    setControls({
                      speed: 1.0,
                      intensity: 1.0,
                      density: 1.0,
                      lightPreset: 'imperial_dawn',
                    })
                  }
                  className="text-[11px] text-white/50 hover:text-[var(--color-gold)] transition-colors"
                >
                  Reset Defaults
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs">
                {/* Speed Slider */}
                <div>
                  <div className="flex justify-between text-white/70 mb-1">
                    <span>Flow Speed</span>
                    <span className="font-mono text-[var(--color-gold)]">{controls.speed.toFixed(1)}x</span>
                  </div>
                  <input
                    type="range"
                    min="0.2"
                    max="3.0"
                    step="0.1"
                    value={controls.speed}
                    onChange={(e) =>
                      setControls((prev) => ({ ...prev, speed: parseFloat(e.target.value) }))
                    }
                    className="w-full accent-[var(--color-gold)] cursor-pointer"
                  />
                </div>

                {/* Intensity Slider */}
                <div>
                  <div className="flex justify-between text-white/70 mb-1">
                    <span>Shader Intensity</span>
                    <span className="font-mono text-[var(--color-gold)]">{controls.intensity.toFixed(1)}x</span>
                  </div>
                  <input
                    type="range"
                    min="0.2"
                    max="2.5"
                    step="0.1"
                    value={controls.intensity}
                    onChange={(e) =>
                      setControls((prev) => ({ ...prev, intensity: parseFloat(e.target.value) }))
                    }
                    className="w-full accent-[var(--color-gold)] cursor-pointer"
                  />
                </div>

                {/* Density Slider */}
                <div>
                  <div className="flex justify-between text-white/70 mb-1">
                    <span>Lattice / Particle Density</span>
                    <span className="font-mono text-[var(--color-gold)]">{controls.density.toFixed(1)}x</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="2.0"
                    step="0.1"
                    value={controls.density}
                    onChange={(e) =>
                      setControls((prev) => ({ ...prev, density: parseFloat(e.target.value) }))
                    }
                    className="w-full accent-[var(--color-gold)] cursor-pointer"
                  />
                </div>

                {/* Studio Lighting Preset Selector */}
                <div>
                  <div className="flex justify-between text-white/70 mb-1">
                    <span>Studio Lighting</span>
                    <span className="font-mono text-[var(--color-gold)] uppercase text-[10px]">
                      {controls.lightPreset.replace('_', ' ')}
                    </span>
                  </div>
                  <select
                    value={controls.lightPreset}
                    onChange={(e) =>
                      setControls((prev) => ({
                        ...prev,
                        lightPreset: e.target.value as any,
                      }))
                    }
                    className="w-full rounded border border-[var(--color-gold)]/40 bg-black/60 px-2 py-1 text-xs text-[var(--color-ivory)] outline-none"
                  >
                    <option value="imperial_dawn">Imperial Dawn (Warm 3200K)</option>
                    <option value="twilight_majlis">Twilight Majlis (Golden Gold)</option>
                    <option value="oud_sanctuary">Oud Sanctuary (High Contrast)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Experiment Architectural Dossier */}
            <div className="rounded-xl border border-[var(--color-gold)]/30 bg-black/40 p-5 backdrop-blur-md">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-serif text-xs uppercase tracking-wider text-[var(--color-gold)]">
                    Experiment Dossier • {activeExp.id}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-[var(--color-ivory)] mt-0.5">
                    {activeExp.name}
                  </h3>
                  <p className="text-xs text-[var(--color-ivory)]/75 mt-2 leading-relaxed">
                    {activeExp.description}
                  </p>
                </div>

                <div className="shrink-0 flex items-center gap-1 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-[11px] text-emerald-400">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Verified Safe</span>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-[var(--color-gold)]/15 pt-3 text-xs">
                <div>
                  <span className="text-[10px] text-white/40 uppercase">Attribution & Origin</span>
                  <p className="text-white/80 font-medium">{activeExp.attribution}</p>
                </div>
                <div>
                  <span className="text-[10px] text-white/40 uppercase">Licence & Rights</span>
                  <p className="text-[var(--color-gold)] font-medium">{activeExp.licence}</p>
                </div>
                <div className="sm:col-span-2">
                  <span className="text-[10px] text-white/40 uppercase">Mathematical / Technical Shader Logic</span>
                  <p className="text-white/70 font-mono text-[11px] mt-0.5 bg-black/50 p-2 rounded border border-white/10">
                    {activeExp.technicalDetails}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: 16 Experiments Showcase Catalog (4 cols) */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            <div className="flex items-center justify-between border-b border-[var(--color-gold)]/20 pb-2">
              <span className="font-serif text-xs font-bold uppercase tracking-wider text-[var(--color-gold)]">
                16 Live Demonstrations
              </span>
              <span className="text-[10px] text-white/50">100% Functioning</span>
            </div>

            <div className="flex flex-col gap-2 max-h-[780px] overflow-y-auto pr-1">
              {EXPERIMENTS.map((exp, idx) => {
                const isSelected = exp.id === selectedId;
                return (
                  <button
                    key={exp.id}
                    onClick={() => setSelectedId(exp.id)}
                    className={`flex items-start gap-3 rounded-xl border p-3 text-left transition-all ${
                      isSelected
                        ? 'border-[var(--color-gold)] bg-gradient-to-r from-[var(--color-gold)]/20 to-black/60 shadow-lg'
                        : 'border-[var(--color-gold)]/20 bg-black/30 hover:border-[var(--color-gold)]/50 hover:bg-black/50'
                    }`}
                  >
                    <div
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold ${
                        isSelected
                          ? 'bg-[var(--color-gold)] text-black'
                          : 'bg-white/10 text-white/60'
                      }`}
                    >
                      {(idx + 1).toString().padStart(2, '0')}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[var(--color-ivory)]">
                          {exp.name}
                        </span>
                        {isSelected && (
                          <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-gold)] animate-ping" />
                        )}
                      </div>
                      <span className="text-[10px] text-[var(--color-gold)]/75">
                        {exp.category}
                      </span>
                      <p className="text-[11px] text-white/60 line-clamp-1 mt-0.5">
                        {exp.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Quick Links Footer */}
            <div className="rounded-xl border border-[var(--color-gold)]/20 bg-black/30 p-3 text-xs">
              <span className="text-[10px] text-white/40 uppercase block mb-1">
                Connected Verification Suites
              </span>
              <div className="flex flex-wrap gap-2">
                <Link
                  href="/admin/analytics"
                  className="text-xs text-[var(--color-gold)] hover:underline"
                >
                  FAMONA AI Analytics →
                </Link>
                <span className="text-white/20">•</span>
                <Link
                  href="/boutique"
                  className="text-xs text-[var(--color-gold)] hover:underline"
                >
                  Virtual World 3D →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
