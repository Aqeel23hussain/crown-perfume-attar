# Shader Catalogue & GLSL Technical Reference
## Crown Perfume & Attar — Custom Procedural Shaders

This catalogue documents all custom GLSL shaders engineered for the Crown Virtual Fragrance World and the Crown Graphics Lab.

---

### 1. Liquid Gold Viscosity Shader (`LiquidGoldMaterial`)

* **Purpose:** Simulates the molten, swirling gold sheen of royal attar oil and gilded flacon accents.
* **Algorithm:** Multi-octave fractional Brownian motion (fBm) perturbing a surface normal, layered with metallic reflection mapping and specular falloff.
* **Uniforms:**
  - `uTime (float)`: Continuous animation timeline
  - `uBaseColor (vec3)`: `#C5A059` (Imperial Gold)
  - `uHighlightColor (vec3)`: `#F5E6C8` (Gilded Sheen)
  - `uSpeed (float)`: Fluid flow rate
  - `uViscosity (float)`: Perturbation scale (default: 2.4)

### 2. Arabian Geometric Girih Shader (`GirihPatternMaterial`)

* **Purpose:** Renders an infinite, non-repeating procedural 8-point Islamic star geometric lattice with illuminated gold lines.
* **Algorithm:** Polar coordinate transformation, symmetry fold (`mod(atan(p.y, p.x), PI/4.0)`), and line signed distance function (SDF) with anti-aliased edge smoothing via `fwidth()`.
* **Uniforms:**
  - `uScale (float)`: Lattice density (default: 8.0)
  - `uLineWidth (float)`: Stroke thickness
  - `uGlow (float)`: Pulsing emission along geometry lines
  - `uGoldColor (vec3)`: `#D4AF37`
  - `uBgColor (vec3)`: `#041812` (Midnight Emerald)

### 3. Iridescent Thin-Film Crystal Shader (`IridescentGlassMaterial`)

* **Purpose:** Captures the rainbow oil-slick sheen and light dispersion across high-clarity perfume crystal bottles.
* **Algorithm:** Airy formula approximation for thin-film interference calculating phase difference $\Delta = \frac{4\pi d}{\lambda} \cos(\theta_t)$, mapping view angle to spectral RGB wavelengths.
* **Uniforms:**
  - `uThickness (float)`: Film optical thickness in nm (default: 480.0)
  - `uRefractiveIndex (float)`: Flacon crystal index (1.52)
  - `uBoost (float)`: Iridescence intensity slider

### 4. Bakhoor Curl-Noise Smoke Shader (`BakhoorSmokeMaterial`)

* **Purpose:** Simulates the authentic wispy, atmospheric smoke rising from a traditional Arabian Mabkhara incense burner.
* **Algorithm:** 3D Simplex Curl-Noise vector field driving particle velocities without divergent volume loss, paired with soft alpha depth fading.
* **Uniforms:**
  - `uTime (float)`: Temporal evolution
  - `uTurbulence (float)`: Curl frequency
  - `uDissipation (float)`: Height-based opacity fade

### 5. Sand & Desert Atmosphere Shader (`DesertAtmosphereMaterial`)

* **Purpose:** Atmospheric haze, golden hour horizon scattering, and rippling dunes procedural vertex displacement.
* **Algorithm:** Sinusoidal wave compounding with Mie scattering approximation for low-angle Arabian sunbeams.
