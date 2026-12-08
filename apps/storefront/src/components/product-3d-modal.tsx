'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { X, Rotate3d, Box, Wind, ShoppingBag, Sparkles, Sun, Moon, Flame } from 'lucide-react';
import { type SeedProductWithVariants } from '@crown/commerce-domain';
import { useCart } from '../context/cart-context';

interface Product3DModalProps {
  productData: SeedProductWithVariants | null;
  onClose: () => void;
  onSprayAudio?: () => void;
}

type LightingMood = 'sunset' | 'studio' | 'sanctuary';

export function Product3DModal({
  productData,
  onClose,
  onSprayAudio,
}: Product3DModalProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isExploded, setIsExploded] = useState(false);
  const [isSpraying, setIsSpraying] = useState(false);
  const [lightingMood, setLightingMood] = useState<LightingMood>('sunset');
  const [showAura, setShowAura] = useState(true);
  const { addItem } = useCart();

  const meshesRef = useRef<{
    flaconGroup: THREE.Group | null;
    capGroup: THREE.Group | null;
    collarMesh: THREE.Mesh | null;
    nozzleMesh: THREE.Mesh | null;
    auraRings: THREE.Group | null;
    sprayParticles: THREE.Points | null;
    sprayVelocities: Float32Array | null;
    sprayLifetimes: Float32Array | null;
    lights: {
      ambient: THREE.AmbientLight | null;
      key: THREE.DirectionalLight | null;
      rim: THREE.DirectionalLight | null;
      point: THREE.PointLight | null;
    };
  }>({
    flaconGroup: null,
    capGroup: null,
    collarMesh: null,
    nozzleMesh: null,
    auraRings: null,
    sprayParticles: null,
    sprayVelocities: null,
    sprayLifetimes: null,
    lights: {
      ambient: null,
      key: null,
      rim: null,
      point: null,
    },
  });

  const dragRef = useRef({
    isDragging: false,
    prevX: 0,
    prevY: 0,
    targetRotY: 0,
    targetRotX: 0,
    currentRotY: 0,
    currentRotX: 0,
  });

  // Lighting mood switcher
  useEffect(() => {
    const lights = meshesRef.current.lights;
    if (!lights.ambient || !lights.key || !lights.rim || !lights.point) return;

    if (lightingMood === 'sunset') {
      lights.ambient.color.setHex(0xffecd2);
      lights.ambient.intensity = 1.2;
      lights.key.color.setHex(0xffaa44);
      lights.rim.color.setHex(0xd4af37);
      lights.point.color.setHex(0xff8800);
    } else if (lightingMood === 'studio') {
      lights.ambient.color.setHex(0xffffff);
      lights.ambient.intensity = 1.4;
      lights.key.color.setHex(0xffffff);
      lights.rim.color.setHex(0xaaccff);
      lights.point.color.setHex(0xffffff);
    } else if (lightingMood === 'sanctuary') {
      lights.ambient.color.setHex(0x064e3b);
      lights.ambient.intensity = 1.0;
      lights.key.color.setHex(0x10b981);
      lights.rim.color.setHex(0xd4af37);
      lights.point.color.setHex(0x059669);
    }
  }, [lightingMood]);

  const triggerSpray = () => {
    setIsSpraying(true);
    if (onSprayAudio) onSprayAudio();

    const meshes = meshesRef.current;
    if (meshes.sprayParticles && meshes.sprayVelocities && meshes.sprayLifetimes) {
      const geo = meshes.sprayParticles.geometry;
      const posAttr = geo.getAttribute('position') as THREE.BufferAttribute;
      const positions = posAttr.array as Float32Array;
      const count = positions.length / 3;

      for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 0.04;
        positions[i * 3 + 1] = 1.7;
        positions[i * 3 + 2] = 0.12 + (Math.random() - 0.5) * 0.04;

        const angle = Math.random() * Math.PI * 2;
        const speed = 0.07 + Math.random() * 0.1;
        const spread = 0.04 + Math.random() * 0.05;

        meshes.sprayVelocities[i * 3] = Math.cos(angle) * spread;
        meshes.sprayVelocities[i * 3 + 1] = speed;
        meshes.sprayVelocities[i * 3 + 2] = Math.sin(angle) * spread + 0.04;

        meshes.sprayLifetimes[i] = 1.0;
      }
      posAttr.needsUpdate = true;
    }

    setTimeout(() => setIsSpraying(false), 1200);
  };

  useEffect(() => {
    if (!productData || !containerRef.current) return;
    const container = containerRef.current;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x02100b);

    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / container.clientHeight,
      0.1,
      50
    );
    camera.position.set(0, 1.0, 4.8);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Lights
    const ambient = new THREE.AmbientLight(0xffecd2, 1.2);
    scene.add(ambient);
    const key = new THREE.DirectionalLight(0xffecd2, 3.0);
    key.position.set(3, 5, 4);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x10b981, 2.0);
    rim.position.set(-4, 3, -3);
    scene.add(rim);
    const point = new THREE.PointLight(0xd4af37, 2.0, 5);
    point.position.set(0, -1, 0);
    scene.add(point);

    meshesRef.current.lights = { ambient, key, rim, point };

    // Material determination based on product category
    const isAttar = productData.product.category === 'attar_10ml';
    const glassColor = isAttar ? 0xffffff : 0xffffff;
    const liquidColor = isAttar ? 0xcc8800 : 0xd4a017;

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: glassColor,
      transmission: 0.94,
      roughness: 0.04,
      ior: 1.54,
      thickness: 1.2,
      clearcoat: 1.0,
    });

    const liquidMat = new THREE.MeshPhysicalMaterial({
      color: liquidColor,
      transmission: 0.8,
      roughness: 0.1,
      attenuationColor: new THREE.Color(liquidColor),
      attenuationDistance: 0.7,
    });

    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      metalness: 0.94,
      roughness: 0.2,
    });

    // Flacon Group
    const flaconGroup = new THREE.Group();

    if (isAttar) {
      // Traditional 10ml Crystal Tola Geometry
      const tolaGeo = new THREE.CylinderGeometry(0.5, 0.5, 1.5, 6);
      const tolaMesh = new THREE.Mesh(tolaGeo, glassMat);
      flaconGroup.add(tolaMesh);

      const innerGeo = new THREE.CylinderGeometry(0.35, 0.35, 1.3, 6);
      const innerMesh = new THREE.Mesh(innerGeo, liquidMat);
      flaconGroup.add(innerMesh);

      // Gold Wand Cap
      const capGroup = new THREE.Group();
      capGroup.position.set(0, 0.9, 0);
      const capCollarGeo = new THREE.CylinderGeometry(0.35, 0.45, 0.3, 16);
      const capCollarMesh = new THREE.Mesh(capCollarGeo, goldMat);
      capGroup.add(capCollarMesh);

      const domeGeo = new THREE.SphereGeometry(0.35, 16, 16);
      const domeMesh = new THREE.Mesh(domeGeo, goldMat);
      domeMesh.position.y = 0.3;
      capGroup.add(domeMesh);

      flaconGroup.add(capGroup);
      meshesRef.current.capGroup = capGroup;
    } else {
      // 50ml Luxury Spray Flacon Geometry
      const bodyGeo = new THREE.CylinderGeometry(0.8, 0.88, 1.8, 8);
      const bodyMesh = new THREE.Mesh(bodyGeo, glassMat);
      flaconGroup.add(bodyMesh);

      const liquidGeo = new THREE.CylinderGeometry(0.65, 0.72, 1.5, 16);
      const liquidMesh = new THREE.Mesh(liquidGeo, liquidMat);
      liquidMesh.position.y = -0.05;
      flaconGroup.add(liquidMesh);

      const collarGeo = new THREE.CylinderGeometry(0.36, 0.42, 0.35, 24);
      const collarMesh = new THREE.Mesh(collarGeo, goldMat);
      collarMesh.position.y = 1.05;
      flaconGroup.add(collarMesh);
      meshesRef.current.collarMesh = collarMesh;

      const nozzleGeo = new THREE.CylinderGeometry(0.18, 0.22, 0.45, 16);
      const nozzleMesh = new THREE.Mesh(nozzleGeo, goldMat);
      nozzleMesh.position.y = 1.35;
      flaconGroup.add(nozzleMesh);
      meshesRef.current.nozzleMesh = nozzleMesh;

      const capGroup = new THREE.Group();
      capGroup.position.set(0, 1.45, 0);
      const capDomeGeo = new THREE.CylinderGeometry(0.4, 0.44, 0.6, 24);
      const capDomeMesh = new THREE.Mesh(capDomeGeo, goldMat);
      capDomeMesh.position.y = 0.3;
      capGroup.add(capDomeMesh);

      const jewelGeo = new THREE.DodecahedronGeometry(0.15);
      const jewelMat = new THREE.MeshStandardMaterial({ color: 0x054d38, roughness: 0.1 });
      const jewelMesh = new THREE.Mesh(jewelGeo, jewelMat);
      jewelMesh.position.y = 0.8;
      capGroup.add(jewelMesh);

      flaconGroup.add(capGroup);
      meshesRef.current.capGroup = capGroup;
    }

    scene.add(flaconGroup);
    meshesRef.current.flaconGroup = flaconGroup;

    // Sillage Projection Aura Rings
    const auraRings = new THREE.Group();
    const ringGeo = new THREE.RingGeometry(1.6, 1.63, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xd4af37,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.35,
    });
    const auraRing1 = new THREE.Mesh(ringGeo, ringMat);
    auraRing1.rotation.x = Math.PI / 2;
    auraRings.add(auraRing1);

    const auraRing2 = new THREE.Mesh(
      new THREE.RingGeometry(2.3, 2.33, 64),
      new THREE.MeshBasicMaterial({ color: 0x10b981, side: THREE.DoubleSide, transparent: true, opacity: 0.25 })
    );
    auraRing2.rotation.x = Math.PI / 2;
    auraRings.add(auraRing2);

    scene.add(auraRings);
    meshesRef.current.auraRings = auraRings;

    // Spray Particle Mist
    const sprayCountMax = 180;
    const sprayGeo = new THREE.BufferGeometry();
    const sprayPositions = new Float32Array(sprayCountMax * 3);
    const sprayVelocities = new Float32Array(sprayCountMax * 3);
    const sprayLifetimes = new Float32Array(sprayCountMax);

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

    // Events
    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      dragRef.current.isDragging = true;
      const clientX = 'touches' in e && e.touches[0] ? e.touches[0].clientX : (e as MouseEvent).clientX;
      const clientY = 'touches' in e && e.touches[0] ? e.touches[0].clientY : (e as MouseEvent).clientY;
      dragRef.current.prevX = clientX;
      dragRef.current.prevY = clientY;
    };

    const handlePointerMove = (e: MouseEvent | TouchEvent) => {
      if (!dragRef.current.isDragging) return;
      const clientX = 'touches' in e && e.touches[0] ? e.touches[0].clientX : (e as MouseEvent).clientX;
      const clientY = 'touches' in e && e.touches[0] ? e.touches[0].clientY : (e as MouseEvent).clientY;

      const deltaX = clientX - dragRef.current.prevX;
      const deltaY = clientY - dragRef.current.prevY;
      dragRef.current.targetRotY += deltaX * 0.008;
      dragRef.current.targetRotX += deltaY * 0.005;
      dragRef.current.targetRotX = Math.max(-0.5, Math.min(0.5, dragRef.current.targetRotX));
      dragRef.current.prevX = clientX;
      dragRef.current.prevY = clientY;
    };

    const handlePointerUp = () => {
      dragRef.current.isDragging = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener('mousedown', handlePointerDown);
    dom.addEventListener('mousemove', handlePointerMove);
    window.addEventListener('mouseup', handlePointerUp);
    dom.addEventListener('touchstart', handlePointerDown);
    dom.addEventListener('touchmove', handlePointerMove);
    window.addEventListener('touchend', handlePointerUp);

    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();

      dragRef.current.currentRotY += (dragRef.current.targetRotY - dragRef.current.currentRotY) * 0.08;
      dragRef.current.currentRotX += (dragRef.current.targetRotX - dragRef.current.currentRotX) * 0.08;

      if (flaconGroup) {
        flaconGroup.position.y = Math.sin(time * 1.5) * 0.06;
        flaconGroup.rotation.y = dragRef.current.currentRotY;
        flaconGroup.rotation.x = dragRef.current.currentRotX;
      }

      if (meshesRef.current.capGroup) {
        const targetCapY = isExploded ? 2.5 : isAttar ? 0.9 : 1.45;
        meshesRef.current.capGroup.position.y += (targetCapY - meshesRef.current.capGroup.position.y) * 0.08;
      }

      if (auraRings) {
        auraRings.visible = showAura;
        if (showAura) {
          auraRings.rotation.y = time * 0.2;
          const scale = 1 + Math.sin(time * 2) * 0.04;
          auraRings.scale.set(scale, scale, scale);
        }
      }

      // Spray particle update
      if (sprayParticles && sprayVelocities && sprayLifetimes) {
        const posAttr = sprayParticles.geometry.getAttribute('position') as THREE.BufferAttribute;
        const positions = posAttr.array as Float32Array;
        let active = 0;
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
            active++;
          } else {
            positions[yIdx] = -50;
          }
        }
        if (active > 0) posAttr.needsUpdate = true;
      }

      renderer.render(scene, camera);
    };

    animate();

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
      dom.removeEventListener('mousedown', handlePointerDown);
      dom.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('mouseup', handlePointerUp);
      dom.removeEventListener('touchstart', handlePointerDown);
      dom.removeEventListener('touchmove', handlePointerMove);
      window.removeEventListener('touchend', handlePointerUp);
      renderer.dispose();
      if (container.contains(dom)) {
        container.removeChild(dom);
      }
    };
  }, [productData, isExploded, showAura]);

  if (!productData) return null;

  const { product, variants } = productData;
  const primaryVariant = variants[0];

  const handleQuickAdd = () => {
    if (!primaryVariant) return;
    addItem({
      productId: product.id,
      variantId: primaryVariant.id,
      productSlug: product.slug,
      productName: product.name,
      variantTitle: primaryVariant.title,
      format: primaryVariant.format,
      unitPriceInPaise: primaryVariant.priceInPaise,
      quantity: 1,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div onClick={onClose} className="fixed inset-0 bg-black/80 backdrop-blur-md" />

      {/* 3D Studio Dialog */}
      <div className="relative w-full max-w-4xl rounded-3xl border border-[var(--color-gold)]/50 bg-[var(--color-emerald)]/95 text-[var(--color-ivory)] shadow-[0_0_60px_rgba(197,160,89,0.35)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 backdrop-blur-xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-40 rounded-full bg-black/50 p-2 text-[var(--color-ivory)]/70 hover:bg-[var(--color-gold)] hover:text-black transition-all"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Left Column: 3D WebGL Canvas */}
        <div className="relative col-span-1 lg:col-span-7 h-80 sm:h-96 lg:h-[500px] w-full border-b lg:border-b-0 lg:border-r border-[var(--color-gold)]/20">
          <div ref={containerRef} className="h-full w-full cursor-grab active:cursor-grabbing" />

          {/* Canvas Floating Controls */}
          <div className="absolute top-4 left-4 z-20 flex flex-wrap gap-2">
            <button
              onClick={() => setIsExploded((p) => !p)}
              className="flex items-center gap-1.5 rounded-full border border-[var(--color-gold)]/40 bg-black/60 px-3 py-1.5 text-xs font-semibold text-[var(--color-gold)] backdrop-blur-md hover:bg-[var(--color-gold)] hover:text-[var(--color-emerald)] transition-all"
            >
              <Box className="h-3.5 w-3.5" />
              <span>{isExploded ? 'Assemble' : 'Exploded View'}</span>
            </button>

            <button
              onClick={() => setShowAura((p) => !p)}
              className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold backdrop-blur-md transition-all ${
                showAura
                  ? 'border-[#10b981] bg-[#10b981]/20 text-[#10b981]'
                  : 'border-white/20 bg-black/60 text-white/60'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Sillage Aura</span>
            </button>
          </div>

          {/* Lighting Rig Controls */}
          <div className="absolute bottom-4 left-4 z-20 flex items-center gap-1.5 rounded-full border border-[var(--color-gold)]/30 bg-black/60 p-1 backdrop-blur-md">
            <button
              onClick={() => setLightingMood('sunset')}
              title="Madina Sunset Atmosphere"
              className={`rounded-full p-1.5 text-xs transition-all ${
                lightingMood === 'sunset' ? 'bg-[var(--color-gold)] text-black' : 'text-white/60 hover:text-white'
              }`}
            >
              <Sun className="h-4 w-4" />
            </button>
            <button
              onClick={() => setLightingMood('studio')}
              title="Crystal Haute Parfumerie Rig"
              className={`rounded-full p-1.5 text-xs transition-all ${
                lightingMood === 'studio' ? 'bg-[var(--color-gold)] text-black' : 'text-white/60 hover:text-white'
              }`}
            >
              <Flame className="h-4 w-4" />
            </button>
            <button
              onClick={() => setLightingMood('sanctuary')}
              title="Midnight Sanctuary Lighting"
              className={`rounded-full p-1.5 text-xs transition-all ${
                lightingMood === 'sanctuary' ? 'bg-[var(--color-gold)] text-black' : 'text-white/60 hover:text-white'
              }`}
            >
              <Moon className="h-4 w-4" />
            </button>
          </div>

          {/* Spray Trigger */}
          <button
            onClick={triggerSpray}
            disabled={isSpraying}
            className="absolute bottom-4 right-4 z-20 flex items-center gap-1.5 rounded-full border border-[var(--color-gold)] bg-gradient-to-r from-[var(--color-gold)] to-[#D4AF37] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[var(--color-emerald)] shadow-md hover:scale-105 active:scale-95 transition-all"
          >
            <Wind className="h-3.5 w-3.5" />
            <span>{isSpraying ? 'Misting...' : 'Test Spray'}</span>
          </button>
        </div>

        {/* Right Column: Information & Actions */}
        <div className="col-span-1 lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto max-h-[500px]">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-serif text-xs text-[var(--color-gold)]">
                {product.arabicName}
              </span>
              <span className="text-white/30">•</span>
              <span className="text-[10px] uppercase font-semibold text-[var(--color-gold)]/80">
                {product.olfactoryFamily}
              </span>
            </div>

            <h2 className="font-serif text-2xl font-bold text-[var(--color-ivory)]">
              {product.name}
            </h2>
            <p className="text-xs text-[var(--color-gold)] mt-0.5 font-medium">
              {product.subtitle}
            </p>

            {/* Price */}
            {primaryVariant && (
              <div className="my-4 flex items-baseline gap-3">
                <span className="font-serif text-2xl font-bold text-[var(--color-gold)]">
                  {new Intl.NumberFormat('en-IN', {
                    style: 'currency',
                    currency: 'INR',
                    maximumFractionDigits: 0,
                  }).format(primaryVariant.priceInPaise / 100)}
                </span>
                {primaryVariant.compareAtPriceInPaise && (
                  <span className="text-xs text-white/50 line-through">
                    {new Intl.NumberFormat('en-IN', {
                      style: 'currency',
                      currency: 'INR',
                      maximumFractionDigits: 0,
                    }).format(primaryVariant.compareAtPriceInPaise / 100)}
                  </span>
                )}
              </div>
            )}

            {/* Olfactory Notes Mini-Pyramid */}
            <div className="space-y-2 border-t border-[var(--color-gold)]/20 pt-4 text-xs">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-white/50 block">Top Notes</span>
                <p className="text-[var(--color-gold)] font-medium">{product.notes.top.join(', ')}</p>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider text-white/50 block">Heart Notes</span>
                <p className="text-white/90 font-medium">{product.notes.heart.join(', ')}</p>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider text-white/50 block">Base Notes</span>
                <p className="text-[var(--color-gold)] font-medium">{product.notes.base.join(', ')}</p>
              </div>
            </div>

            {/* Performance Bar */}
            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[var(--color-gold)]/20 pt-4 text-xs">
              <div>
                <span className="text-[10px] text-white/50 uppercase">Endurance</span>
                <p className="font-bold text-[var(--color-gold)]">{product.longevityHours} Hours</p>
              </div>
              <div>
                <span className="text-[10px] text-white/50 uppercase">Sillage</span>
                <p className="font-bold text-[var(--color-gold)]">{product.sillage}</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-6 flex flex-col gap-2.5 border-t border-[var(--color-gold)]/20 pt-4">
            <button
              onClick={handleQuickAdd}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-[var(--color-gold)] bg-gradient-to-r from-[var(--color-gold)] to-[#D4AF37] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[var(--color-emerald)] shadow-lg hover:opacity-95 transition-all"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Add to Bag</span>
            </button>
            <a
              href={`https://wa.me/919825140115?text=${encodeURIComponent(`Salam Crown Perfume & Attar, I inspected ${product.name} in 3D and want to order it!`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full border border-[#25D366] bg-[#25D366]/15 px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[#25D366] hover:bg-[#25D366] hover:text-white transition-all"
            >
              <span>Order via WhatsApp (9825140115)</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
