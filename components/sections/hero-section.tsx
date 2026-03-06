"use client";

import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "framer-motion";
import { LinkButton } from "@/components/ui/button";
import { useMotionPreference } from "@/components/layout/motion-provider";

const Hero3D = dynamic(() => import("@/components/3d/hero-3d"), {
  ssr: false,
  loading: () => <div className="h-full w-full animate-pulse rounded-3xl bg-panel/60" />
});

const kpis = [
  { label: "Projects", value: "18+" },
  { label: "Years", value: "8" },
  { label: "Core Stack", value: "TS / Node / React" },
  { label: "Open-source", value: "45 repos" }
];

export function HeroSection() {
  const { reduceMotion, userReducedMotion, setUserReducedMotion } = useMotionPreference();
  const { scrollYProgress } = useScroll();
  const copyY = useTransform(scrollYProgress, [0, 0.32], [0, reduceMotion ? 0 : 90]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.34], [1, reduceMotion ? 1 : 0.15]);
  const sceneY = useTransform(scrollYProgress, [0, 0.38], [0, reduceMotion ? 0 : 120]);
  const sceneScale = useTransform(scrollYProgress, [0, 0.38], [1, reduceMotion ? 1 : 0.82]);
  const lensRotate = useTransform(scrollYProgress, [0, 0.36], [0, reduceMotion ? 0 : 42]);
  const lensScale = useTransform(scrollYProgress, [0, 0.36], [1, reduceMotion ? 1 : 1.24]);
  const lensOpacity = useTransform(scrollYProgress, [0, 0.16, 0.36], [0.34, 0.5, 0.2]);

  return (
    <section
      className="relative isolate min-h-[calc(100vh-4rem)] overflow-hidden border-b border-line/30"
      aria-labelledby="hero-title"
    >
      <div className="section-shell relative grid min-h-[calc(100vh-4rem)] items-center gap-10 py-10 lg:grid-cols-[1.05fr_1fr]">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.2, 0.7, 0.2, 1] }}
          style={{ y: copyY, opacity: copyOpacity }}
          className="space-y-6"
        >
          <p className="text-xs uppercase tracking-[0.26em] text-accent">Senior Developer Portfolio</p>
          <h1 id="hero-title" className="max-w-xl text-4xl font-semibold tracking-tight md:text-6xl">
            Hi, I&apos;m Mabluza - I build reliable, high-performance software.
          </h1>
          <p className="max-w-xl text-base text-muted md:text-lg">
            Full-stack developer focused on clean architecture, delightful UX, and measurable impact.
          </p>
          <div className="flex flex-wrap gap-3">
            <LinkButton href="/projects">View Projects</LinkButton>
            <LinkButton href="/contact" variant="secondary">
              Contact
            </LinkButton>
            <button
              type="button"
              onClick={() => setUserReducedMotion(!userReducedMotion)}
              className="rounded-xl border border-line px-4 py-2.5 text-sm text-muted transition hover:text-text focus-ring"
            >
              {reduceMotion ? "Enable Motion" : "Reduce Motion"}
            </button>
          </div>
          <div className="glass-panel grid gap-3 rounded-2xl p-4 sm:grid-cols-2 lg:grid-cols-4">
            {kpis.map((item) => (
              <div key={item.label}>
                <p className="text-xs uppercase tracking-wide text-muted">{item.label}</p>
                <p className="mt-1 text-sm font-medium text-text">{item.value}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          style={{ y: sceneY, scale: sceneScale }}
          className="relative h-[55vh] min-h-[360px] w-full overflow-hidden lg:h-[70vh]"
        >
          <motion.div
            className="space-lensing"
            style={{ rotate: lensRotate, scale: lensScale, opacity: lensOpacity }}
          />
          <motion.div className="space-lensing-ring" style={{ rotate: lensRotate }} />
          <div className="space-accretion" />
          <div className="pointer-events-none absolute inset-0 rounded-[2rem] border border-line/25" />
          <Hero3D />
        </motion.div>
      </div>
    </section>
  );
}
