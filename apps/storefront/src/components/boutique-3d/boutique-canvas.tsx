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
}: BoutiqueCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedProduct, setSelectedProduct] = useState<typeof SIGNATURE_FRAGRANCES[0] | null>(null);
  const { addItem } = useCart();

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

      // Marble Base
      const baseGeo = new THREE.CylinderGeometry(0.8, 0.9, 1.2, 32);
      const baseMesh = new THREE.Mesh(baseGeo, floorMat);
      baseMesh.position.y = 0.6;
      baseMesh.castShadow = true;
      baseMesh.receiveShadow = true;
      podiumGroup.add(baseMesh);

      // Gold Trim Ring
      const trimGeo = new THREE.TorusGeometry(0.82, 0.04, 16, 64);
      const trimMesh = new THREE.Mesh(trimGeo, goldMat);
      trimMesh.rotation.x = Math.PI / 2;
      trimMesh.position.y = 1.2;
      podiumGroup.add(trimMesh);

      // Floating Bottle / Crystal Vial Geometry
      const bottleGeo = new THREE.CylinderGeometry(0.2, 0.25, 0.65, 8);
      const glassMat = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        transmission: 0.9,
        opacity: 1,
        transparent: true,
        roughness: 0.05,
        ior: 1.5,
        reflectivity: 0.9,
      });
      const bottleMesh = new THREE.Mesh(bottleGeo, glassMat);
      bottleMesh.position.y = 1.65;
      bottleMesh.castShadow = true;
      bottleMesh.userData = { fragranceIndex };
      podiumGroup.add(bottleMesh);

      // Gold Cap
      const capGeo = new THREE.ConeGeometry(0.12, 0.25, 8);
      const capMesh = new THREE.Mesh(capGeo, goldMat);
      capMesh.position.y = 2.05;
      podiumGroup.add(capMesh);

      scene.add(podiumGroup);
      interactiveMeshes.push(bottleMesh);
    };

    // Place Podiums for authentic Crown fragrance collection
    createPodium(0, 0, 10); // Crown Imperial 786 (Center Flagship)
    createPodium(-3.5, 0, 2); // Ultra Male (Left Gallery Front)
    createPodium(-4.5, -2, 6); // Rasasi Hawas (Left Gallery Back)
    createPodium(-2.5, -3.5, 8); // Creed Avanters (Left Gallery Deep)
    createPodium(3.5, 0, 11); // Ameer Al Oud (Right Attar Counter Front)
    createPodium(4.5, -2, 13); // Hajre Aswad (Right Attar Counter Back)
    createPodium(2.5, -3.5, 18); // Keswa (Right Attar Counter Deep)
    createPodium(0, -4, 20); // Premium Attar Combo 3x10ml (Back Sanctuary Vault)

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

    // 7. Raycasting for Interaction
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const handleClick = (e: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(interactiveMeshes);

      if (intersects.length > 0 && intersects[0]) {
        const hit = intersects[0];
        const idx = hit.object.userData.fragranceIndex;
        if (typeof idx === 'number' && SIGNATURE_FRAGRANCES[idx]) {
          setSelectedProduct(SIGNATURE_FRAGRANCES[idx]);
        }
      }
    };

    renderer.domElement.addEventListener('click', handleClick);

    // 8. Animation Loop
    let animationFrameId: number;
    const currentLookAt = new THREE.Vector3().copy(ZONE_CAMERA_TARGETS[activeZone].lookAt);

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Camera smooth interpolation to target
      const target = ZONE_CAMERA_TARGETS[activeZone];
      camera.position.lerp(target.pos, 0.04);
      currentLookAt.lerp(target.lookAt, 0.04);
      camera.lookAt(currentLookAt);

      // Hover and rotate interactive perfume bottles
      const time = performance.now() * 0.0015;
      interactiveMeshes.forEach((mesh, idx) => {
        mesh.rotation.y += 0.01;
        mesh.position.y = 1.65 + Math.sin(time + idx * 0.8) * 0.05;
      });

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
      renderer.domElement.removeEventListener('click', handleClick);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [activeZone]);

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
