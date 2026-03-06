"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function LeafLikeForm() {
  const ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.y = clock.elapsedTime * 0.3;
    ref.current.rotation.z = Math.sin(clock.elapsedTime * 0.4) * 0.2;
  });

  return (
    <mesh ref={ref}>
      <torusKnotGeometry args={[0.8, 0.26, 220, 24, 2, 3]} />
      <meshStandardMaterial color="#10b981" emissive="#0b7c55" roughness={0.2} metalness={0.55} />
    </mesh>
  );
}

export default function AboutScene() {
  return (
    <Canvas camera={{ position: [0, 0.1, 3.9], fov: 45 }} dpr={[1, 1.5]}>
      <color attach="background" args={["#060d08"]} />
      <ambientLight intensity={0.8} />
      <pointLight position={[2, 2, 2]} intensity={18} color="#6df5c6" />
      <Environment preset="warehouse" />
      <Float speed={1.4} floatIntensity={0.7}>
        <LeafLikeForm />
      </Float>
    </Canvas>
  );
}
