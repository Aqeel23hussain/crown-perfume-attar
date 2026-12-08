'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { Sparkles, Eye, Rotate3d, Wind, Image as ImageIcon, Box } from 'lucide-react';

interface HeroFlacon3DProps {
  onSprayAudio?: () => void;
  fallbackImageUrl?: string;
}

type FlaconTheme = 'crown_786' | 'hawas_bahr' | 'kiswa';

interface ThemeConfig {
  name: string;
  arabicName: string;
  price: string;
  glassColor: number;
  liquidColor: number;
  metalColor: number;
  metalRoughness: number;
  jewelColor: number;
  notes: string;
}

const THEMES: Record<FlaconTheme, ThemeConfig> = {
  crown_786: {
    name: 'Crown Imperial 786',
    arabicName: 'عطر كراون امبريال 786',
    price: '₹786',
    glassColor: 0xffffff,
    liquidColor: 0xd4a017, // Warm Amber Saffron Honey
    metalColor: 0xd4af37, // 24k Polished Gold
    metalRoughness: 0.18,
    jewelColor: 0x054d38, // Sacred Emerald
    notes: 'Kashmiri Saffron • Taif Rose • Aged Agarwood',
  },
  hawas_bahr: {
    name: 'Hawas Al-Bahr',
    arabicName: 'عطر هوس البحر النقي',
    price: '₹700',
    glassColor: 0x88ccff,
    liquidColor: 0x0077be, // Oceanic Sapphire
    metalColor: 0xe0e6ed, // Platinum Chrome
    metalRoughness: 0.12,
    jewelColor: 0x003366, // Midnight Blue
    notes: 'Aquatic Accord • Tart Plum • Warm Ambergris',
  },
  kiswa: {
    name: 'Kiswat Al-Kaaba',
    arabicName: 'عطر كسوة الكعبة المشرفة',
    price: '₹800',
    glassColor: 0x111111, // Obsidian Black Glass
    liquidColor: 0x221105, // Sacred Dark Amber Mukhallat
    metalColor: 0xd4af37, // Pure Gold Arabesque
    metalRoughness: 0.22,
    jewelColor: 0xffffff, // Diamond Crystal
    notes: 'Taif Rose Petals • Dehn Al Oud • Kaaba Black Musk',
  },
};

export function HeroFlacon3D({ onSprayAudio, fallbackImageUrl = '/products/crown-imperial-786.jpg' }: HeroFlacon3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeTheme, setActiveTheme] = useState<FlaconTheme>('crown_786');
  const [isExploded, setIsExploded] = useState(false);
  const [isSpraying, setIsSpraying] = useState(false);
  const [viewMode, setViewMode] = useState<'3d' | 'photo'>('3d');
  const [sprayCount, setSprayCount] = useState(0);

  // References to 3D meshes to animate dynamically
  const meshesRef = useRef<{
    flaconGroup: THREE.Group | null;
    capGroup: THREE.Group | null;
    nozzleMesh: THREE.Mesh | null;
    collarMesh: THREE.Mesh | null;
    bodyMesh: THREE.Mesh | null;
    liquidMesh: THREE.Mesh | null;
    mandalaGroup: THREE.Group | null;
    sprayParticles: THREE.Points | null;
    sprayVelocities: Float32Array | null;
    sprayLifetimes: Float32Array | null;
    dustParticles: THREE.Points | null;
    materials: {
      glass: THREE.MeshPhysicalMaterial | null;
      liquid: THREE.MeshPhysicalMaterial | null;
      metal: THREE.MeshStandardMaterial | null;
      jewel: THREE.MeshStandardMaterial | null;
    };
  }>({
    flaconGroup: null,
    capGroup: null,
    nozzleMesh: null,
    collarMesh: null,
    bodyMesh: null,
    liquidMesh: null,
    mandalaGroup: null,
    sprayParticles: null,
    sprayVelocities: null,
    sprayLifetimes: null,
    dustParticles: null,
    materials: {
      glass: null,
      liquid: null,
      metal: null,
      jewel: null,
    },
  });

  // State to hold rotation drag
  const dragRef = useRef<{
    isDragging: boolean;
    prevX: number;
    prevY: number;
    targetRotY: number;
    targetRotX: number;
    currentRotY: number;
    currentRotX: number;
  }>({
    isDragging: false,
    prevX: 0,
    prevY: 0,
    targetRotY: 0,
    targetRotX: 0,
    currentRotY: 0,
    currentRotX: 0,
  });

  const triggerSpray = useCallback(() => {
    setIsSpraying(true);
    setSprayCount((c) => c + 1);
    if (onSprayAudio) onSprayAudio();

    // Trigger 3D spray particles
    const meshes = meshesRef.current;
    if (meshes.sprayParticles && meshes.sprayVelocities && meshes.sprayLifetimes) {
      const geo = meshes.sprayParticles.geometry;
      const posAttr = geo.getAttribute('position') as THREE.BufferAttribute;
      const positions = posAttr.array as Float32Array;
      const count = positions.length / 3;

      for (let i = 0; i < count; i++) {
        // Start from atomiser nozzle position (x: 0, y: 1.85, z: 0.15)
        positions[i * 3] = (Math.random() - 0.5) * 0.05;
        positions[i * 3 + 1] = 1.85;
        positions[i * 3 + 2] = 0.15 + (Math.random() - 0.5) * 0.05;

        // Cone velocity outward & upward
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.08 + Math.random() * 0.12;
        const spread = 0.04 + Math.random() * 0.06;

        meshes.sprayVelocities[i * 3] = Math.cos(angle) * spread;
        meshes.sprayVelocities[i * 3 + 1] = speed;
        meshes.sprayVelocities[i * 3 + 2] = Math.sin(angle) * spread + 0.04;

        meshes.sprayLifetimes[i] = 1.0; // full life
      }
      posAttr.needsUpdate = true;
    }

    setTimeout(() => {
      setIsSpraying(false);
    }, 1200);
  }, [onSprayAudio]);

  // Keep ref in sync so animate loop reads latest without recreating renderer
  const isExplodedRef = useRef(isExploded);
  useEffect(() => {
    isExplodedRef.current = isExploded;
  }, [isExploded]);

  // Update materials when theme changes
  useEffect(() => {
    const config = THEMES[activeTheme];
    const mats = meshesRef.current.materials;
    if (mats.glass) {
      mats.glass.color.setHex(config.glassColor);
    }
    if (mats.liquid) {
      mats.liquid.color.setHex(config.liquidColor);
      mats.liquid.attenuationColor.setHex(config.liquidColor);
    }
    if (mats.metal) {
      mats.metal.color.setHex(config.metalColor);
      mats.metal.roughness = config.metalRoughness;
    }
    if (mats.jewel) {
      mats.jewel.color.setHex(config.jewelColor);
    }
  }, [activeTheme]);

  useEffect(() => {
    if (viewMode !== '3d' || !containerRef.current) return;
    const container = containerRef.current;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / container.clientHeight,
      0.1,
      50
    );
    camera.position.set(0, 1.2, 5.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // 2. Lighting Architecture (Haute Parfumerie Studio Studio Rig)
    const ambientLight = new THREE.AmbientLight(0xfff8ee, 1.2);
    scene.add(ambientLight);

    // Key Light: Warm Golden Specular
    const keyLight = new THREE.DirectionalLight(0xffecd2, 3.2);
    keyLight.position.set(3, 5, 4);
    keyLight.castShadow = true;
    scene.add(keyLight);

    // Rim Light: Emerald Midnight Edge Highlight
    const rimLight = new THREE.DirectionalLight(0x10b981, 2.4);
    rimLight.position.set(-4, 3, -3);
    scene.add(rimLight);

    // Under-Pedestal Uplight
    const upLight = new THREE.PointLight(0xd4af37, 2.5, 6);
    upLight.position.set(0, -1.2, 0);
    scene.add(upLight);

    // 3. Materials
    const config = THEMES[activeTheme];

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: config.glassColor,
      transmission: 0.94,
      opacity: 1,
      transparent: true,
      roughness: 0.03,
      ior: 1.54,
      reflectivity: 0.95,
      thickness: 1.4,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
    });

    const liquidMat = new THREE.MeshPhysicalMaterial({
      color: config.liquidColor,
      transmission: 0.75,
      opacity: 0.92,
      transparent: true,
      roughness: 0.1,
      ior: 1.38,
      attenuationColor: new THREE.Color(config.liquidColor),
      attenuationDistance: 0.8,
    });

    const goldMat = new THREE.MeshStandardMaterial({
      color: config.metalColor,
      metalness: 0.92,
      roughness: config.metalRoughness,
    });

    const jewelMat = new THREE.MeshStandardMaterial({
      color: config.jewelColor,
      roughness: 0.1,
      metalness: 0.4,
    });

    meshesRef.current.materials = {
      glass: glassMat,
      liquid: liquidMat,
      metal: goldMat,
      jewel: jewelMat,
    };

    // 4. Master 3D Flacon Hierarchy
    const flaconGroup = new THREE.Group();
    flaconGroup.position.set(0, -0.1, 0);

    // --- Bottle Body: Heavy Faceted Crystal Flacon (Octagonal Prism with Chamfers) ---
    const bodyGeo = new THREE.CylinderGeometry(0.85, 0.92, 1.9, 8, 1, false);
    const bodyMesh = new THREE.Mesh(bodyGeo, glassMat);
    bodyMesh.castShadow = true;
    bodyMesh.receiveShadow = true;
    flaconGroup.add(bodyMesh);
    meshesRef.current.bodyMesh = bodyMesh;

    // --- Liquid Core: Inner Amber Reservoir ---
    const liquidGeo = new THREE.CylinderGeometry(0.68, 0.74, 1.55, 16);
    const liquidMesh = new THREE.Mesh(liquidGeo, liquidMat);
    liquidMesh.position.y = -0.05;
    flaconGroup.add(liquidMesh);
    meshesRef.current.liquidMesh = liquidMesh;

    // --- Gold Base Pedestal Ring ---
    const baseRingGeo = new THREE.TorusGeometry(0.9, 0.06, 16, 32);
    const baseRingMesh = new THREE.Mesh(baseRingGeo, goldMat);
    baseRingMesh.rotation.x = Math.PI / 2;
    baseRingMesh.position.y = -0.95;
    flaconGroup.add(baseRingMesh);

    // --- Gold Atomizer Collar ---
    const collarGeo = new THREE.CylinderGeometry(0.38, 0.45, 0.35, 24);
    const collarMesh = new THREE.Mesh(collarGeo, goldMat);
    collarMesh.position.y = 1.05;
    flaconGroup.add(collarMesh);
    meshesRef.current.collarMesh = collarMesh;

    // --- Spray Nozzle (Atomizer Head) ---
    const nozzleGeo = new THREE.CylinderGeometry(0.18, 0.22, 0.45, 16);
    const nozzleMesh = new THREE.Mesh(nozzleGeo, goldMat);
    nozzleMesh.position.y = 1.35;
    flaconGroup.add(nozzleMesh);
    meshesRef.current.nozzleMesh = nozzleMesh;

    // --- Crown Finial Cap (Separate Group for Exploded Animation) ---
    const capGroup = new THREE.Group();
    capGroup.position.set(0, 1.45, 0);

    // Crown Cap Main Dome
    const capDomeGeo = new THREE.CylinderGeometry(0.42, 0.46, 0.6, 24);
    const capDomeMesh = new THREE.Mesh(capDomeGeo, goldMat);
    capDomeMesh.position.y = 0.3;
    capGroup.add(capDomeMesh);

    // 8 Crown Arch Points (Arabesque Filigree Prongs)
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      const spikeGeo = new THREE.ConeGeometry(0.08, 0.28, 6);
      const spikeMesh = new THREE.Mesh(spikeGeo, goldMat);
      spikeMesh.position.set(Math.cos(angle) * 0.38, 0.68, Math.sin(angle) * 0.38);
      capGroup.add(spikeMesh);
    }

    // Top Royal Jewel
    const jewelGeo = new THREE.DodecahedronGeometry(0.16);
    const jewelMesh = new THREE.Mesh(jewelGeo, jewelMat);
    jewelMesh.position.y = 0.85;
    capGroup.add(jewelMesh);

    flaconGroup.add(capGroup);
    meshesRef.current.capGroup = capGroup;
    meshesRef.current.flaconGroup = flaconGroup;
    scene.add(flaconGroup);

    // 5. Arabesque Sacred Geometry Mandala (Counter-Rotating Gold Rings)
    const mandalaGroup = new THREE.Group();
    mandalaGroup.position.set(0, 0.3, -1.2);

    const ring1Geo = new THREE.TorusGeometry(2.2, 0.015, 16, 64);
    const ring1 = new THREE.Mesh(ring1Geo, goldMat);
    mandalaGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(1.6, 0.02, 16, 48);
    const ring2 = new THREE.Mesh(ring2Geo, goldMat);
    mandalaGroup.add(ring2);

    // 12 Geometric Radiant Spokes
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2;
      const spokeGeo = new THREE.CylinderGeometry(0.008, 0.008, 2.2, 8);
      const spoke = new THREE.Mesh(spokeGeo, goldMat);
      spoke.rotation.z = angle;
      mandalaGroup.add(spoke);
    }

    scene.add(mandalaGroup);
    meshesRef.current.mandalaGroup = mandalaGroup;

    // 6. Floating 3D Gold Dust Atmosphere
    const dustCount = 200;
    const dustGeo = new THREE.BufferGeometry();
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount * 3; i += 3) {
      dustPositions[i] = (Math.random() - 0.5) * 8;
      dustPositions[i + 1] = (Math.random() - 0.5) * 6;
      dustPositions[i + 2] = (Math.random() - 0.5) * 6;
    }
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
    const dustMat = new THREE.PointsMaterial({
      color: 0xd4af37,
      size: 0.045,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
    });
    const dustParticles = new THREE.Points(dustGeo, dustMat);
    scene.add(dustParticles);
    meshesRef.current.dustParticles = dustParticles;

    // 7. Interactive 3D Fragrance Atomizer Mist (Particle System)
    const sprayCountMax = 220;
    const sprayGeo = new THREE.BufferGeometry();
    const sprayPositions = new Float32Array(sprayCountMax * 3);
    const sprayVelocities = new Float32Array(sprayCountMax * 3);
    const sprayLifetimes = new Float32Array(sprayCountMax);

    // Initially hide all spray particles beneath the scene
    for (let i = 0; i < sprayCountMax * 3; i += 3) {
      sprayPositions[i] = 0;
      sprayPositions[i + 1] = -50;
      sprayPositions[i + 2] = 0;
      sprayLifetimes[i / 3] = 0;
    }

    sprayGeo.setAttribute('position', new THREE.BufferAttribute(sprayPositions, 3));
    const sprayMat = new THREE.PointsMaterial({
      color: 0xffe89e,
      size: 0.05,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
    });
    const sprayParticles = new THREE.Points(sprayGeo, sprayMat);
    scene.add(sprayParticles);

    meshesRef.current.sprayParticles = sprayParticles;
    meshesRef.current.sprayVelocities = sprayVelocities;
    meshesRef.current.sprayLifetimes = sprayLifetimes;

    // 8. Mouse / Touch Orbit Event Handlers
    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      dragRef.current.isDragging = true;
      const clientX = 'touches' in e && e.touches[0] ? e.touches[0].clientX : (e as MouseEvent).clientX;
      const clientY = 'touches' in e && e.touches[0] ? e.touches[0].clientY : (e as MouseEvent).clientY;
      dragRef.current.prevX = clientX;
      dragRef.current.prevY = clientY;
    };

    const handlePointerMove = (e: MouseEvent | TouchEvent) => {
      const clientX = 'touches' in e && e.touches[0] ? e.touches[0].clientX : (e as MouseEvent).clientX;
      const clientY = 'touches' in e && e.touches[0] ? e.touches[0].clientY : (e as MouseEvent).clientY;

      if (dragRef.current.isDragging) {
        const deltaX = clientX - dragRef.current.prevX;
        const deltaY = clientY - dragRef.current.prevY;
        dragRef.current.targetRotY += deltaX * 0.008;
        dragRef.current.targetRotX += deltaY * 0.005;
        dragRef.current.targetRotX = Math.max(-0.4, Math.min(0.4, dragRef.current.targetRotX));
        dragRef.current.prevX = clientX;
        dragRef.current.prevY = clientY;
      } else {
        // Subtle Parallax Hover
        const rect = container.getBoundingClientRect();
        const normX = ((clientX - rect.left) / rect.width) * 2 - 1;
        const normY = -(((clientY - rect.top) / rect.height) * 2 - 1);
        dragRef.current.targetRotY = normX * 0.35;
        dragRef.current.targetRotX = normY * 0.2;
      }
    };

    const handlePointerUp = () => {
      dragRef.current.isDragging = false;
    };

    const domElement = renderer.domElement;
    domElement.addEventListener('mousedown', handlePointerDown);
    domElement.addEventListener('mousemove', handlePointerMove);
    window.addEventListener('mouseup', handlePointerUp);
    domElement.addEventListener('touchstart', handlePointerDown);
    domElement.addEventListener('touchmove', handlePointerMove);
    window.addEventListener('touchend', handlePointerUp);

    // 9. Animation Frame Loop
    let animationFrameId: number;
    const clock = new THREE.Clock();
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth Rotation Lerp (Damping)
      dragRef.current.currentRotY += (dragRef.current.targetRotY - dragRef.current.currentRotY) * 0.08;
      dragRef.current.currentRotX += (dragRef.current.targetRotX - dragRef.current.currentRotX) * 0.08;

      if (flaconGroup) {
        // Natural Floating Hover Bob (skipped if user prefers reduced motion)
        flaconGroup.position.y = prefersReducedMotion ? -0.1 : -0.1 + Math.sin(elapsedTime * 1.6) * 0.08;
        flaconGroup.rotation.y = dragRef.current.currentRotY + (prefersReducedMotion ? 0 : Math.sin(elapsedTime * 0.6) * 0.05);
        flaconGroup.rotation.x = dragRef.current.currentRotX;
      }

      // Exploded View Interpolation
      if (capGroup && collarMesh && nozzleMesh) {
        const exploded = isExplodedRef.current;
        const targetCapY = exploded ? 2.5 : 1.45;
        const targetCollarY = exploded ? 1.45 : 1.05;
        const targetNozzleY = exploded ? 1.95 : 1.35;

        capGroup.position.y += (targetCapY - capGroup.position.y) * 0.08;
        collarMesh.position.y += (targetCollarY - collarMesh.position.y) * 0.08;
        nozzleMesh.position.y += (targetNozzleY - nozzleMesh.position.y) * 0.08;
      }

      // Mandala Counter-Rotation
      if (mandalaGroup && !prefersReducedMotion) {
        mandalaGroup.rotation.z += 0.003;
        mandalaGroup.rotation.y = Math.sin(elapsedTime * 0.4) * 0.15;
      }

      // Floating Dust Motility
      if (dustParticles) {
        dustParticles.rotation.y = elapsedTime * 0.02;
      }

      // Dynamic Spray Particle Physics Update
      if (sprayParticles && sprayVelocities && sprayLifetimes) {
        const posAttr = sprayParticles.geometry.getAttribute('position') as THREE.BufferAttribute;
        const positions = posAttr.array as Float32Array;
        let activeCount = 0;

        for (let i = 0; i < sprayCountMax; i++) {
          const life = sprayLifetimes[i] ?? 0;
          const xIdx = i * 3;
          const yIdx = i * 3 + 1;
          const zIdx = i * 3 + 2;

          if (life > 0) {
            const vx = sprayVelocities[xIdx] ?? 0;
            const vy = sprayVelocities[yIdx] ?? 0;
            const vz = sprayVelocities[zIdx] ?? 0;

            const px = positions[xIdx] ?? 0;
            const py = positions[yIdx] ?? 0;
            const pz = positions[zIdx] ?? 0;

            positions[xIdx] = px + vx;
            positions[yIdx] = py + vy;
            positions[zIdx] = pz + vz;

            // Air drag & slight gravity drop
            sprayVelocities[xIdx] = vx * 0.94;
            sprayVelocities[yIdx] = vy * 0.94 - 0.001;
            sprayVelocities[zIdx] = vz * 0.94;

            sprayLifetimes[i] = life - 0.025;
            activeCount++;
          } else {
            // Park below ground
            positions[yIdx] = -50;
          }
        }

        if (activeCount > 0) {
          posAttr.needsUpdate = true;
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    // 10. Resize Observer
    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      domElement.removeEventListener('mousedown', handlePointerDown);
      domElement.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('mouseup', handlePointerUp);
      domElement.removeEventListener('touchstart', handlePointerDown);
      domElement.removeEventListener('touchmove', handlePointerMove);
      window.removeEventListener('touchend', handlePointerUp);
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry?.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material?.dispose();
          }
        }
      });
      renderer.dispose();
      if (container.contains(domElement)) {
        container.removeChild(domElement);
      }
    };
  }, [viewMode]);

  const currentTheme = THEMES[activeTheme];

  return (
    <div className="relative flex flex-col items-center justify-center rounded-3xl border border-[var(--color-gold)]/40 bg-gradient-to-b from-[var(--color-emerald)]/90 via-[#041812] to-black/95 p-4 sm:p-8 shadow-[0_0_50px_rgba(197,160,89,0.25)] overflow-hidden w-full max-w-xl mx-auto">
      {/* Ambient Radial Golden Aura */}
      <div className="absolute -top-32 -left-32 h-80 w-80 rounded-full bg-[var(--color-gold)]/15 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-[#10b981]/15 blur-3xl pointer-events-none" />

      {/* Top Header Badge: Live 3D Experience indicator */}
      <div className="z-20 mb-3 flex w-full items-center justify-between border-b border-[var(--color-gold)]/20 pb-3">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-gold)] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[var(--color-gold)]"></span>
          </span>
          <span className="font-serif text-[11px] font-bold uppercase tracking-widest text-[var(--color-gold)]">
            Interactive 3D Motion Atelier
          </span>
        </div>

        {/* 3D vs 8K Photo Toggle */}
        <div className="flex rounded-full border border-[var(--color-gold)]/30 bg-black/40 p-0.5">
          <button
            onClick={() => setViewMode('3d')}
            className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-bold uppercase transition-all ${
              viewMode === '3d'
                ? 'bg-[var(--color-gold)] text-[var(--color-emerald)] shadow'
                : 'text-[var(--color-ivory)]/70 hover:text-[var(--color-gold)]'
            }`}
          >
            <Rotate3d className="h-3 w-3" />
            <span>3D WebGL</span>
          </button>
          <button
            onClick={() => setViewMode('photo')}
            className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-bold uppercase transition-all ${
              viewMode === 'photo'
                ? 'bg-[var(--color-gold)] text-[var(--color-emerald)] shadow'
                : 'text-[var(--color-ivory)]/70 hover:text-[var(--color-gold)]'
            }`}
          >
            <ImageIcon className="h-3 w-3" />
            <span>8K Still</span>
          </button>
        </div>
      </div>

      {/* Main Showcase Canvas Container */}
      <div className="relative h-80 sm:h-96 w-full flex items-center justify-center">
        {viewMode === '3d' ? (
          <>
            <div
              ref={containerRef}
              className="h-full w-full cursor-grab active:cursor-grabbing select-none"
              title="Click and drag to rotate in 3D"
            />

            {/* 3D Interaction Hints */}
            <div className="absolute top-2 left-2 z-10 pointer-events-none flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 text-[10px] text-[var(--color-ivory)]/70 backdrop-blur-sm border border-white/10">
              <Rotate3d className="h-3 w-3 text-[var(--color-gold)] animate-spin-slow" />
              <span>Drag to Rotate 360°</span>
            </div>

            {/* Exploded View Pill */}
            <button
              onClick={() => setIsExploded((prev) => !prev)}
              className="absolute top-2 right-2 z-20 flex items-center gap-1.5 rounded-full border border-[var(--color-gold)]/40 bg-black/70 px-3 py-1 text-[10px] font-semibold text-[var(--color-gold)] backdrop-blur-sm hover:bg-[var(--color-gold)] hover:text-[var(--color-emerald)] transition-all"
            >
              <Box className="h-3 w-3" />
              <span>{isExploded ? 'Assemble Flacon' : 'Exploded View'}</span>
            </button>
          </>
        ) : (
          <div className="relative flex h-full w-full items-center justify-center p-4">
            <img
              src={fallbackImageUrl}
              alt="Crown Imperial 786 Flacon"
              className="max-h-72 w-auto object-contain filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.9)] transition-transform hover:scale-105"
            />
          </div>
        )}
      </div>

      {/* Interactive Spray Mist Trigger Button */}
      <div className="z-20 my-3 flex w-full justify-center">
        <button
          onClick={triggerSpray}
          disabled={isSpraying}
          className="group relative flex items-center gap-2.5 rounded-full border border-[var(--color-gold)] bg-gradient-to-r from-[var(--color-gold)] to-[#D4AF37] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[var(--color-emerald)] shadow-[0_0_25px_rgba(212,175,55,0.4)] hover:scale-105 active:scale-95 transition-all disabled:opacity-75"
        >
          <Wind className={`h-4 w-4 ${isSpraying ? 'animate-bounce text-white' : 'text-[var(--color-emerald)]'}`} />
          <span>{isSpraying ? 'Misting Auspicious Scent...' : 'Experience Atomizer Spray'}</span>
          {sprayCount > 0 && (
            <span className="rounded-full bg-[var(--color-emerald)]/20 px-1.5 py-0.5 text-[10px] text-[var(--color-emerald)] font-bold">
              {sprayCount}
            </span>
          )}
        </button>
      </div>

      {/* 3D Flacon Theme Switcher */}
      <div className="z-20 mt-1 flex flex-wrap items-center justify-center gap-2 border-t border-[var(--color-gold)]/20 pt-3 w-full">
        <span className="text-[10px] uppercase tracking-wider text-[var(--color-ivory)]/50 mr-1">
          Select 3D Flacon:
        </span>
        {(['crown_786', 'hawas_bahr', 'kiswa'] as FlaconTheme[]).map((theme) => {
          const cfg = THEMES[theme];
          const isSelected = activeTheme === theme;
          return (
            <button
              key={theme}
              onClick={() => setActiveTheme(theme)}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                isSelected
                  ? 'border border-[var(--color-gold)] bg-[var(--color-gold)]/20 text-[var(--color-gold)] ring-1 ring-[var(--color-gold)]'
                  : 'border border-[var(--color-gold)]/30 bg-black/40 text-[var(--color-ivory)]/70 hover:text-[var(--color-gold)]'
              }`}
            >
              <span>{cfg.name}</span>
            </button>
          );
        })}
      </div>

      {/* Dynamic 3D Details Card */}
      <div className="z-20 mt-3 text-center">
        <span className="font-serif text-xs text-[var(--color-gold)]/90">
          {currentTheme.arabicName}
        </span>
        <h3 className="font-serif text-lg font-bold text-[var(--color-ivory)]">
          {currentTheme.name} • <span className="text-[var(--color-gold)]">{currentTheme.price}</span>
        </h3>
        <p className="text-[11px] text-[var(--color-ivory)]/70 mt-0.5">
          {currentTheme.notes}
        </p>
      </div>
    </div>
  );
}
