import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Lightweight interactive Three.js architectural depth layer:
 * renders subtle 3D wireframe glass planes & atmospheric blue depth particles
 * that respond smoothly to pointer movement.
 */
export const HeroCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animationFrameId = 0;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 12);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // Architectural wireframe skyscraper prisms on right side for 3D depth
    const towerSpecs = [
      { w: 2.4, h: 6.4, d: 2.4, x: 4.1, y: -0.3, z: -1.5, opacity: 0.14 },
      { w: 1.8, h: 4.8, d: 1.8, x: 2.2, y: -1.1, z: -2.4, opacity: 0.1 },
      { w: 2.1, h: 5.2, d: 2.1, x: 5.8, y: -0.9, z: -2.8, opacity: 0.09 },
    ];

    const disposables: Array<{ dispose: () => void }> = [];

    towerSpecs.forEach((spec) => {
      const boxGeo = new THREE.BoxGeometry(spec.w, spec.h, spec.d);
      const edges = new THREE.EdgesGeometry(boxGeo);
      const lineMat = new THREE.LineBasicMaterial({
        color: 0x3b82f6,
        transparent: true,
        opacity: spec.opacity,
      });
      const wireframe = new THREE.LineSegments(edges, lineMat);
      wireframe.position.set(spec.x, spec.y, spec.z);
      wireframe.rotation.y = -0.35;
      group.add(wireframe);

      boxGeo.dispose();
      disposables.push(edges, lineMat);
    });

    // Subtle atmospheric ambient particles
    const particleCount = 110;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.35) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 11;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 2;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const particleMat = new THREE.PointsMaterial({
      color: 0x60a5fa,
      size: 0.045,
      transparent: true,
      opacity: 0.45,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    group.add(particles);
    disposables.push(particleGeo, particleMat);

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      pointer.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();
    const animate = () => {
      const elapsed = clock.getElapsedTime();
      pointer.x += (pointer.targetX - pointer.x) * 0.04;
      pointer.y += (pointer.targetY - pointer.y) * 0.04;

      if (!prefersReducedMotion) {
        group.rotation.y = pointer.x * 0.08 + Math.sin(elapsed * 0.25) * 0.02;
        group.rotation.x = -pointer.y * 0.05;
        particles.rotation.y = elapsed * 0.015;
      }

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none z-10 opacity-85"
      aria-hidden="true"
    />
  );
};
