"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function buildPoints() {
  const values = new Float32Array(900);
  for (let i = 0; i < values.length; i += 3) {
    const base = i + 1;
    values[i] = (seededRandom(base) - 0.5) * 6;
    values[i + 1] = (seededRandom(base * 2) - 0.5) * 2;
    values[i + 2] = (seededRandom(base * 3) - 0.5) * 6;
  }
  return values;
}

const PARTICLE_POINTS = buildPoints();

function ParticleCloud() {
  const ref = useRef<THREE.Points>(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.y = clock.elapsedTime * 0.05;
  });

  return (
    <Points ref={ref} positions={PARTICLE_POINTS} stride={3} frustumCulled>
      <PointMaterial transparent color="#6ee7b7" size={0.03} sizeAttenuation depthWrite={false} />
    </Points>
  );
}

export default function ShopParticles() {
  return (
    <Canvas camera={{ position: [0, 0, 4.5], fov: 50 }} dpr={[1, 1.2]}>
      <color attach="background" args={["#050b07"]} />
      <ambientLight intensity={0.8} />
      <ParticleCloud />
    </Canvas>
  );
}
