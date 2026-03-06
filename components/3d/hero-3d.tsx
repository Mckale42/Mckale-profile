"use client";

import { Canvas } from "@react-three/fiber";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { useMotionPreference } from "@/components/layout/motion-provider";
import { CodeMonolithScene } from "@/components/3d/code-monolith-scene";

function webGLAvailable() {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

function StaticFallback() {
  return (
    <div className="grid h-full place-items-center bg-[radial-gradient(circle_at_40%_35%,rgba(51,197,255,0.18),transparent_38%),radial-gradient(circle_at_68%_48%,rgba(30,255,186,0.14),transparent_34%),#04070d]">
      <div className="relative h-[330px] w-[230px] rounded-3xl border border-cyan-300/35 bg-gradient-to-b from-cyan-400/30 to-emerald-300/20 shadow-glow" />
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-35" />
    </div>
  );
}

export default function Hero3D() {
  const { reduceMotion } = useMotionPreference();
  const [isWebGLReady] = useState(() => webGLAvailable());
  const pointer = useRef({ x: 0, y: 0 });
  const scroll = useRef(0);
  const { scrollYProgress } = useScroll();

  const y = useTransform(scrollYProgress, [0, 0.35], [0, 70]);
  const scale = useTransform(scrollYProgress, [0, 0.35], [1, 0.88]);
  const rotate = useTransform(scrollYProgress, [0, 0.32], [0, -8]);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    scroll.current = value;
  });

  if (reduceMotion || !isWebGLReady) {
    return <StaticFallback />;
  }

  return (
    <motion.div style={{ y, scale, rotateX: rotate }} className="h-full w-full" aria-hidden>
      <Canvas
        gl={{ alpha: true, antialias: true }}
        camera={{ position: [0, 0.6, 5], fov: 45 }}
        dpr={[1, 1.5]}
        onPointerMove={(event) => {
          pointer.current = {
            x: (event.clientX / window.innerWidth) * 2 - 1,
            y: -((event.clientY / window.innerHeight) * 2 - 1)
          };
        }}
      >
        <CodeMonolithScene pointer={pointer} scroll={scroll} reduceMotion={reduceMotion} />
      </Canvas>
    </motion.div>
  );
}
