"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import ProductCard from "./ProductCard";
import { categorySlug, productCategories, products, type Product } from "@/lib/products";
import { searchProducts } from "@/lib/search";

type Sort = "featured" | "price-asc" | "price-desc" | "name";
const priceOf = (p: Product) => p.salePrice ?? p.price ?? 0;

/** Category pills + sort menu over the full product grid. `query` narrows it to search results. */
export function ShopGrid({
  category = "all",
  onCategory,
  query = "",
  onClearQuery,
}: {
  category?: string;
  onCategory?: (slug: string) => void;
  query?: string;
  onClearQuery?: () => void;
}) {
  const [sort, setSort] = useState<Sort>("featured");
  const [local, setLocal] = useState(category);
  const active = onCategory ? category : local;
  const choose = onCategory ?? setLocal;

  const list = useMemo(() => {
    const base = query.trim() ? searchProducts(query) : products;
    const l = active === "all" ? [...base] : base.filter((p) => categorySlug(p.category) === active);
    if (sort === "price-asc") l.sort((a, b) => priceOf(a) - priceOf(b));
    if (sort === "price-desc") l.sort((a, b) => priceOf(b) - priceOf(a));
    if (sort === "name") l.sort((a, b) => a.name.localeCompare(b.name));
    return l;
  }, [active, sort, query]);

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

      <div className="mt-5 flex flex-wrap items-center gap-3 text-[13px] text-body">
        <p>
          {list.length} {list.length === 1 ? "piece" : "pieces"}
          {query.trim() && (
            <>
              {" "}
              for <strong className="font-semibold text-ink">&ldquo;{query.trim()}&rdquo;</strong>
            </>
          )}
        </p>
        {query.trim() && onClearQuery && (
          <button onClick={onClearQuery} className="rounded-full border border-line bg-card px-3 py-1 text-[12.5px] font-semibold text-ink hover:border-ink">
            Clear search ×
          </button>
        )}
      </div>
      {!list.length && (
        <p className="mt-10 text-center text-[15px] text-body">
          Nothing matches that yet. Try another word, or{" "}
          <Link href="/custom-furniture" className="font-semibold text-ink underline underline-offset-4">
            have it made to order
          </Link>
          .
        </p>
      )}
      <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
        {list.map((p, i) => (
          <ProductCard key={p.slug} product={p} priority={i < 4} />
        ))}
      </div>
    </div>
  );
}

/** Reads ?category= and ?q= from the address, so menu links and the search field open filtered. */
export function ShopGridFromUrl() {
  const params = useSearchParams();
  const router = useRouter();
  const category = params.get("category") ?? "all";
  const query = params.get("q") ?? "";
  const go = (c: string, q: string) => {
    const u = new URLSearchParams();
    if (q) u.set("q", q);
    if (c !== "all") u.set("category", c);
    router.replace(u.size ? `/shop?${u}` : "/shop", { scroll: false });
  };
  return <ShopGrid category={category} query={query} onCategory={(slug) => go(slug, query)} onClearQuery={() => go(category, "")} />;
}
