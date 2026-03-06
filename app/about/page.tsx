"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";

const AboutScene = dynamic(() => import("@/components/dispensary/three/about-scene"), {
  ssr: false,
  loading: () => <div className="h-full w-full animate-pulse rounded-2xl bg-orange-500/10" />
});

const highlights = [
  "Bachelor of Computer and Application Development (Varsity College Sandton, 2023–Present, graduating 2026).",
  "Higher Certificate in Mobile App & Web Development (Varsity College, completed 2022).",
  "Completed one month working for SOFTAA as a developer.",
  "Built and deployed practical projects using Azure, C#, .NET, SQL, and modern web technologies.",
  "Strong interest in secure APIs, software design, database management, and frontend creativity."
];

export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 md:px-8">
      <section className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.24em] text-orange-300">Profile</p>
          <h1 className="font-[var(--font-display)] text-4xl font-semibold md:text-5xl">Innovative, practical, and design-aware developer.</h1>
          <p className="text-sm text-muted md:text-base">
            I am currently completing my Bachelor of Computer and Application Development, with practical exposure to cloud computing,
            enterprise systems, and modern UI development. I combine coding fundamentals with a creative mindset to build scalable,
            polished applications.
          </p>
          <div className="space-y-3 pt-2">
            {highlights.map((point, index) => (
              <motion.article
                key={point}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.3, delay: index * 0.08 }}
                className="glass rounded-xl p-4 text-sm text-muted"
              >
                {point}
              </motion.article>
            ))}
          </div>
        </div>

        <div className="glass neon-glow h-[380px] overflow-hidden rounded-2xl">
          <AboutScene />
        </div>
      </section>

      <section className="mt-8 grid gap-4 md:grid-cols-2">
        <article className="glass rounded-xl p-5">
          <h2 className="text-lg font-semibold">Soft Skills</h2>
          <ul className="mt-3 space-y-1 text-sm text-muted">
            <li>UI/UX eye and frontend creativity</li>
            <li>Time management and self-direction</li>
            <li>Clear communicator and team player</li>
            <li>Passionate about learning and technology</li>
          </ul>
        </article>
        <article className="glass rounded-xl p-5">
          <h2 className="text-lg font-semibold">Interests</h2>
          <ul className="mt-3 space-y-1 text-sm text-muted">
            <li>Creative coding and design</li>
            <li>Music, esports, gym</li>
            <li>Tech community and volunteering</li>
          </ul>
        </article>
      </section>
    </main>
  );
}
