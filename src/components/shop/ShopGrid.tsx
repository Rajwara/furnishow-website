"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import ProductCard from "./ProductCard";
import { categorySlug, productCategories, products, type Product } from "@/lib/products";

type Sort = "featured" | "price-asc" | "price-desc" | "name";
const priceOf = (p: Product) => p.salePrice ?? p.price ?? 0;

/** Category pills + sort menu over the full product grid. */
export function ShopGrid({ category = "all", onCategory }: { category?: string; onCategory?: (slug: string) => void }) {
  const [sort, setSort] = useState<Sort>("featured");
  const [local, setLocal] = useState(category);
  const active = onCategory ? category : local;
  const choose = onCategory ?? setLocal;

  const list = useMemo(() => {
    const l = active === "all" ? [...products] : products.filter((p) => categorySlug(p.category) === active);
    if (sort === "price-asc") l.sort((a, b) => priceOf(a) - priceOf(b));
    if (sort === "price-desc") l.sort((a, b) => priceOf(b) - priceOf(a));
    if (sort === "name") l.sort((a, b) => a.name.localeCompare(b.name));
    return l;
  }, [active, sort]);

  const pills = [{ label: "All", slug: "all", n: products.length }, ...productCategories.map((c) => ({ label: c, slug: categorySlug(c), n: products.filter((p) => p.category === c).length }))];

  return (
    <div id="products-grid" className="scroll-mt-24">
      <div className="flex flex-col gap-5 border-b border-line pb-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 lg:mx-0 lg:flex-wrap lg:px-0" role="tablist" aria-label="Filter by category">
          {pills.map((c) => (
            <button
              key={c.slug}
              role="tab"
              aria-selected={active === c.slug}
              onClick={() => choose(c.slug)}
              className={`shrink-0 rounded-full border px-4 py-2 text-[14px] font-semibold leading-[1.2] transition-colors ${
                active === c.slug ? "border-ink bg-ink text-white" : "border-line bg-card text-muted hover:text-ink"
              }`}
            >
              {c.label} <span className={active === c.slug ? "text-white/60" : "text-faint"}>{c.n}</span>
            </button>
          ))}
        </div>
        <label className="flex shrink-0 items-center gap-2 text-[13px] text-body">
          Sort by
          <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="rounded-full border border-line bg-card px-3 py-2 text-[13px] font-semibold text-ink focus:outline-none focus:ring-2 focus:ring-accent/40">
            <option value="featured">Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="name">Name</option>
          </select>
        </label>
      </div>

      <p className="mt-5 text-[13px] text-body">{list.length} {list.length === 1 ? "piece" : "pieces"}</p>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
        {list.map((p, i) => (
          <ProductCard key={p.slug} product={p} priority={i < 4} />
        ))}
      </div>
    </div>
  );
}

/** Reads ?category= from the address so menu links like /shop?category=beds open filtered. */
export function ShopGridFromUrl() {
  const params = useSearchParams();
  const router = useRouter();
  const category = params.get("category") ?? "all";
  return (
    <ShopGrid
      category={category}
      onCategory={(slug) => router.replace(slug === "all" ? "/shop" : `/shop?category=${slug}`, { scroll: false })}
    />
  );
}
