"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Icosahedron, Sphere, Stars, Torus } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";
import { useMotionPreference } from "@/components/layout/motion-provider";

function EarthCore({ reduceMotion }: { reduceMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const outerRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock, pointer }) => {
    if (!groupRef.current || !outerRef.current || !ringARef.current || !ringBRef.current) return;

    const targetX = pointer.y * 0.2;
    const targetY = pointer.x * 0.24;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.05);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, 0.05);

    if (!reduceMotion) {
      const t = clock.elapsedTime;
      groupRef.current.rotation.z = Math.sin(t * 0.18) * 0.06;
      groupRef.current.position.y = Math.sin(t * 0.5) * 0.07;
      outerRef.current.rotation.y += 0.0022;
      ringARef.current.rotation.y += 0.006;
      ringARef.current.rotation.z += 0.002;
      ringBRef.current.rotation.x -= 0.0045;
      ringBRef.current.rotation.z -= 0.002;
    }
  });

  return (
    <group ref={groupRef}>
      <Sphere args={[1.12, 64, 64]}>
        <meshStandardMaterial
          color="#d2d2d2"
          metalness={0.28}
          roughness={0.4}
          emissive="#5f5f5f"
          emissiveIntensity={0.22}
        />
      </Sphere>

      <Sphere ref={outerRef} args={[1.18, 28, 28]}>
        <meshStandardMaterial
          color="#f4f4f4"
          transparent
          opacity={0.12}
          wireframe
          emissive="#ffffff"
          emissiveIntensity={0.2}
        />
      </Sphere>

      <Icosahedron args={[1.5, 1]}>
        <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.12} />
      </Icosahedron>

      <Torus ref={ringARef} args={[1.65, 0.03, 20, 180]} rotation={[1.1, 0.4, 0.4]}>
        <meshBasicMaterial color="#f7f7f7" transparent opacity={0.52} />
      </Torus>
      <Torus ref={ringBRef} args={[1.95, 0.02, 16, 180]} rotation={[0.3, 0.6, 1.2]}>
        <meshBasicMaterial color="#d9d9d9" transparent opacity={0.36} />
      </Torus>
    </group>
  );
}

function StaticPlanetFallback() {
  return (
    <div className="grid h-full place-items-center">
      <div className="hyper-earth-fallback" />
    </div>
  );
}

export function HyperEarth() {
  const { reduceMotion } = useMotionPreference();

  if (reduceMotion) {
    return <StaticPlanetFallback />;
  }

  return (
    <Canvas camera={{ position: [0, 0.2, 4.2], fov: 45 }} dpr={[1, 1.6]}>
      <fog attach="fog" args={["#050505", 6, 12]} />
      <ambientLight intensity={0.4} />
      <directionalLight intensity={1.4} position={[3.8, 2.5, 2]} color="#ffffff" />
      <pointLight intensity={1.1} position={[-3, -1.6, -2]} color="#cfcfcf" />
      <Stars radius={18} depth={8} count={380} factor={2.1} fade speed={0.2} />
      <EarthCore reduceMotion={reduceMotion} />
    </Canvas>
  );
}

