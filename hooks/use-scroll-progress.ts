"use client";

import { useScroll } from "framer-motion";

export function usePageScrollProgress() {
  const { scrollYProgress } = useScroll();
  return scrollYProgress;
}
