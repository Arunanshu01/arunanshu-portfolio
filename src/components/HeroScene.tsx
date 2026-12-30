import React, { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer, Float } from '@react-three/drei';
import * as THREE from 'three';

class SceneErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function BrutalistSculpture({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const tiltedRingRef = useRef<THREE.Mesh>(null);

  const wireGeom = useMemo(() => new THREE.IcosahedronGeometry(2.05, 1), []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (!groupRef.current) return;

    const targetX = reducedMotion ? 0 : state.pointer.y * 0.35;
    const targetY = reducedMotion ? 0 : state.pointer.x * 0.45;

    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetX,
      0.06
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetY,
      0.06
    );

    if (!reducedMotion) {
      if (innerRef.current) {
        innerRef.current.rotation.y += dt * 0.28;
        innerRef.current.rotation.x += dt * 0.14;
      }
      if (outerRingRef.current) {
        outerRingRef.current.rotation.z -= dt * 0.16;
      }
      if (tiltedRingRef.current) {
        tiltedRingRef.current.rotation.x += dt * 0.12;
        tiltedRingRef.current.rotation.y += dt * 0.18;
      }
    }
  });

  return (
    <group ref={groupRef} scale={0.95}>
      <Float
        speed={reducedMotion ? 0 : 1.5}
        rotationIntensity={reducedMotion ? 0 : 0.25}
        floatIntensity={reducedMotion ? 0 : 0.35}
      >
        {/* Core liquid-chrome torus knot */}
        <mesh ref={innerRef} castShadow receiveShadow>
          <torusKnotGeometry args={[1.08, 0.34, 220, 36, 2, 3]} />
          <meshStandardMaterial
            color="#e6e6e1"
            metalness={0.98}
            roughness={0.14}
            envMapIntensity={1.65}
          />
        </mesh>

        {/* Precision matte-black geometric cage */}
        <lineSegments geometry={wireGeom}>
          <lineBasicMaterial color="#F5F5F0" transparent opacity={0.14} />
        </lineSegments>

        {/* Equatorial machined chrome ring */}
        <mesh ref={outerRingRef} rotation={[Math.PI / 2.2, 0.2, 0]}>
          <torusGeometry args={[2.15, 0.012, 16, 128]} />
          <meshStandardMaterial
            color="#F5F5F0"
            metalness={0.9}
            roughness={0.25}
            envMapIntensity={1.2}
          />
        </mesh>

        {/* Secondary obsidian tilted orbital ring */}
        <mesh ref={tiltedRingRef} rotation={[Math.PI / 3.4, Math.PI / 4, 0]}>
          <torusGeometry args={[2.45, 0.008, 16, 128]} />
          <meshStandardMaterial
            color="#555555"
            metalness={0.85}
            roughness={0.35}
          />
        </mesh>
      </Float>
    </group>
  );
}

function HeroFallback() {
  return (
    <div className="relative flex items-center justify-center w-full h-full">
      <div className="w-56 h-56 md:w-80 md:h-80 rounded-full border border-chalk/25 flex items-center justify-center">
        <div className="w-40 h-40 md:w-60 md:h-60 rounded-full border border-chalk/15 rotate-45 flex items-center justify-center">
          <div className="w-24 h-24 md:w-36 md:h-36 bg-gradient-to-br from-pure/90 via-ash/40 to-obsidian border border-chalk/40" />
        </div>
      </div>
    </div>
  );
}

export function HeroScene() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mqMobile = window.matchMedia('(max-width: 767px)');
    setReducedMotion(mqMotion.matches);
    setIsMobile(mqMobile.matches);

    const onMotion = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    const onMobile = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mqMotion.addEventListener('change', onMotion);
    mqMobile.addEventListener('change', onMobile);
    return () => {
      mqMotion.removeEventListener('change', onMotion);
      mqMobile.removeEventListener('change', onMobile);
    };
  }, []);

  return (
    <div className="relative w-full h-full select-none">
      <SceneErrorBoundary fallback={<HeroFallback />}>
        <Canvas
          camera={{ position: [0, 0, isMobile ? 6.6 : 5.6], fov: 40 }}
          dpr={isMobile ? [1, 1.5] : [1, 2]}
          gl={{
            antialias: true,
            alpha: true,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.15,
            powerPreference: 'high-performance',
          }}
        >
          {/* Pure monochrome studio lighting */}
          <ambientLight intensity={0.25} color="#ffffff" />
          <directionalLight position={[6, 6, 5]} intensity={2.4} color="#ffffff" />
          <directionalLight position={[-6, -4, -3]} intensity={1.1} color="#d4d4d0" />
          <pointLight position={[0, 4, 2]} intensity={1.6} color="#f5f5f0" />

          {/* Procedural studio softbox environment (no external HDRI fetches) */}
          <Environment resolution={256} frames={1}>
            <Lightformer
              form="rect"
              intensity={4}
              position={[0, 6, 3]}
              rotation={[Math.PI / 2.2, 0, 0]}
              scale={[14, 3, 1]}
              color="#ffffff"
            />
            <Lightformer
              form="rect"
              intensity={2.5}
              position={[-6, 1, 2]}
              rotation={[0, Math.PI / 2, 0]}
              scale={[8, 12, 1]}
              color="#e5e5e0"
            />
            <Lightformer
              form="rect"
              intensity={3}
              position={[6, -1, 1]}
              rotation={[0, -Math.PI / 2, 0]}
              scale={[8, 8, 1]}
              color="#ffffff"
            />
            <Lightformer
              form="ring"
              intensity={1.8}
              position={[0, -5, -4]}
              rotation={[-Math.PI / 2, 0, 0]}
              scale={10}
              color="#b5b5b0"
            />
          </Environment>

          <BrutalistSculpture reducedMotion={reducedMotion} />
        </Canvas>
      </SceneErrorBoundary>
    </div>
  );
}
