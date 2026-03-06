"use client";

import Image from "next/image";
import { addToCart } from "@/lib/cart";
import type { Product } from "@/lib/products";
import { Modal } from "@/components/dispensary/ui/modal";

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  return (
    <Modal open={Boolean(product)} title={product?.name ?? "Quick View"} onClose={onClose}>
      {product ? (
        <div className="grid gap-5 md:grid-cols-2">
          <div className="relative h-64 overflow-hidden rounded-xl border border-line/70">
            <Image src={product.images[0]} alt={product.name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-emerald-300">{product.category}</p>
            <p className="mt-2 text-sm text-muted">{product.description}</p>
            <ul className="mt-3 space-y-1 text-sm text-muted">
              <li>THC: {product.thc}%</li>
              <li>CBD: {product.cbd}%</li>
              <li>Flavor: {product.flavorNotes.join(", ")}</li>
            </ul>
            <button
              type="button"
              className="focus-visible-ring mt-5 rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-black"
              onClick={() => {
                addToCart(1);
                onClose();
              }}
            >
              Add to cart • R{product.price.toFixed(2)}
            </button>
          </div>
        </div>
      ) : null}
    </Modal>
  );
}
