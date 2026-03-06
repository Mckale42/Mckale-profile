"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useMotionPreference } from "@/components/layout/motion-provider";

export function SpaceBackdrop() {
  const { reduceMotion } = useMotionPreference();
  const { scrollYProgress } = useScroll();

  const nebulaY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -260]);
  const starsY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 420]);
  const coreScale = useTransform(scrollYProgress, [0, 0.6], [1, reduceMotion ? 1 : 1.32]);
  const coreOpacity = useTransform(scrollYProgress, [0, 0.4, 0.8], [0.24, 0.38, 0.12]);
  const horizonOpacity = useTransform(
    scrollYProgress,
    [0, 1],
    [0.14, reduceMotion ? 0.14 : 0.36]
  );
  const streakOneOpacity = useTransform(
    scrollYProgress,
    [0.12, 0.18, 0.24],
    [0, reduceMotion ? 0 : 0.45, 0]
  );
  const streakTwoOpacity = useTransform(
    scrollYProgress,
    [0.34, 0.42, 0.5],
    [0, reduceMotion ? 0 : 0.42, 0]
  );
  const streakThreeOpacity = useTransform(
    scrollYProgress,
    [0.58, 0.66, 0.74],
    [0, reduceMotion ? 0 : 0.35, 0]
  );
  const streakY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -160]);
  const phaseTwoOpacity = useTransform(
    scrollYProgress,
    [0.16, 0.28, 0.5, 0.9],
    [0, reduceMotion ? 0.12 : 0.45, reduceMotion ? 0.14 : 0.62, 0.5]
  );
  const phaseTwoScale = useTransform(scrollYProgress, [0.2, 0.9], [1, reduceMotion ? 1 : 1.08]);
  const phaseTwoY = useTransform(scrollYProgress, [0.2, 0.9], [0, reduceMotion ? 0 : -120]);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
      <motion.div className="space-nebula" style={{ y: nebulaY }} />
      <motion.div
        className="space-nebula-two"
        style={{ opacity: phaseTwoOpacity, scale: phaseTwoScale, y: phaseTwoY }}
      />
      <motion.div className="space-stars" style={{ y: starsY }} />
      <motion.div className="space-stars space-stars--far" style={{ y: starsY, opacity: 0.45 }} />
      <motion.div className="space-core" style={{ scale: coreScale, opacity: coreOpacity }} />
      <motion.div className="space-streaks" style={{ y: streakY, opacity: streakOneOpacity }} />
      <motion.div
        className="space-streaks space-streaks--alt"
        style={{ y: streakY, opacity: streakTwoOpacity }}
      />
      <motion.div
        className="space-streaks space-streaks--soft"
        style={{ y: streakY, opacity: streakThreeOpacity }}
      />
      <div className="space-vignette" />
      <motion.div className="space-horizon" style={{ opacity: horizonOpacity }} />
    </div>
  );
}
