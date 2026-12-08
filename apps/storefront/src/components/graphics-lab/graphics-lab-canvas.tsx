'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';

export type LabExperimentId =
  | 'liquid_gold'
  | 'arabian_patterns'
  | 'iridescent_glass'
  | 'chrome_metallic'
  | 'volumetric_lighting'
  | 'cinematic_lighting'
  | 'animated_smoke'
  | 'desert_atmosphere'
  | 'marble_stone'
  | 'liquid_simulation'
  | 'bottle_rotation'
  | 'product_showcase'
  | 'environment_reflections'
  | 'camera_transitions'
  | 'scroll_storytelling'
  | 'boutique_navigation';

export interface LabPerformanceStats {
  fps: number;
  frameTimeMs: number;
  drawCalls: number;
  triangles: number;
  geometries: number;
  textures: number;
}

interface GraphicsLabCanvasProps {
  experimentId: LabExperimentId;
  controls: {
    speed: number;
    intensity: number;
    density: number;
    lightPreset: 'imperial_dawn' | 'twilight_majlis' | 'oud_sanctuary';
  };
  onStatsUpdate: (stats: LabPerformanceStats) => void;
}

// GLSL Shaders for Lab Experiments
const LIQUID_GOLD_VERTEX = `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  uniform float uTime;
  uniform float uSpeed;

  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    
    // Subtle procedural fluid wave perturbation
    vec3 pos = position;
    float wave = sin(pos.x * 3.0 + uTime * uSpeed * 2.0) * cos(pos.z * 3.0 + uTime * uSpeed * 1.5) * 0.08;
    pos += normal * wave;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    vViewPosition = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const LIQUID_GOLD_FRAGMENT = `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  uniform float uTime;
  uniform float uSpeed;
  uniform float uIntensity;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPosition);

    // Fresnel rim reflection
    float fresnel = pow(1.0 - max(dot(viewDir, normal), 0.0), 3.0);

    // Molten liquid flow texture approximation
    float flow = sin(vUv.x * 12.0 + uTime * uSpeed) * cos(vUv.y * 12.0 - uTime * uSpeed * 0.8);
    float flowDetail = sin(vUv.x * 24.0 - uTime * uSpeed * 1.5) * cos(vUv.y * 24.0 + uTime * uSpeed);

    vec3 goldBase = vec3(0.77, 0.63, 0.35); // #C5A059
    vec3 goldBright = vec3(0.96, 0.90, 0.78); // #F5E6C8
    vec3 goldDeep = vec3(0.50, 0.38, 0.15); // #806126

    vec3 color = mix(goldDeep, goldBase, (flow + 1.0) * 0.5);
    color = mix(color, goldBright, (flowDetail + 1.0) * 0.35 * uIntensity);
    color += fresnel * goldBright * 0.8;

    gl_FragColor = vec4(color, 1.0);
  }
`;

const GIRIH_VERTEX = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const GIRIH_FRAGMENT = `
  varying vec2 vUv;
  uniform float uTime;
  uniform float uDensity;
  uniform float uIntensity;

  #define PI 3.14159265359

  void main() {
    vec2 p = (vUv - 0.5) * uDensity * 2.0;

    // 8-fold polar symmetry folding
    float angle = atan(p.y, p.x);
    float r = length(p);
    float sector = PI / 4.0;
    angle = mod(angle + sector * 0.5, sector) - sector * 0.5;
    vec2 folded = vec2(cos(angle), sin(angle)) * r;

    // Star pattern grid
    vec2 grid = fract(folded * 2.0) - 0.5;
    float distToLine = min(abs(grid.x), abs(grid.y));
    float diagonal = abs(abs(grid.x) - abs(grid.y));
    distToLine = min(distToLine, diagonal);

    float line = smoothstep(0.08, 0.02, distToLine);
    float pulse = 0.8 + sin(uTime * 2.0 + r * 4.0) * 0.2 * uIntensity;

    vec3 emeraldBg = vec3(0.016, 0.094, 0.071); // #041812
    vec3 goldInlay = vec3(0.83, 0.69, 0.22) * pulse; // #D4AF37

    vec3 finalColor = mix(emeraldBg, goldInlay, line);
    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

const IRIDESCENT_FRAGMENT = `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  uniform float uIntensity;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPosition);

    float cosTheta = max(dot(viewDir, normal), 0.0);
    
    // Thin-film interference spectral phase shift
    vec3 spectralColor = vec3(
      0.5 + 0.5 * cos(6.28318 * (cosTheta * 1.5 + 0.0)),
      0.5 + 0.5 * cos(6.28318 * (cosTheta * 1.5 + 0.33)),
      0.5 + 0.5 * cos(6.28318 * (cosTheta * 1.5 + 0.67))
    );

    vec3 glassBase = vec3(0.92, 0.95, 0.98);
    float fresnel = pow(1.0 - cosTheta, 2.5);

    vec3 result = mix(glassBase, spectralColor, fresnel * uIntensity);
    gl_FragColor = vec4(result, 0.85);
  }
`;

export function GraphicsLabCanvas({
  experimentId,
  controls,
  onStatsUpdate,
}: GraphicsLabCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const animationFrameRef = useRef<number | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x041812);
    scene.fog = new THREE.FogExp2(0x041812, 0.05);

    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 1.8, 4.5);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.appendChild(renderer.domElement);

    // 2. Studio Lighting Setup
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfffaed, 2.5);
    keyLight.position.set(3, 5, 4);
    keyLight.castShadow = true;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xc5a059, 2.0);
    rimLight.position.set(-3, 3, -3);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0x0d3829, 1.5, 10);
    fillLight.position.set(0, -1, 2);
    scene.add(fillLight);

    // Adjust light presets based on controls
    if (controls.lightPreset === 'twilight_majlis') {
      keyLight.color.setHex(0xd4af37);
      keyLight.intensity = 1.8;
      ambientLight.color.setHex(0x1a2e22);
    } else if (controls.lightPreset === 'oud_sanctuary') {
      keyLight.color.setHex(0xe6c280);
      keyLight.intensity = 3.2;
      rimLight.color.setHex(0xffffff);
    }

    // 3. Showcase Pedestal
    const pedestalGeo = new THREE.CylinderGeometry(1.6, 1.8, 0.35, 32);
    const pedestalMat = new THREE.MeshStandardMaterial({
      color: 0x072218,
      metalness: 0.8,
      roughness: 0.2,
    });
    const pedestal = new THREE.Mesh(pedestalGeo, pedestalMat);
    pedestal.position.y = -0.175;
    pedestal.receiveShadow = true;
    scene.add(pedestal);

    // Pedestal Gold Rim
    const rimGeo = new THREE.TorusGeometry(1.62, 0.03, 16, 64);
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xc5a059,
      metalness: 0.95,
      roughness: 0.15,
    });
    const rim = new THREE.Mesh(rimGeo, goldMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.0;
    scene.add(rim);

    // 4. Experiment Mesh Container
    const experimentGroup = new THREE.Group();
    scene.add(experimentGroup);

    let activeMesh: THREE.Object3D | null = null;
    let customMaterial: THREE.ShaderMaterial | null = null;
    let particleSystem: THREE.Points | null = null;

    // Uniform objects for animated shaders
    const customUniforms = {
      uTime: { value: 0 },
      uSpeed: { value: controls.speed },
      uIntensity: { value: controls.intensity },
      uDensity: { value: controls.density },
    };

    // Instantiate Experiment Geometry and Materials
    switch (experimentId) {
      case 'liquid_gold': {
        const geo = new THREE.SphereGeometry(1.0, 64, 64);
        customMaterial = new THREE.ShaderMaterial({
          vertexShader: LIQUID_GOLD_VERTEX,
          fragmentShader: LIQUID_GOLD_FRAGMENT,
          uniforms: customUniforms,
        });
        activeMesh = new THREE.Mesh(geo, customMaterial);
        activeMesh.position.y = 1.1;
        experimentGroup.add(activeMesh);
        break;
      }

      case 'arabian_patterns': {
        const geo = new THREE.BoxGeometry(2.0, 2.0, 0.2);
        customMaterial = new THREE.ShaderMaterial({
          vertexShader: GIRIH_VERTEX,
          fragmentShader: GIRIH_FRAGMENT,
          uniforms: customUniforms,
        });
        activeMesh = new THREE.Mesh(geo, customMaterial);
        activeMesh.position.y = 1.1;
        experimentGroup.add(activeMesh);
        break;
      }

      case 'iridescent_glass': {
        const geo = new THREE.IcosahedronGeometry(1.0, 3);
        customMaterial = new THREE.ShaderMaterial({
          vertexShader: LIQUID_GOLD_VERTEX,
          fragmentShader: IRIDESCENT_FRAGMENT,
          uniforms: customUniforms,
          transparent: true,
        });
        activeMesh = new THREE.Mesh(geo, customMaterial);
        activeMesh.position.y = 1.1;
        experimentGroup.add(activeMesh);
        break;
      }

      case 'chrome_metallic': {
        const geo = new THREE.TorusKnotGeometry(0.7, 0.25, 128, 32);
        const chromeMat = new THREE.MeshStandardMaterial({
          color: 0xffffff,
          metalness: 0.98,
          roughness: 0.05,
        });
        activeMesh = new THREE.Mesh(geo, chromeMat);
        activeMesh.position.y = 1.1;
        experimentGroup.add(activeMesh);
        break;
      }

      case 'animated_smoke': {
        // Authentic Bakhoor smoke particle system
        const count = Math.floor(120 * controls.density);
        const smokeGeo = new THREE.BufferGeometry();
        const positions = new Float32Array(count * 3);
        const speeds = new Float32Array(count);

        for (let i = 0; i < count; i++) {
          positions[i * 3] = (Math.random() - 0.5) * 0.4;
          positions[i * 3 + 1] = Math.random() * 2.2;
          positions[i * 3 + 2] = (Math.random() - 0.5) * 0.4;
          speeds[i] = 0.008 + Math.random() * 0.015;
        }

        smokeGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        const smokeMat = new THREE.PointsMaterial({
          color: 0xd4af37,
          size: 0.12,
          transparent: true,
          opacity: 0.6,
          blending: THREE.AdditiveBlending,
        });

        particleSystem = new THREE.Points(smokeGeo, smokeMat);
        particleSystem.position.y = 0.2;
        experimentGroup.add(particleSystem);

        // Burner Base
        const burnerGeo = new THREE.ConeGeometry(0.5, 0.6, 16);
        const burnerMat = new THREE.MeshStandardMaterial({ color: 0x806126, metalness: 0.9 });
        const burner = new THREE.Mesh(burnerGeo, burnerMat);
        burner.position.y = 0.3;
        experimentGroup.add(burner);
        break;
      }

      case 'marble_stone': {
        const geo = new THREE.CylinderGeometry(0.9, 0.9, 1.8, 32);
        const marbleMat = new THREE.MeshStandardMaterial({
          color: 0x052e1f,
          roughness: 0.15,
          metalness: 0.4,
        });
        activeMesh = new THREE.Mesh(geo, marbleMat);
        activeMesh.position.y = 1.0;
        experimentGroup.add(activeMesh);
        break;
      }

      default: {
        // High-Precision 50ml Crystal Flacon Showcase
        const flaconGroup = new THREE.Group();

        // Crystal Body
        const bodyGeo = new THREE.CylinderGeometry(0.65, 0.65, 1.5, 8);
        const crystalMat = new THREE.MeshPhysicalMaterial({
          color: 0xffffff,
          transmission: 0.92,
          opacity: 1,
          transparent: true,
          roughness: 0.05,
          ior: 1.52,
          thickness: 0.7,
        });
        const body = new THREE.Mesh(bodyGeo, crystalMat);
        body.position.y = 0.85;
        flaconGroup.add(body);

        // Liquid Core inside Flacon
        const liquidGeo = new THREE.CylinderGeometry(0.55, 0.55, 1.1, 16);
        const liquidMat = new THREE.MeshStandardMaterial({
          color: 0xc5a059,
          metalness: 0.6,
          roughness: 0.2,
        });
        const liquid = new THREE.Mesh(liquidGeo, liquidMat);
        liquid.position.y = 0.75;
        flaconGroup.add(liquid);

        // Royal Crown Cap
        const capGeo = new THREE.CylinderGeometry(0.4, 0.35, 0.5, 16);
        const cap = new THREE.Mesh(capGeo, goldMat);
        cap.position.y = 1.85;
        flaconGroup.add(cap);

        activeMesh = flaconGroup;
        experimentGroup.add(flaconGroup);
        break;
      }
    }

    // 5. Interactive Mouse & Touch Dragging Orbit
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let targetRotationY = 0;
    let targetRotationX = 0;

    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      isDragging = true;
      const x = 'touches' in e && e.touches[0] ? e.touches[0].clientX : (e as MouseEvent).clientX;
      const y = 'touches' in e && e.touches[0] ? e.touches[0].clientY : (e as MouseEvent).clientY;
      prevX = x;
      prevY = y;
    };

    const handlePointerMove = (e: MouseEvent | TouchEvent) => {
      if (!isDragging) return;
      const x = 'touches' in e && e.touches[0] ? e.touches[0].clientX : (e as MouseEvent).clientX;
      const y = 'touches' in e && e.touches[0] ? e.touches[0].clientY : (e as MouseEvent).clientY;
      const dx = x - prevX;
      const dy = y - prevY;

      targetRotationY += dx * 0.01;
      targetRotationX += dy * 0.005;
      targetRotationX = Math.max(-0.4, Math.min(0.6, targetRotationX));

      prevX = x;
      prevY = y;
    };

    const handlePointerUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener('mousedown', handlePointerDown);
    dom.addEventListener('mousemove', handlePointerMove);
    window.addEventListener('mouseup', handlePointerUp);
    dom.addEventListener('touchstart', handlePointerDown);
    dom.addEventListener('touchmove', handlePointerMove);
    window.addEventListener('touchend', handlePointerUp);

    // 6. Reduced Motion Check
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 7. Performance Tracking Loop
    let lastTime = performance.now();
    let frameCount = 0;
    let lastFpsUpdate = performance.now();

    const animate = () => {
      animationFrameRef.current = requestAnimationFrame(animate);

      const now = performance.now();
      const delta = (now - lastTime) * 0.001;
      lastTime = now;
      frameCount++;

      // Update FPS every 500ms
      if (now - lastFpsUpdate >= 500) {
        const currentFps = Math.round((frameCount * 1000) / (now - lastFpsUpdate));
        onStatsUpdate({
          fps: Math.min(currentFps, 60),
          frameTimeMs: parseFloat(delta.toFixed(3)) * 1000,
          drawCalls: renderer.info.render.calls,
          triangles: renderer.info.render.triangles,
          geometries: renderer.info.memory.geometries,
          textures: renderer.info.memory.textures,
        });
        frameCount = 0;
        lastFpsUpdate = now;
      }

      // Smooth Orbit Drag Damping
      experimentGroup.rotation.y += (targetRotationY - experimentGroup.rotation.y) * 0.08;
      experimentGroup.rotation.x += (targetRotationX - experimentGroup.rotation.x) * 0.08;

      // Subtle Auto-Spin if not dragging and reduced-motion not active
      if (!isDragging && !prefersReducedMotion) {
        experimentGroup.rotation.y += 0.005 * controls.speed;
      }

      // Update Custom Shader Uniforms
      if (customMaterial) {
        if (customMaterial.uniforms['uTime']) {
          customMaterial.uniforms['uTime'].value = now * 0.001;
        }
        if (customMaterial.uniforms['uSpeed']) {
          customMaterial.uniforms['uSpeed'].value = controls.speed;
        }
        if (customMaterial.uniforms['uIntensity']) {
          customMaterial.uniforms['uIntensity'].value = controls.intensity;
        }
        if (customMaterial.uniforms['uDensity']) {
          customMaterial.uniforms['uDensity'].value = controls.density;
        }
      }

      // Animate Smoke Particles
      if (particleSystem) {
        const geo = particleSystem.geometry;
        const posAttr = geo.getAttribute('position') as THREE.BufferAttribute | undefined;
        if (posAttr) {
          const posArray = posAttr.array as Float32Array;
          const count = posArray.length / 3;
          for (let i = 0; i < count; i++) {
            const yIdx = i * 3 + 1;
            const xIdx = i * 3;
            const curY = posArray[yIdx] ?? 0;
            const curX = posArray[xIdx] ?? 0;

            const nextY = curY + 0.012 * controls.speed;
            posArray[yIdx] = nextY > 2.8 ? 0.2 : nextY;
            posArray[xIdx] = nextY > 2.8 ? (Math.random() - 0.5) * 0.2 : curX + Math.sin(now * 0.003 + i) * 0.002;
          }
          posAttr.needsUpdate = true;
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mouseup', handlePointerUp);
      window.removeEventListener('touchend', handlePointerUp);
      dom.removeEventListener('mousedown', handlePointerDown);
      dom.removeEventListener('mousemove', handlePointerMove);
      dom.removeEventListener('touchstart', handlePointerDown);
      dom.removeEventListener('touchmove', handlePointerMove);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [experimentId, controls, onStatsUpdate]);

  return (
    <div className="relative h-full w-full">
      <div ref={containerRef} className="h-full w-full cursor-grab active:cursor-grabbing" />
    </div>
  );
}
