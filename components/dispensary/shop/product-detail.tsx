"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import { addToCart } from "@/lib/cart";
import type { Product } from "@/lib/products";

interface ProductDetailProps {
  product: Product;
}

export function ProductDetail({ product }: ProductDetailProps) {
  const [activeImage, setActiveImage] = useState(product.images[0]);
  const [pulse, setPulse] = useState(0);

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 md:px-8">
      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <section>
          <div className="relative h-[360px] overflow-hidden rounded-2xl border border-line/70">
            <Image src={activeImage} alt={product.name} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 60vw" />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
            {product.images.map((image) => (
              <button
                type="button"
                key={image}
                className={`focus-visible-ring relative h-24 overflow-hidden rounded-xl border ${
                  image === activeImage ? "border-emerald-400" : "border-line/60"
                }`}
                onClick={() => setActiveImage(image)}
              >
                <Image src={image} alt={product.name} fill className="object-cover" sizes="25vw" />
              </button>
            ))}
          </div>

          <article className="glass mt-6 rounded-2xl p-6">
            <p className="text-xs uppercase tracking-[0.2em] text-emerald-300">Strain Info</p>
            <h1 className="mt-3 font-[var(--font-display)] text-4xl font-semibold">{product.name}</h1>
            <p className="mt-2 text-sm text-muted">{product.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {product.flavorNotes.map((note) => (
                <span key={note} className="rounded-full border border-line bg-black/30 px-3 py-1 text-xs text-muted">
                  {note}
                </span>
              ))}
            </div>
            <p className="mt-4 text-sm text-muted">Metadata only: THC {product.thc}% • CBD {product.cbd}% • {product.strain}</p>
          </article>
        </section>

        <aside className="lg:sticky lg:top-24 lg:h-fit">
          <motion.div
            animate={{ boxShadow: pulse ? "0 0 0 2px rgba(16,185,129,0.45), 0 0 28px rgba(16,185,129,0.25)" : "0 0 0 1px rgba(16,185,129,0.2)" }}
            transition={{ duration: 0.25 }}
            className="glass rounded-2xl p-6"
          >
            <h2 className="text-lg font-semibold">Purchase Panel</h2>
            <p className="mt-2 text-sm text-muted">No medical claims. 21+ responsible-use retail only.</p>
            <div className="mt-4 space-y-2 text-sm text-muted">
              <p>Category: {product.category}</p>
              <p>THC: {product.thc}%</p>
              <p>CBD: {product.cbd}%</p>
              <p>Price: R{product.price.toFixed(2)}</p>
            </div>
            <button
              type="button"
              className="focus-visible-ring mt-6 w-full rounded-xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-black hover:bg-emerald-400"
              onClick={() => {
                addToCart(1);
                setPulse((prev) => prev + 1);
              }}
            >
              Add to Cart
            </button>
          </motion.div>
        </aside>
      </div>
    </main>
  );
}
