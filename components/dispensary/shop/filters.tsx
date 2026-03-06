"use client";

import type { ProductCategory } from "@/lib/products";

interface FiltersProps {
  query: string;
  onQueryChange: (value: string) => void;
  category: ProductCategory | "All";
  onCategoryChange: (value: ProductCategory | "All") => void;
  thc: [number, number];
  cbd: [number, number];
  onThcChange: (next: [number, number]) => void;
  onCbdChange: (next: [number, number]) => void;
  sortBy: "featured" | "price-low" | "price-high" | "thc-high";
  onSortByChange: (value: "featured" | "price-low" | "price-high" | "thc-high") => void;
}

const tabs: (ProductCategory | "All")[] = ["All", "Flower", "Edibles", "Vapes", "Accessories"];

export function Filters(props: FiltersProps) {
  return (
    <section className="glass rounded-2xl p-5">
      <div className="grid gap-4 lg:grid-cols-4">
        <label className="block">
          <span className="mb-1 block text-xs uppercase tracking-[0.16em] text-muted">Search</span>
          <input
            className="focus-visible-ring w-full rounded-xl border border-line/80 bg-black/25 px-3 py-2 text-sm text-text"
            placeholder="Search strains or products"
            value={props.query}
            onChange={(event) => props.onQueryChange(event.target.value)}
          />
        </label>

        <label className="block">
          <span className="mb-1 block text-xs uppercase tracking-[0.16em] text-muted">Sort</span>
          <select
            className="focus-visible-ring w-full rounded-xl border border-line/80 bg-black/25 px-3 py-2 text-sm text-text"
            value={props.sortBy}
            onChange={(event) => props.onSortByChange(event.target.value as FiltersProps["sortBy"])}
          >
            <option value="featured">Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="thc-high">THC: High to Low</option>
          </select>
        </label>

        <label className="block">
          <span className="mb-1 block text-xs uppercase tracking-[0.16em] text-muted">THC Min</span>
          <input
            type="range"
            min={0}
            max={90}
            value={props.thc[0]}
            onChange={(event) => props.onThcChange([Number(event.target.value), props.thc[1]])}
            className="w-full"
          />
          <span className="text-xs text-muted">{props.thc[0]}%+</span>
        </label>

        <label className="block">
          <span className="mb-1 block text-xs uppercase tracking-[0.16em] text-muted">CBD Min</span>
          <input
            type="range"
            min={0}
            max={20}
            value={props.cbd[0]}
            onChange={(event) => props.onCbdChange([Number(event.target.value), props.cbd[1]])}
            className="w-full"
          />
          <span className="text-xs text-muted">{props.cbd[0]}%+</span>
        </label>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            className={`focus-visible-ring rounded-full px-3 py-1.5 text-xs font-semibold transition ${
              props.category === tab
                ? "bg-emerald-500 text-black"
                : "border border-line bg-black/20 text-muted hover:text-text"
            }`}
            onClick={() => props.onCategoryChange(tab)}
          >
            {tab}
          </button>
        ))}
      </div>
    </section>
  );
}
