"use client";

import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";

const HeroScene = dynamic(() => import("@/components/dispensary/three/hero-scene"), {
  ssr: false,
  loading: () => <div className="h-full w-full animate-pulse rounded-2xl bg-orange-500/10" />
});

const highlights = [
  "Azure cloud-backed development and deployment",
  "Secure API design with practical enterprise patterns",
  "Modern UI/UX execution with strong frontend polish"
];

const quickStats = [
  { label: "Graduation", value: "2026" },
  { label: "SOFTAA", value: "1 Month" },
  { label: "Core Stack", value: "C# .NET Azure" },
  { label: "Location", value: "Benoni, JHB" }
];

export default function HomePage() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const beamY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const beamOpacity = useTransform(scrollYProgress, [0, 1], [0.9, 0.35]);

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 md:px-8">
      <section
        ref={heroRef}
        className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-black p-6 md:p-10"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_10%,rgba(255,158,93,0.24),transparent_38%),radial-gradient(circle_at_15%_90%,rgba(255,130,74,0.20),transparent_38%)]" />

        <motion.div
          style={{ y: beamY, opacity: beamOpacity }}
          className="pointer-events-none absolute inset-x-0 top-10 z-10 flex justify-center"
        >
          <motion.div
            animate={{ opacity: [0.45, 0.85, 0.45], scaleY: [0.95, 1.08, 0.95] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            className="h-[300px] w-[7px] rounded-full bg-gradient-to-b from-orange-100 via-orange-400 to-orange-700 shadow-[0_0_40px_rgba(255,142,80,0.85)] md:h-[420px]"
          />
        </motion.div>

        <div className="relative z-20 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="mt-6 md:mt-12">
            <p className="text-xs uppercase tracking-[0.25em] text-orange-200/85">Mckale Keanu Naidoo</p>
            <h1 className="mt-4 font-[var(--font-display)] text-4xl font-semibold leading-tight text-white md:text-6xl">
              Creative Full-Stack Developer | Azure Cloud Builder | UI/UX Enthusiast
            </h1>
            <p className="mt-4 max-w-2xl text-base text-white/70 md:text-lg">
              Innovative and driven developer with practical experience in cloud computing, secure web architecture,
              and enterprise application design. I build efficient, visually appealing, and scalable systems.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/projects"
                className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-white/90"
              >
                View Projects
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-white/45"
              >
                Contact Me
              </Link>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {quickStats.map((item) => (
                <div key={item.label} className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                  <p className="text-xs uppercase tracking-[0.16em] text-white/45">{item.label}</p>
                  <p className="mt-1 text-sm font-semibold text-orange-200">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="neon-glow h-[420px] overflow-hidden rounded-2xl border border-white/15 bg-[#0b0f17]/90 md:h-[500px]">
              <HeroScene />
            </div>
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-4 left-6 rounded-lg border border-white/20 bg-black/70 px-3 py-2 text-xs text-white/70"
            >
              Live 3D Visual
            </motion.div>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
              className="absolute -top-4 right-6 rounded-lg border border-white/20 bg-black/70 px-3 py-2 text-xs text-white/70"
            >
              Motion-Ready UI
            </motion.div>
          </div>
        </div>

        <div className="relative z-20 mt-10 grid gap-4 md:grid-cols-3">
          {highlights.map((text, index) => (
            <motion.article
              key={text}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.45 }}
              transition={{ duration: 0.35, delay: index * 0.08 }}
              className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-white/70"
            >
              {text}
            </motion.article>
          ))}
        </div>
      </section>

      <section className="mt-10 grid gap-4 md:grid-cols-2">
        <article className="glass rounded-2xl p-6">
          <p className="text-xs uppercase tracking-[0.2em] text-orange-300">Technical Skills</p>
          <p className="mt-3 text-sm text-muted">
            C#, Java, JavaScript, HTML, CSS, SQL · ASP.NET Core · Entity Framework · Azure (Blob, SQL, Queues,
            Functions) · Visual Studio · GitHub · Postman · SSMS.
          </p>
        </article>
        <article className="glass rounded-2xl p-6">
          <p className="text-xs uppercase tracking-[0.2em] text-orange-300">Current Focus</p>
          <p className="mt-3 text-sm text-muted">
            Building portfolio-grade products with cinematic UI, practical backend architecture, and cloud-ready deployment.
          </p>
        </article>
      </section>
    </main>
  );
}
