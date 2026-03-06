"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform
} from "framer-motion";
import { Sparkles } from "lucide-react";
import type { PropsWithChildren } from "react";

export function GalaxyButton({
  children,
  href
}: PropsWithChildren<{ href: string }>) {
  return (
    <a href={href} className="galaxy-btn focus-ring">
      <span>{children}</span>
      <i aria-hidden className="galaxy-btn__flare" />
    </a>
  );
}

export function TiltCard({ children }: PropsWithChildren) {
  const shouldReduce = useReducedMotion();
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);

  const rotateX = useTransform(mouseY, [0, 100], [6, -6]);
  const rotateY = useTransform(mouseX, [0, 100], [-6, 6]);

  return (
    <motion.article
      onMouseMove={(event) => {
        if (shouldReduce) return;
        const rect = event.currentTarget.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;
        mouseX.set(x);
        mouseY.set(y);
      }}
      style={shouldReduce ? undefined : { rotateX, rotateY }}
      whileHover={shouldReduce ? undefined : { y: -4, scale: 1.01 }}
      className="galaxy-tilt glass-panel rounded-2xl p-5"
    >
      {children}
    </motion.article>
  );
}

const orbitItems = ["TypeScript", "Next.js", "Node", "GraphQL", "K8s", "CI/CD"];

export function OrbitStack() {
  const shouldReduce = useReducedMotion();

  return (
    <div className="orbit-wrap" aria-hidden>
      <motion.div
        animate={shouldReduce ? undefined : { rotate: 360 }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
        className="orbit-ring"
      >
        {orbitItems.map((item, index) => {
          const angle = (index / orbitItems.length) * Math.PI * 2;
          const x = Math.cos(angle) * 140;
          const y = Math.sin(angle) * 140;

          return (
            <span
              key={item}
              className="orbit-pill"
              style={{ transform: `translate(${x}px, ${y}px)` }}
            >
              {item}
            </span>
          );
        })}
      </motion.div>
      <div className="orbit-core">
        <Sparkles size={22} />
      </div>
    </div>
  );
}
