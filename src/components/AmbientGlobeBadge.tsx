import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { latLonToVector3 } from '../utils/earthTexture';
import { useTheme } from '../context/ThemeContext';

interface AmbientGlobeBadgeProps {
  size?: number;
  className?: string;
  showPing?: boolean;
}

export const AmbientGlobeBadge: React.FC<AmbientGlobeBadgeProps> = ({
  size = 56,
  className = '',
  showPing = true,
}) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    let isDisposed = false;
    let isVisible = true;
    let animId: number | null = null;

    // 1. Intersection Observer to pause when scrolled out of view
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
        });
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    // 2. Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 50);
    camera.position.z = 6.2;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'low-power',
      });
      renderer.setSize(size, size);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    } catch {
      return;
    }

    const globeRadius = 1.8;
    const globeGroup = new THREE.Group();
    // Tilt slightly towards northern tropics to feature Lagos (lat ~6.5°)
    globeGroup.rotation.x = 0.22;
    scene.add(globeGroup);

    // Subtle sphere core
    const coreGeo = new THREE.SphereGeometry(globeRadius * 0.98, 24, 24);
    const coreMat = new THREE.MeshBasicMaterial({
      color: isDark ? 0x18241d : 0xede9de,
      transparent: true,
      opacity: 0.85,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    globeGroup.add(coreMesh);

    // Wireframe graticule latitude & longitude rings
    const wireGeo = new THREE.WireframeGeometry(new THREE.SphereGeometry(globeRadius, 14, 14));
    const wireMat = new THREE.LineBasicMaterial({
      color: isDark ? 0xc2d77a : 0x263b30,
      transparent: true,
      opacity: isDark ? 0.35 : 0.25,
    });
    const wireMesh = new THREE.LineSegments(wireGeo, wireMat);
    globeGroup.add(wireMesh);

    // Equator ring
    const eqGeo = new THREE.RingGeometry(globeRadius * 1.01, globeRadius * 1.03, 36);
    const eqMat = new THREE.MeshBasicMaterial({
      color: 0xc77b5b,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.6,
    });
    const eqMesh = new THREE.Mesh(eqGeo, eqMat);
    eqMesh.rotation.x = Math.PI / 2;
    globeGroup.add(eqMesh);

    // Lagos Coordinate Ping (Lat: 6.52, Lon: 3.38)
    const lagosPos = latLonToVector3(6.5244, 3.3792, globeRadius * 1.02);
    const pinGeo = new THREE.SphereGeometry(0.08, 12, 12);
    const pinMat = new THREE.MeshBasicMaterial({ color: 0xc2d77a });
    const pinMesh = new THREE.Mesh(pinGeo, pinMat);
    pinMesh.position.copy(lagosPos);
    globeGroup.add(pinMesh);

    // Lagos pulsing halo
    let lagosHalo: THREE.Mesh | null = null;
    if (showPing) {
      const haloGeo = new THREE.RingGeometry(0.1, 0.16, 24);
      const haloMat = new THREE.MeshBasicMaterial({
        color: 0xc2d77a,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.8,
      });
      lagosHalo = new THREE.Mesh(haloGeo, haloMat);
      lagosHalo.position.copy(lagosPos.clone().multiplyScalar(1.02));
      lagosHalo.lookAt(lagosPos.clone().multiplyScalar(2));
      globeGroup.add(lagosHalo);
    }

    let clock = new THREE.Clock();

    const animate = () => {
      if (isDisposed) return;

      if (isVisible) {
        const elapsed = clock.getElapsedTime();
        globeGroup.rotation.y += 0.007;

        if (lagosHalo) {
          const s = 1 + Math.sin(elapsed * 4) * 0.3;
          lagosHalo.scale.set(s, s, s);
          (lagosHalo.material as THREE.MeshBasicMaterial).opacity = 0.5 + Math.sin(elapsed * 4) * 0.4;
        }

        renderer.render(scene, camera);
      }

      animId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      isDisposed = true;
      if (animId) cancelAnimationFrame(animId);
      observer.disconnect();

      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      eqGeo.dispose();
      eqMat.dispose();
      pinGeo.dispose();
      pinMat.dispose();
      renderer.dispose();
    };
  }, [size, isDark, showPing]);

  return (
    <div
      ref={containerRef}
      className={`relative inline-flex items-center justify-center shrink-0 ${className}`}
      style={{ width: size, height: size }}
      title="Lagos, Nigeria (6.52° N, 3.38° E) Earth Coordinate"
    >
      <canvas ref={canvasRef} className="block w-full h-full pointer-events-none" />
    </div>
  );
};
