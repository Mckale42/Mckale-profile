"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, MeshDistortMaterial, OrbitControls, Sparkles } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function JarSculpt() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = clock.elapsedTime * 0.25;
    groupRef.current.position.y = Math.sin(clock.elapsedTime * 0.8) * 0.08;
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <cylinderGeometry args={[1, 1.1, 1.8, 64]} />
        <meshStandardMaterial color="#0e2319" metalness={0.5} roughness={0.24} />
      </mesh>
      <mesh position={[0, 1.02, 0]}>
        <cylinderGeometry args={[0.75, 0.75, 0.25, 48]} />
        <meshStandardMaterial color="#07130e" metalness={0.8} roughness={0.28} />
      </mesh>
      <mesh position={[0, -0.15, 0]}>
        <torusGeometry args={[1.3, 0.06, 32, 120]} />
        <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={0.6} />
      </mesh>
      <mesh position={[0, 0.05, 0]}>
        <icosahedronGeometry args={[0.55, 8]} />
        <MeshDistortMaterial color="#39e9aa" distort={0.22} speed={2.2} roughness={0.1} metalness={0.2} />
      </mesh>
    </group>
  );
}

export default function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0.6, 4.6], fov: 42 }} dpr={[1, 1.5]}>
      <color attach="background" args={["#050a07"]} />
      <ambientLight intensity={0.8} />
      <pointLight position={[2, 3, 2]} intensity={20} color="#5ef6c0" />
      <pointLight position={[-2, -2, -2]} intensity={8} color="#10b981" />
      <Environment preset="night" />
      <Float speed={1.5} floatIntensity={0.8}>
        <JarSculpt />
      </Float>
      <Sparkles count={80} size={2.4} speed={0.35} color="#9fffd7" />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.4} />
    </Canvas>
  );
}
