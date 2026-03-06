"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const STORAGE_KEY = "dispensary-age-verified";

export function AgeGate() {
  const [state, setState] = useState<"open" | "denied" | "accepted">(() => {
    if (typeof window === "undefined") return "open";
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored === "true" ? "accepted" : "open";
  });

  if (state === "accepted") return null;

  if (state === "denied") {
    return (
      <div className="fixed inset-0 z-[120] grid place-items-center bg-black/90 p-6">
        <div className="glass neon-glow max-w-md rounded-2xl p-7 text-center">
          <h2 className="text-2xl font-semibold">Sorry, this is a 21+ experience.</h2>
          <p className="mt-3 text-sm text-muted">Please return when you meet the legal age requirement in your region.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[120] grid place-items-center bg-black/75 p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass neon-glow w-full max-w-lg rounded-2xl p-8"
        role="dialog"
        aria-modal="true"
        aria-labelledby="age-gate-title"
      >
        <p className="text-xs uppercase tracking-[0.25em] text-emerald-300">Age Verification</p>
        <h2 id="age-gate-title" className="mt-3 text-3xl font-semibold leading-tight">
          Are you 21 or older?
        </h2>
        <p className="mt-3 text-sm text-muted">
          You must be of legal age to enter this cannabis retail experience. Please consume responsibly.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            className="focus-visible-ring rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-black"
            onClick={() => {
              window.localStorage.setItem(STORAGE_KEY, "true");
              setState("accepted");
            }}
          >
            Yes, enter
          </button>
          <button
            type="button"
            className="focus-visible-ring rounded-xl border border-line px-4 py-2 text-sm font-semibold text-text"
            onClick={() => setState("denied")}
          >
            No
          </button>
        </div>
      </motion.div>
    </div>
  );
}
