"use client";

import { motion } from "framer-motion";

export default function ContactPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 md:px-8">
      <section className="grid gap-8 lg:grid-cols-2">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-orange-300">Contact</p>
          <h1 className="mt-2 font-[var(--font-display)] text-4xl font-semibold">Let&apos;s build your next project.</h1>

          <div className="glass mt-6 rounded-2xl p-5">
            <h2 className="text-lg font-semibold">Direct Details</h2>
            <ul className="mt-3 space-y-1 text-sm text-muted">
              <li>Location: Benoni, Johannesburg</li>
              <li>Phone: 061 785 8357</li>
              <li>Email: mckale876@icloud.com</li>
              <li>GitHub: github.com/mckalenaidoo</li>
            </ul>
          </div>

          <div className="glass mt-5 rounded-2xl p-5">
            <h2 className="text-lg font-semibold">Availability</h2>
            <div className="mt-3 h-52 rounded-xl border border-line bg-gradient-to-br from-orange-900/30 to-black/40 p-4 text-sm text-muted">
              Open to freelance and junior full-stack opportunities focused on Azure-backed web systems and polished UI delivery.
            </div>
          </div>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass neon-glow h-fit rounded-2xl p-6"
        >
          <h2 className="text-xl font-semibold">Send a project brief</h2>
          <p className="mt-2 text-sm text-muted">Share scope, timeline, and goals.</p>

          <div className="mt-5 space-y-4">
            <label className="block">
              <span className="mb-1 block text-xs uppercase tracking-[0.18em] text-muted">Full Name</span>
              <input
                className="focus-visible-ring w-full rounded-xl border border-line/80 bg-black/25 px-3 py-2 text-sm"
                placeholder="Your full name"
                required
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs uppercase tracking-[0.18em] text-muted">Email</span>
              <input
                type="email"
                className="focus-visible-ring w-full rounded-xl border border-line/80 bg-black/25 px-3 py-2 text-sm"
                placeholder="you@example.com"
                required
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs uppercase tracking-[0.18em] text-muted">Project Details</span>
              <textarea
                rows={5}
                className="focus-visible-ring w-full rounded-xl border border-line/80 bg-black/25 px-3 py-2 text-sm"
                placeholder="What do you want to build?"
                required
              />
            </label>

            <button
              type="submit"
              className="focus-visible-ring rounded-xl bg-orange-500 px-4 py-2 text-sm font-semibold text-black hover:bg-orange-400"
            >
              Send Inquiry
            </button>
          </div>
        </motion.form>
      </section>
    </main>
  );
}
