"use client";

import { motion } from "framer-motion";
import type { PropsWithChildren } from "react";
import { useMotionPreference } from "@/components/layout/motion-provider";

export function Reveal({ children, delay = 0 }: PropsWithChildren<{ delay?: number }>) {
  const { reduceMotion } = useMotionPreference();

  if (reduceMotion) {
    return <>{children}</>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1], delay }}
    >
      {children}
    </motion.div>
  );
}
