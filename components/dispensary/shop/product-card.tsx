"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { addToCart } from "@/lib/cart";
import type { Product } from "@/lib/products";

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
}

export function ProductCard({ product, onQuickView }: ProductCardProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(x, [-0.5, 0.5], [-8, 8]);

  return (
    <motion.article
      className="glass neon-glow relative overflow-hidden rounded-2xl p-4"
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        x.set((event.clientX - rect.left) / rect.width - 0.5);
        y.set((event.clientY - rect.top) / rect.height - 0.5);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      <div className="relative h-44 overflow-hidden rounded-xl border border-line/70">
        <Image src={product.images[0]} alt={product.name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 25vw" />
      </div>
      <div className="mt-4">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-[var(--font-display)] text-lg font-semibold">{product.name}</h3>
          <span className="text-sm text-emerald-300">R{product.price.toFixed(2)}</span>
        </div>
        <p className="mt-1 text-xs uppercase tracking-[0.2em] text-muted">{product.category} • THC {product.thc}% • CBD {product.cbd}%</p>
        <p className="mt-2 line-clamp-2 text-sm text-muted">{product.description}</p>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          className="focus-visible-ring rounded-lg bg-emerald-500 px-3 py-2 text-xs font-semibold text-black hover:bg-emerald-400"
          onClick={() => {
            addToCart(1);
          }}
        >
          Add to cart
        </button>
        <button
          type="button"
          className="focus-visible-ring rounded-lg border border-line px-3 py-2 text-xs font-semibold text-text hover:bg-white/5"
          onClick={() => onQuickView(product)}
        >
          Quick view
        </button>
        <Link
          href={`/product/${product.slug}`}
          className="focus-visible-ring rounded-lg border border-emerald-300/30 px-3 py-2 text-xs font-semibold text-emerald-200 hover:bg-emerald-300/10"
        >
          Details
        </Link>
      </div>
    </motion.article>
  );
}
