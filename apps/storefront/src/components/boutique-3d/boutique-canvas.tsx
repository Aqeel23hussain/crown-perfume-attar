'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { type BoutiqueZone } from './zone-selector';
import { SIGNATURE_FRAGRANCES } from '@crown/commerce-domain';
import Link from 'next/link';
import { X, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/cart-context';

interface BoutiqueCanvasProps {
  activeZone: BoutiqueZone;
  isTourActive?: boolean;
  onZoneChange?: (zone: BoutiqueZone) => void;
  onProductSelect?: (product: typeof SIGNATURE_FRAGRANCES[0]) => void;
  onComboCustomizerOpen?: () => void;
}

const ZONE_CAMERA_TARGETS: Record<
  BoutiqueZone,
  { pos: THREE.Vector3; lookAt: THREE.Vector3 }
> = {
  entrance: {
    pos: new THREE.Vector3(0, 3.5, 9),
    lookAt: new THREE.Vector3(0, 1.5, 0),
  },
  perfume_gallery: {
    pos: new THREE.Vector3(-4.5, 2.5, 2.5),
    lookAt: new THREE.Vector3(-3.5, 1.2, 0),
  },
  attar_counter: {
    pos: new THREE.Vector3(4.5, 2.5, 2.5),
    lookAt: new THREE.Vector3(3.5, 1.2, 0),
  },
  sanctuary_vault: {
    pos: new THREE.Vector3(0, 2.8, -4.5),
    lookAt: new THREE.Vector3(0, 1.5, -2),
  },
};

export function BoutiqueCanvas({
  activeZone,
  isTourActive,
  onZoneChange,
  onProductSelect,
  onComboCustomizerOpen,
}: BoutiqueCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedProduct, setSelectedProduct] = useState<typeof SIGNATURE_FRAGRANCES[0] | null>(null);
  const { addItem } = useCart();
  const cameraTargetsRef = useRef<{ pos: THREE.Vector3; lookAt: THREE.Vector3 }>({
    pos: ZONE_CAMERA_TARGETS[activeZone].pos.clone(),
    lookAt: ZONE_CAMERA_TARGETS[activeZone].lookAt.clone(),
  });

  useEffect(() => {
    cameraTargetsRef.current.pos.copy(ZONE_CAMERA_TARGETS[activeZone].pos);
    cameraTargetsRef.current.lookAt.copy(ZONE_CAMERA_TARGETS[activeZone].lookAt);
  }, [activeZone]);

  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x041812); // Deep Arabian Emerald Midnight
    scene.fog = new THREE.FogExp2(0x041812, 0.04);

    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.copy(ZONE_CAMERA_TARGETS[activeZone].pos);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.appendChild(renderer.domElement);

    // 2. Lighting System
    const ambientLight = new THREE.AmbientLight(0xfff5e6, 0.9);
    scene.add(ambientLight);

    const mainSpot = new THREE.SpotLight(0xc5a059, 2.8, 25, Math.PI / 4, 0.3);
    mainSpot.position.set(0, 10, 5);
    mainSpot.castShadow = true;
    scene.add(mainSpot);

    const amberFill = new THREE.PointLight(0xd4af37, 1.5, 15);
    amberFill.position.set(0, 3, 0);
    scene.add(amberFill);

    // 3. Environment & Flooring
    // Marble floor with gold sheen
    const floorGeo = new THREE.PlaneGeometry(30, 30);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x06231a,
      roughness: 0.15,
      metalness: 0.8,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    // Gold grid inlay ring
    const ringGeo = new THREE.RingGeometry(2.8, 3.0, 64);
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xc5a059,
      roughness: 0.3,
      metalness: 0.9,
    });
    const ring = new THREE.Mesh(ringGeo, goldMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.01;
    scene.add(ring);

    // 4. Arabian Architectural Arches (Pillars)
    const pillarMat = new THREE.MeshStandardMaterial({
      color: 0x1a120b, // Aged Teak
      roughness: 0.6,
      metalness: 0.2,
    });

    const createPillar = (x: number, z: number) => {
      const pGeo = new THREE.CylinderGeometry(0.2, 0.25, 6, 16);
      const pillar = new THREE.Mesh(pGeo, pillarMat);
      pillar.position.set(x, 3, z);
      pillar.castShadow = true;
      pillar.receiveShadow = true;
      scene.add(pillar);

      // Gold capital
      const capGeo = new THREE.BoxGeometry(0.6, 0.2, 0.6);
      const cap = new THREE.Mesh(capGeo, goldMat);
      cap.position.set(x, 5.9, z);
      scene.add(cap);
    };

    createPillar(-4, 4);
    createPillar(4, 4);
    createPillar(-4, -4);
    createPillar(4, -4);

    // 5. Podiums and Fragrance Objects
    const interactiveMeshes: THREE.Mesh[] = [];

    const createPodium = (
      x: number,
      z: number,
      fragranceIndex: number
    ) => {
      const podiumGroup = new THREE.Group();
      podiumGroup.position.set(x, 0, z);

      // Multi-tier Marble & Gold Base
      const baseGeo = new THREE.CylinderGeometry(0.8, 0.95, 1.1, 32);
      const baseMesh = new THREE.Mesh(baseGeo, floorMat);
      baseMesh.position.y = 0.55;
      baseMesh.castShadow = true;
      baseMesh.receiveShadow = true;
      podiumGroup.add(baseMesh);

      // Gold Inlaid Calligraphy Trim Ring
      const trimGeo = new THREE.TorusGeometry(0.85, 0.05, 16, 64);
      const trimMesh = new THREE.Mesh(trimGeo, goldMat);
      trimMesh.rotation.x = Math.PI / 2;
      trimMesh.position.y = 1.1;
      podiumGroup.add(trimMesh);

      // Glowing Velvet Dais
      const daisGeo = new THREE.CylinderGeometry(0.65, 0.65, 0.1, 32);
      const daisMat = new THREE.MeshStandardMaterial({
        color: 0x0a3325, // Deep emerald velvet
        roughness: 0.9,
      });
      const daisMesh = new THREE.Mesh(daisGeo, daisMat);
      daisMesh.position.y = 1.15;
      podiumGroup.add(daisMesh);

      const isAttar = fragranceIndex >= 11 && fragranceIndex < 20;
      const isCombo = fragranceIndex === 20;

      let bottleMesh: THREE.Mesh;

      if (isCombo) {
        // Presentation Box with 3 miniature tolas
        const boxGeo = new THREE.BoxGeometry(0.7, 0.18, 0.45);
        const boxMat = new THREE.MeshStandardMaterial({ color: 0x2b1704, roughness: 0.3 }); // Mahogany wood
        bottleMesh = new THREE.Mesh(boxGeo, boxMat);
        bottleMesh.position.y = 1.3;
        bottleMesh.castShadow = true;
        podiumGroup.add(bottleMesh);

        // 3 Golden Tolas inside
        for (let i = -1; i <= 1; i++) {
          const tolaGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.28, 6);
          const tolaMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, transmission: 0.9, roughness: 0.1 });
          const tola = new THREE.Mesh(tolaGeo, tolaMat);
          tola.position.set(i * 0.2, 0.12, 0);
          bottleMesh.add(tola);

          const cap = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.1, 8), goldMat);
          cap.position.y = 0.18;
          tola.add(cap);
        }
      } else if (isAttar) {
        // Authentic Hexagonal Crystal Tola (10ml)
        const tolaGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.6, 6);
        const glassMat = new THREE.MeshPhysicalMaterial({
          color: 0xffffff,
          transmission: 0.94,
          roughness: 0.05,
          ior: 1.52,
          reflectivity: 0.9,
        });
        bottleMesh = new THREE.Mesh(tolaGeo, glassMat);
        bottleMesh.position.y = 1.55;
        bottleMesh.castShadow = true;
        podiumGroup.add(bottleMesh);

        // Amber Nectar Core
        const innerGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.5, 6);
        const liquidMat = new THREE.MeshPhysicalMaterial({
          color: fragranceIndex === 18 ? 0x111111 : 0xd4a017,
          transmission: 0.8,
          roughness: 0.1,
        });
        const innerMesh = new THREE.Mesh(innerGeo, liquidMat);
        bottleMesh.add(innerMesh);

        // Gold Wand Cap Dome
        const capGeo = new THREE.SphereGeometry(0.12, 16, 16);
        const capMesh = new THREE.Mesh(capGeo, goldMat);
        capMesh.position.y = 0.38;
        bottleMesh.add(capMesh);
      } else {
        // 50ml Faceted Spray Flacon
        const bottleGeo = new THREE.CylinderGeometry(0.24, 0.28, 0.75, 8);
        const glassMat = new THREE.MeshPhysicalMaterial({
          color: fragranceIndex === 7 ? 0x88ccff : 0xffffff,
          transmission: 0.95,
          roughness: 0.04,
          ior: 1.54,
          reflectivity: 0.95,
        });
        bottleMesh = new THREE.Mesh(bottleGeo, glassMat);
        bottleMesh.position.y = 1.6;
        bottleMesh.castShadow = true;
        podiumGroup.add(bottleMesh);

        // Inner Liquid
        const liquidGeo = new THREE.CylinderGeometry(0.18, 0.22, 0.6, 16);
        const liquidMat = new THREE.MeshPhysicalMaterial({
          color: fragranceIndex === 7 ? 0x0077be : 0xd4a017,
          transmission: 0.85,
          roughness: 0.08,
        });
        const liquidMesh = new THREE.Mesh(liquidGeo, liquidMat);
        bottleMesh.add(liquidMesh);

        // Gold Atomizer Collar & Crown Cap
        const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.15, 16), goldMat);
        collar.position.y = 0.45;
        bottleMesh.add(collar);

        const capMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.15, 0.25, 16), goldMat);
        capMesh.position.y = 0.65;
        bottleMesh.add(capMesh);

        const jewel = new THREE.Mesh(new THREE.DodecahedronGeometry(0.06), new THREE.MeshStandardMaterial({ color: 0x054d38 }));
        jewel.position.y = 0.18;
        capMesh.add(jewel);
      }

      bottleMesh.userData = { fragranceIndex };
      interactiveMeshes.push(bottleMesh);
      scene.add(podiumGroup);
    };

    // Place Podiums for authentic Crown fragrance collection
    createPodium(0, 0, 0); // Crown Imperial 786 (Center Flagship)
    createPodium(-3.5, 0, 3); // Ultra Seduction (Left Gallery Front)
    createPodium(-4.5, -2, 7); // Hawas Al-Bahr (Left Gallery Back)
    createPodium(-2.5, -3.5, 9); // Aventis Imperial (Left Gallery Deep)
    createPodium(3.5, 0, 11); // Ameer Al Oudh (Right Attar Counter Front)
    createPodium(4.5, -2, 13); // Hajr Al-Aswad (Right Attar Counter Back)
    createPodium(2.5, -3.5, 18); // Kiswat Al-Kaaba (Right Attar Counter Deep)
    createPodium(0, -4, 20); // Majlis-e-Crown 3-Attar Royal Gift Set (Back Sanctuary Vault)

    // 5.5 Centerpiece: Sacred Arabian Bakhoor Burner (Mabkhara)
    const mabkharaGroup = new THREE.Group();
    mabkharaGroup.position.set(0, 0, -2.5);

    const burnerBase = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.5, 0.5, 8), goldMat);
    burnerBase.position.y = 0.25;
    mabkharaGroup.add(burnerBase);

    const burnerBowl = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.25, 0.4, 8), goldMat);
    burnerBowl.position.y = 0.65;
    mabkharaGroup.add(burnerBowl);

    // Glowing Ember
    const emberMat = new THREE.MeshStandardMaterial({
      color: 0xff3300,
      emissive: 0xff4400,
      emissiveIntensity: 2.5,
    });
    const ember = new THREE.Mesh(new THREE.DodecahedronGeometry(0.12), emberMat);
    ember.position.y = 0.8;
    mabkharaGroup.add(ember);
    scene.add(mabkharaGroup);

    // Bakhoor Incense Smoke Particle System
    const smokeCount = 120;
    const smokeGeo = new THREE.BufferGeometry();
    const smokePositions = new Float32Array(smokeCount * 3);
    const smokeSpeeds = new Float32Array(smokeCount);

    for (let i = 0; i < smokeCount; i++) {
      smokePositions[i * 3] = (Math.random() - 0.5) * 0.2;
      smokePositions[i * 3 + 1] = 0.8 + Math.random() * 2.5;
      smokePositions[i * 3 + 2] = -2.5 + (Math.random() - 0.5) * 0.2;
      smokeSpeeds[i] = 0.008 + Math.random() * 0.012;
    }

    smokeGeo.setAttribute('position', new THREE.BufferAttribute(smokePositions, 3));
    const smokeMat = new THREE.PointsMaterial({
      color: 0xd8d4cb,
      size: 0.12,
      transparent: true,
      opacity: 0.35,
      blending: THREE.NormalBlending,
    });
    const smokeSystem = new THREE.Points(smokeGeo, smokeMat);
    scene.add(smokeSystem);

    // 6. Floating Gold Dust Particle System
    const particleCount = 280;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 16;
      particlePositions[i + 1] = Math.random() * 5 + 0.2;
      particlePositions[i + 2] = (Math.random() - 0.5) * 16;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));

    const particleMat = new THREE.PointsMaterial({
      color: 0xc5a059,
      size: 0.06,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
    });
    const particleSystem = new THREE.Points(particleGeo, particleMat);
    scene.add(particleSystem);

    // 7. Raycasting & Interactive Navigation
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const userTargetPos = new THREE.Vector3().copy(ZONE_CAMERA_TARGETS[activeZone].pos);
    const userTargetLookAt = new THREE.Vector3().copy(ZONE_CAMERA_TARGETS[activeZone].lookAt);

    const handleClick = (e: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);

      // Check product meshes first
      const productHits = raycaster.intersectObjects(interactiveMeshes, true);
      if (productHits.length > 0 && productHits[0]) {
        let hitObj: THREE.Object3D | null = productHits[0].object;
        let idx = hitObj.userData?.fragranceIndex;
        while (idx === undefined && hitObj.parent) {
          hitObj = hitObj.parent;
          idx = hitObj.userData?.fragranceIndex;
        }

        if (typeof idx === 'number') {
          const selectedFragrance = SIGNATURE_FRAGRANCES[idx];
          if (selectedFragrance) {
            if (idx === 20 && onComboCustomizerOpen) {
              onComboCustomizerOpen();
            } else if (onProductSelect) {
              onProductSelect(selectedFragrance);
            } else {
              setSelectedProduct(selectedFragrance);
            }
            return;
          }
        }
      }

      // Check floor for click-to-walk navigation
      const floorHits = raycaster.intersectObject(floor);
      if (floorHits.length > 0 && floorHits[0]) {
        const pt = floorHits[0].point;
        userTargetPos.set(pt.x, 2.4, pt.z + 1.2);
        userTargetLookAt.set(pt.x, 1.2, pt.z - 1.0);
      }
    };

    // Keyboard Walking Navigation (WASD / Arrows & 1-4 Hotkeys)
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      const forward = new THREE.Vector3();
      camera.getWorldDirection(forward);
      forward.y = 0;
      forward.normalize();

      const side = new THREE.Vector3(-forward.z, 0, forward.x);
      const step = 0.8;

      if (e.code === 'KeyW' || e.code === 'ArrowUp') {
        userTargetPos.addScaledVector(forward, step);
        userTargetLookAt.addScaledVector(forward, step);
      } else if (e.code === 'KeyS' || e.code === 'ArrowDown') {
        userTargetPos.addScaledVector(forward, -step);
        userTargetLookAt.addScaledVector(forward, -step);
      } else if (e.code === 'KeyA' || e.code === 'ArrowLeft') {
        userTargetPos.addScaledVector(side, -step);
        userTargetLookAt.addScaledVector(side, -step);
      } else if (e.code === 'KeyD' || e.code === 'ArrowRight') {
        userTargetPos.addScaledVector(side, step);
        userTargetLookAt.addScaledVector(side, step);
      } else if (e.code === 'Digit1') {
        onZoneChange?.('entrance');
      } else if (e.code === 'Digit2') {
        onZoneChange?.('perfume_gallery');
      } else if (e.code === 'Digit3') {
        onZoneChange?.('attar_counter');
      } else if (e.code === 'Digit4') {
        onZoneChange?.('sanctuary_vault');
      }
    };

    // Touch & Pointer Drag Look-around
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;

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

      userTargetLookAt.x += dx * 0.015;
      userTargetLookAt.y -= dy * 0.015;
      userTargetLookAt.y = Math.max(0.5, Math.min(4.0, userTargetLookAt.y));

      prevX = x;
      prevY = y;
    };

    const handlePointerUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener('click', handleClick);
    dom.addEventListener('mousedown', handlePointerDown);
    dom.addEventListener('mousemove', handlePointerMove);
    window.addEventListener('mouseup', handlePointerUp);
    dom.addEventListener('touchstart', handlePointerDown);
    dom.addEventListener('touchmove', handlePointerMove);
    window.addEventListener('touchend', handlePointerUp);
    window.addEventListener('keydown', handleKeyDown);

    // 8. Animation Loop
    let animationFrameId: number;
    const currentLookAt = new THREE.Vector3().copy(cameraTargetsRef.current.lookAt);
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Sync target if zone changed via props
      const targetPos = cameraTargetsRef.current.pos;
      const targetLookAt = cameraTargetsRef.current.lookAt;

      // Smooth interpolation to target
      camera.position.lerp(targetPos, 0.04);
      currentLookAt.lerp(targetLookAt, 0.04);
      camera.lookAt(currentLookAt);

      // Hover and rotate interactive perfume bottles (respects reduced motion)
      const time = performance.now() * 0.0015;
      if (!prefersReducedMotion) {
        interactiveMeshes.forEach((mesh, idx) => {
          mesh.rotation.y += 0.01;
          mesh.position.y = 1.65 + Math.sin(time + idx * 0.8) * 0.05;
        });
      }

      // Gently animate gold dust
      const posAttr = particleGeo.getAttribute('position') as THREE.BufferAttribute | undefined;
      if (posAttr) {
        const positions = posAttr.array as Float32Array;
        for (let i = 1; i < particleCount * 3; i += 3) {
          const currentVal = positions[i];
          if (currentVal !== undefined) {
            positions[i] = currentVal + Math.sin(time + i) * 0.002;
          }
        }
        posAttr.needsUpdate = true;
      }

      // Animate Bakhoor Incense Smoke
      const smokePosAttr = smokeGeo.getAttribute('position') as THREE.BufferAttribute | undefined;
      if (smokePosAttr) {
        const sPositions = smokePosAttr.array as Float32Array;
        for (let i = 0; i < smokeCount; i++) {
          const yIdx = i * 3 + 1;
          const xIdx = i * 3;
          const speed = smokeSpeeds[i] ?? 0.01;
          const curY = sPositions[yIdx];
          const curX = sPositions[xIdx];
          if (curY !== undefined && curX !== undefined) {
            const nextY = curY + speed;
            sPositions[yIdx] = nextY > 3.5 ? 0.8 : nextY;
            sPositions[xIdx] = nextY > 3.5 ? (Math.random() - 0.5) * 0.2 : curX + Math.sin(time * 2 + i) * 0.003;
          }
        }
        smokePosAttr.needsUpdate = true;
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
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mouseup', handlePointerUp);
      window.removeEventListener('touchend', handlePointerUp);
      window.removeEventListener('keydown', handleKeyDown);
      dom.removeEventListener('click', handleClick);
      dom.removeEventListener('mousedown', handlePointerDown);
      dom.removeEventListener('mousemove', handlePointerMove);
      dom.removeEventListener('touchstart', handlePointerDown);
      dom.removeEventListener('touchmove', handlePointerMove);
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
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const handleQuickAdd = () => {
    if (!selectedProduct) return;
    const primaryVariant = selectedProduct.variants[0];
    if (!primaryVariant) return;
    addItem({
      productId: selectedProduct.product.id,
      variantId: primaryVariant.id,
      productSlug: selectedProduct.product.slug,
      productName: selectedProduct.product.name,
      variantTitle: primaryVariant.title,
      format: primaryVariant.format,
      unitPriceInPaise: primaryVariant.priceInPaise,
      quantity: 1,
    });
    setSelectedProduct(null);
  };

  return (
    <div className="relative h-full w-full">
      {/* 3D Canvas Mount */}
      <div ref={containerRef} className="h-full w-full cursor-grab active:cursor-grabbing" />

      {/* Interactive Hotspot Quick Preview Card */}
      {selectedProduct && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 w-full max-w-md px-4">
          <div className="rounded-xl border border-[var(--color-gold)]/40 bg-[var(--color-emerald)]/95 p-5 text-[var(--color-ivory)] shadow-[0_0_30px_rgba(197,160,89,0.3)] backdrop-blur-md">
            <div className="flex items-start gap-3">
              <div className="h-16 w-12 shrink-0 overflow-hidden rounded border border-[var(--color-gold)]/40 bg-black/50 p-1">
                <img
                  src={selectedProduct.product.imageUrl}
                  alt={selectedProduct.product.name}
                  className="h-full w-full object-contain"
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
              </div>
              <div className="flex-1">
                <span className="font-serif text-xs text-[var(--color-gold)]">
                  {selectedProduct.product.arabicName}
                </span>
                <h3 className="font-serif text-lg font-bold text-[var(--color-ivory)]">
                  {selectedProduct.product.name}
                </h3>
                <p className="text-xs text-[var(--color-ivory)]/75 mt-0.5">
                  {selectedProduct.product.subtitle}
                </p>
              </div>
              <button
                onClick={() => setSelectedProduct(null)}
                className="rounded-full p-1 text-[var(--color-ivory)]/60 hover:text-[var(--color-gold)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-[var(--color-gold)]/15 pt-3">
              <div>
                <span className="text-[10px] text-[var(--color-ivory)]/50 uppercase">Format</span>
                {selectedProduct.variants[0] && (
                  <>
                    <p className="text-xs font-semibold text-[var(--color-gold)]">
                      {selectedProduct.variants[0].title}
                    </p>
                    <p className="font-serif text-base font-bold text-[var(--color-ivory)]">
                      {new Intl.NumberFormat('en-IN', {
                        style: 'currency',
                        currency: 'INR',
                        maximumFractionDigits: 0,
                      }).format(selectedProduct.variants[0].priceInPaise / 100)}
                    </p>
                  </>
                )}
              </div>

              <div className="flex gap-2">
                <button
                  onClick={handleQuickAdd}
                  className="flex items-center gap-1.5 rounded-full border border-[var(--color-gold)] bg-[var(--color-gold)] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[var(--color-emerald)] shadow-md hover:bg-[var(--color-gold)]/90 transition-all"
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  <span>Quick Add</span>
                </button>
                <Link
                  href={`/products/${selectedProduct.product.slug}`}
                  className="flex items-center gap-1 rounded-full border border-[var(--color-gold)]/40 bg-[var(--color-gold)]/10 px-3.5 py-2 text-xs font-semibold text-[var(--color-gold)] hover:bg-[var(--color-gold)]/20 transition-all"
                >
                  <span>Details</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
