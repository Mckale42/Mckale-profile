"use client";

import { Grid, RoundedBox, Stars } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

interface CodeMonolithSceneProps {
  pointer: { current: { x: number; y: number } };
  scroll: { current: number };
  reduceMotion: boolean;
}

export function CodeMonolithScene({ pointer, scroll, reduceMotion }: CodeMonolithSceneProps) {
  const monolithRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const monolithColor = useRef(new THREE.Color("#d9d9d9"));
  const glowColor = useRef(new THREE.Color("#f3f3f3"));

  useFrame(({ clock, camera }) => {
    if (!monolithRef.current || !glowRef.current || !groupRef.current) return;

    const targetX = pointer.current.y * 0.16;
    const targetY = pointer.current.x * 0.24;

    monolithRef.current.rotation.x = THREE.MathUtils.lerp(monolithRef.current.rotation.x, targetX, 0.06);
    monolithRef.current.rotation.y = THREE.MathUtils.lerp(monolithRef.current.rotation.y, targetY, 0.06);
    const scrollShift = THREE.MathUtils.clamp(scroll.current * 1.8, 0, 1.2);
    groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, scrollShift * 0.9, 0.08);
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      0.4 - scrollShift * 0.46,
      0.08
    );
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, 5 - scrollShift * 0.7, 0.06);
    camera.rotation.x = THREE.MathUtils.lerp(camera.rotation.x, -scrollShift * 0.065, 0.04);

    if (!reduceMotion) {
      monolithRef.current.position.y = Math.sin(clock.elapsedTime * 0.72) * 0.06;
      monolithRef.current.rotation.z = Math.sin(clock.elapsedTime * 0.24) * 0.04;
      const luma = 0.7 + Math.sin(clock.elapsedTime * 0.3) * 0.08;
      const haloLuma = 0.84 + Math.sin(clock.elapsedTime * 0.22) * 0.06;
      monolithColor.current.setHSL(0, 0, luma);
      glowColor.current.setHSL(0, 0, haloLuma);
      const material = monolithRef.current.material as THREE.MeshStandardMaterial;
      const haloMaterial = glowRef.current.material as THREE.MeshStandardMaterial;
      material.color.copy(monolithColor.current);
      material.emissive.copy(monolithColor.current).multiplyScalar(0.15);
      haloMaterial.color.copy(glowColor.current);
      haloMaterial.emissive.copy(glowColor.current).multiplyScalar(0.4);
    }
  });

  return (
    <>
      <fog attach="fog" args={["#050505", 5, 18]} />
      <ambientLight intensity={0.32} />
      <pointLight intensity={2.2} position={[4, 5, 5]} color="#ffffff" />
      <pointLight intensity={1.4} position={[-4, -2, -2]} color="#d9d9d9" />

      <group ref={groupRef} position={[0, 0.4, 0]}>
        <RoundedBox ref={monolithRef} args={[1.6, 2.2, 0.64]} radius={0.08} smoothness={8}>
          <meshStandardMaterial
            color="#d9d9d9"
            metalness={0.5}
            roughness={0.2}
            emissive="#ffffff"
            emissiveIntensity={0.45}
          />
        </RoundedBox>
        <RoundedBox ref={glowRef} args={[1.72, 2.32, 0.7]} radius={0.1} smoothness={4}>
          <meshStandardMaterial
            color="#f2f2f2"
            transparent
            opacity={0.13}
            blending={THREE.AdditiveBlending}
            emissive="#ffffff"
            emissiveIntensity={0.9}
          />
        </RoundedBox>
      </group>

      <Grid
        position={[0, -1.2, -2]}
        args={[20, 12]}
        cellSize={0.6}
        cellThickness={0.35}
        sectionSize={2}
        sectionThickness={0.8}
        fadeDistance={30}
        fadeStrength={1.5}
        infiniteGrid
        cellColor="#1a1a1a"
        sectionColor="#343434"
      />

      <Stars radius={30} depth={16} count={650} factor={2.2} fade speed={0.35} />
    </>
  );
}
