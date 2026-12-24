"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ChevronDown, SlidersHorizontal, X } from "lucide-react";
import QuickView from "@/components/QuickView";
import ShopCard from "./ShopCard";
import { categorySlug, formatPrice, productCategories, products, type Product } from "@/lib/products";
import { searchProducts } from "@/lib/search";
import { BEST_SELLERS, COLORS, colorsOf, isBestSeller, priceOf, type ColorId } from "@/lib/shopFilters";

type Sort = "featured" | "best" | "price-asc" | "price-desc" | "name";
const SORTS: { id: Sort; label: string }[] = [
  { id: "featured", label: "Featured" },
  { id: "best", label: "Best selling" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
  { id: "name", label: "Name: A to Z" },
];

export type Filters = { cats: string[]; colors: ColorId[]; min: number | null; max: number | null; best: boolean; sort: Sort; q: string };
export const NO_FILTERS: Filters = { cats: [], colors: [], min: null, max: null, best: false, sort: "featured", q: "" };

// Price slider bounds, rounded out to the nearest Rs 5,000.
const prices = products.map(priceOf).filter(Boolean);
const LO = Math.floor(Math.min(...prices) / 5000) * 5000;
const HI = Math.ceil(Math.max(...prices) / 5000) * 5000;
const STEP = 500;
const PRESETS: [string, number | null, number | null][] = [
  ["Under Rs 20k", null, 20000],
  ["Rs 20k – 35k", 20000, 35000],
  ["Rs 35k – 50k", 35000, 50000],
  ["Over Rs 50k", 50000, null],
];

type Facet = "cats" | "colors" | "price" | "best";
/** Does a product pass the filters? `skip` leaves one filter out, for the counts beside its options. */
function passes(p: Product, f: Filters, skip?: Facet) {
  if (skip !== "cats" && f.cats.length && !f.cats.includes(categorySlug(p.category))) return false;
  if (skip !== "colors" && f.colors.length && !colorsOf(p).some((c) => f.colors.includes(c))) return false;
  if (skip !== "price" && ((f.min != null && priceOf(p) < f.min) || (f.max != null && priceOf(p) > f.max))) return false;
  if (skip !== "best" && f.best && !isBestSeller(p)) return false;
  return true;
}

const toggle = <T,>(list: T[], v: T) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
const priceLabel = (f: Filters) =>
  f.min != null && f.max != null ? `${formatPrice(f.min)} – ${formatPrice(f.max)}` : f.min != null ? `Over ${formatPrice(f.min)}` : `Under ${formatPrice(f.max)}`;

const pill = (on: boolean) =>
  `flex h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-[14px] font-semibold transition-colors ${
    on ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:border-ink/50"
  }`;
const panelTitle = "mb-3 font-heading text-[15px] font-bold uppercase tracking-[-0.03em] text-ink";

/* ---------- dropdown ---------- */

/**
 * A filter button with a panel under it. On phones the panel is a sheet from the bottom of the
 * screen with a "Show N pieces" button. Closes on Escape or a click outside.
 */
function Dropdown({
  label,
  count,
  active,
  children,
  align = "left",
  results,
}: {
  label: React.ReactNode;
  count?: number;
  active?: boolean;
  children: React.ReactNode;
  align?: "left" | "right";
  results: number;
}) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const off = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !box.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", off);
    document.addEventListener("keydown", off);
    return () => {
      document.removeEventListener("mousedown", off);
      document.removeEventListener("keydown", off);
    };
  }, [open]);
  return (
    <div ref={box} className="relative shrink-0">
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className={pill(!!active || open)}>
        {label}
        {!!count && <span className="grid h-5 min-w-5 place-items-center rounded-full bg-white px-1 text-[11px] font-bold text-ink">{count}</span>}
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-[70] bg-ink/30 sm:hidden" onClick={() => setOpen(false)} aria-hidden />
          <div
            data-lenis-prevent
            className={`z-[71] border border-line bg-white shadow-[0_30px_70px_-30px_rgba(12,11,10,.45)] max-sm:fixed max-sm:inset-x-0 max-sm:bottom-0 max-sm:max-h-[80svh] max-sm:overflow-y-auto max-sm:rounded-t-3xl max-sm:p-6 sm:absolute sm:top-[calc(100%+8px)] sm:w-[320px] sm:rounded-2xl sm:p-5 ${
              align === "right" ? "sm:right-0" : "sm:left-0"
            }`}
          >
            {children}
            <button type="button" onClick={() => setOpen(false)} className="mt-5 h-12 w-full rounded-full bg-ink text-[14px] font-semibold text-white transition-colors hover:bg-accent sm:hidden">
              Show {results} {results === 1 ? "piece" : "pieces"}
            </button>
          </div>
        </>
      )}
    </div>
  );
}

function Check({ checked, onChange, children, n }: { checked: boolean; onChange: () => void; children: React.ReactNode; n: number }) {
  return (
    <label className={`flex cursor-pointer items-center gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-sand ${n === 0 && !checked ? "opacity-45" : ""}`}>
      <input type="checkbox" checked={checked} onChange={onChange} className="peer sr-only" />
      <span className="grid h-[18px] w-[18px] shrink-0 place-items-center rounded-[5px] border border-ink/30 transition-colors peer-checked:border-ink peer-checked:bg-ink peer-focus-visible:ring-2 peer-focus-visible:ring-accent">
        <svg viewBox="0 0 12 12" className={`h-2.5 w-2.5 text-white ${checked ? "opacity-100" : "opacity-0"}`} aria-hidden>
          <path d="M2.5 6.2 5 8.6l4.5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="flex flex-1 items-center gap-2.5 text-[14px] text-ink">{children}</span>
      <span className="text-[12.5px] tabular-nums text-muted">{n}</span>
    </label>
  );
}

/* ---------- price ---------- */

const thumb =
  "[&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:cursor-grab [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-ink [&::-moz-range-thumb]:bg-white [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:cursor-grab [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-ink [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-[0_2px_6px_rgba(0,0,0,.2)]";

function PricePanel({ f, set }: { f: Filters; set: (p: Partial<Filters>) => void }) {
  const lo = f.min ?? LO;
  const hi = f.max ?? HI;
  const pct = (v: number) => ((v - LO) / (HI - LO)) * 100;
  const setRange = (a: number, b: number) => set({ min: a <= LO ? null : a, max: b >= HI ? null : b });
  return (
    <div>
      <p className={panelTitle}>Price</p>
      <div className="flex items-center justify-between text-[14px] font-semibold text-ink">
        <span>{formatPrice(lo)}</span>
        <span>
          {formatPrice(hi)}
          {hi >= HI && "+"}
        </span>
      </div>
      {/* Two range inputs share one track */}
      <div className="relative mt-4 h-6">
        <div className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-line" />
        <div className="absolute top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-ink" style={{ left: `${pct(lo)}%`, right: `${100 - pct(hi)}%` }} />
        <input
          type="range"
          aria-label="Minimum price"
          min={LO}
          max={HI}
          step={STEP}
          value={lo}
          onChange={(e) => setRange(Math.min(+e.target.value, hi - STEP), hi)}
          className={`pointer-events-none absolute inset-0 w-full appearance-none bg-transparent ${thumb}`}
        />
        <input
          type="range"
          aria-label="Maximum price"
          min={LO}
          max={HI}
          step={STEP}
          value={hi}
          onChange={(e) => setRange(lo, Math.max(+e.target.value, lo + STEP))}
          className={`pointer-events-none absolute inset-0 w-full appearance-none bg-transparent ${thumb}`}
        />
      </div>
      <div className="mt-5 grid grid-cols-2 gap-2">
        {PRESETS.map(([label, a, b]) => {
          const on = f.min === a && f.max === b;
          return (
            <button
              key={label}
              type="button"
              onClick={() => (on ? set({ min: null, max: null }) : set({ min: a, max: b }))}
              className={`rounded-full border px-3 py-2 text-[12.5px] font-semibold transition-colors ${on ? "border-ink bg-ink text-white" : "border-line text-ink hover:border-ink"}`}
            >
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- grid ---------- */

/** The shop: a row of filters above the product grid. Filters come in `filters`; changes go to `onChange`. */
export function ShopGrid({ filters: f = NO_FILTERS, onChange }: { filters?: Filters; onChange?: (f: Filters) => void }) {
  const [quick, setQuick] = useState<Product | null>(null);
  const closeQuick = useCallback(() => setQuick(null), []);
  const set = (patch: Partial<Filters>) => onChange?.({ ...f, ...patch });

  const base = useMemo(() => (f.q.trim() ? searchProducts(f.q) : products), [f.q]);
  const list = useMemo(() => {
    const l = base.filter((p) => passes(p, f));
    const rank = (p: Product) => (isBestSeller(p) ? BEST_SELLERS.indexOf(p.slug) : BEST_SELLERS.length);
    if (f.sort === "best") l.sort((a, b) => rank(a) - rank(b));
    if (f.sort === "price-asc") l.sort((a, b) => priceOf(a) - priceOf(b));
    if (f.sort === "price-desc") l.sort((a, b) => priceOf(b) - priceOf(a));
    if (f.sort === "name") l.sort((a, b) => a.name.localeCompare(b.name));
    return l;
  }, [base, f]);

  const n = list.length;
  const countFor = (skip: Facet, test: (p: Product) => boolean) => base.filter((p) => passes(p, f, skip) && test(p)).length;
  const priced = f.min != null || f.max != null;
  const any = !!(f.cats.length || f.colors.length || priced || f.best || f.q.trim());

  const chips: { key: string; label: React.ReactNode; clear: () => void }[] = [
    ...(f.q.trim() ? [{ key: "q", label: <>&ldquo;{f.q.trim()}&rdquo;</>, clear: () => set({ q: "" }) }] : []),
    ...f.cats.map((c) => ({ key: `c-${c}`, label: productCategories.find((x) => categorySlug(x) === c) ?? c, clear: () => set({ cats: f.cats.filter((x) => x !== c) }) })),
    ...(priced ? [{ key: "price", label: priceLabel(f), clear: () => set({ min: null, max: null }) }] : []),
    ...f.colors.map((c) => ({ key: `k-${c}`, label: COLORS.find((x) => x.id === c)!.label, clear: () => set({ colors: f.colors.filter((x) => x !== c) }) })),
    ...(f.best ? [{ key: "best", label: "Best sellers", clear: () => set({ best: false }) }] : []),
  ];

  return (
    <div id="products-grid" className="scroll-mt-24">
      {/* Filter row */}
      <div className="flex items-center gap-2.5 border-b border-line pb-5 max-sm:-mx-6 max-sm:overflow-x-auto max-sm:px-6 sm:flex-wrap" data-lenis-prevent>
        <span className="mr-1 hidden shrink-0 items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.12em] text-muted md:flex">
          <SlidersHorizontal className="h-4 w-4" aria-hidden /> Filter
        </span>
        <Dropdown label="Category" count={f.cats.length} active={!!f.cats.length} results={n}>
          <p className={panelTitle}>Category</p>
          <div className="-mx-2 max-h-[340px] overflow-y-auto" data-lenis-prevent>
            {productCategories.map((c) => {
              const slug = categorySlug(c);
              return (
                <Check key={c} checked={f.cats.includes(slug)} onChange={() => set({ cats: toggle(f.cats, slug) })} n={countFor("cats", (p) => p.category === c)}>
                  {c}
                </Check>
              );
            })}
          </div>
        </Dropdown>
        <Dropdown label="Price" count={priced ? 1 : 0} active={priced} results={n}>
          <PricePanel f={f} set={set} />
        </Dropdown>
        <Dropdown label="Colour" count={f.colors.length} active={!!f.colors.length} results={n}>
          <p className={panelTitle}>Colour</p>
          <div className="-mx-2">
            {COLORS.map((c) => (
              <Check key={c.id} checked={f.colors.includes(c.id)} onChange={() => set({ colors: toggle(f.colors, c.id) })} n={countFor("colors", (p) => colorsOf(p).includes(c.id))}>
                <span className="h-5 w-5 shrink-0 rounded-full shadow-[inset_0_0_0_1px_rgba(12,11,10,.15)]" style={{ background: c.swatch }} aria-hidden />
                {c.label}
              </Check>
            ))}
          </div>
        </Dropdown>
        <button type="button" aria-pressed={f.best} onClick={() => set({ best: !f.best })} className={pill(f.best)}>
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
            <path d="m12 2.8 2.8 5.8 6.4.9-4.6 4.5 1.1 6.4L12 17.4l-5.7 3 1.1-6.4-4.6-4.5 6.4-.9Z" />
          </svg>
          Best sellers
          <span className={`text-[12px] tabular-nums ${f.best ? "text-white/60" : "text-muted"}`}>{countFor("best", isBestSeller)}</span>
        </button>

        <div className="ml-auto flex shrink-0 items-center gap-4 sm:pl-2">
          <p className="hidden text-[13.5px] text-body lg:block">
            <strong className="font-semibold text-ink">{n}</strong> {n === 1 ? "piece" : "pieces"}
          </p>
          <Dropdown label={<>Sort: {SORTS.find((x) => x.id === f.sort)!.label}</>} align="right" results={n}>
            <p className={panelTitle}>Sort by</p>
            <div className="-mx-2" role="radiogroup" aria-label="Sort by">
              {SORTS.map((x) => (
                <button
                  key={x.id}
                  type="button"
                  role="radio"
                  aria-checked={f.sort === x.id}
                  onClick={() => set({ sort: x.id })}
                  className={`flex w-full items-center justify-between rounded-xl px-2 py-2.5 text-left text-[14px] transition-colors hover:bg-sand ${
                    f.sort === x.id ? "font-semibold text-ink" : "text-body"
                  }`}
                >
                  {x.label}
                  {f.sort === x.id && <span className="h-2 w-2 rounded-full bg-accent" />}
                </button>
              ))}
            </div>
          </Dropdown>
        </div>
      </div>

      {/* Count (small screens) and active filters */}
      <div className="mt-4 flex min-h-[32px] flex-wrap items-center gap-2" aria-live="polite">
        <p className="mr-1 text-[13.5px] text-body lg:hidden">
          <strong className="font-semibold text-ink">{n}</strong> {n === 1 ? "piece" : "pieces"}
        </p>
        {chips.map((c) => (
          <button
            key={c.key}
            type="button"
            onClick={c.clear}
            aria-label={`Remove filter: ${typeof c.label === "string" ? c.label : f.q}`}
            className="group inline-flex items-center gap-1.5 rounded-full bg-sand px-3 py-1.5 text-[13px] font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
          >
            {c.label}
            <X className="h-3.5 w-3.5 opacity-60 group-hover:opacity-100" aria-hidden />
          </button>
        ))}
        {any && (
          <button type="button" onClick={() => onChange?.({ ...NO_FILTERS, sort: f.sort })} className="px-1 text-[13px] font-semibold text-muted underline underline-offset-4 hover:text-ink">
            Clear all
          </button>
        )}
      </div>

      {/* Products */}
      {n ? (
        <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-4 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((p, i) => (
            <ShopCard key={p.slug} p={p} i={i % 8} onQuick={setQuick} priority={i < 4} dots />
          ))}
        </div>
      ) : (
        <div className="mx-auto mt-16 max-w-[440px] text-center">
          <p className="font-heading text-[24px] font-bold uppercase tracking-[-0.04em] text-ink">No pieces match</p>
          <p className="mt-3 text-[15px] leading-[1.6] text-body">
            Try removing a filter, or{" "}
            <Link href="/custom-furniture" className="font-semibold text-ink underline underline-offset-4">
              have it made to order
            </Link>{" "}
            in the size and finish you want.
          </p>
          <button type="button" onClick={() => onChange?.(NO_FILTERS)} className="mt-6 rounded-full bg-ink px-6 py-3 text-[14px] font-semibold text-white hover:bg-accent">
            Clear all filters
          </button>
        </div>
      )}
      <QuickView product={quick} onClose={closeQuick} />
    </div>
  );
}

const num = (v: string | null) => (v && /^\d+$/.test(v) ? +v : null);
const listParam = (v: string | null) => (v ? v.split(",").filter(Boolean) : []);

/** The shop grid with its filters in the address: ?category=beds,sofa-sets&color=black&min=…&max=…&best=1&sort=…&q=… */
export function ShopGridFromUrl() {
  const params = useSearchParams();
  const router = useRouter();
  const sort = params.get("sort") as Sort | null;
  const f: Filters = {
    cats: listParam(params.get("category")),
    colors: listParam(params.get("color")).filter((c): c is ColorId => COLORS.some((x) => x.id === c)),
    min: num(params.get("min")),
    max: num(params.get("max")),
    best: params.get("best") === "1",
    sort: sort && SORTS.some((x) => x.id === sort) ? sort : "featured",
    q: params.get("q") ?? "",
  };
  const go = (n: Filters) => {
    const u = new URLSearchParams();
    if (n.q.trim()) u.set("q", n.q.trim());
    if (n.cats.length) u.set("category", n.cats.join(","));
    if (n.colors.length) u.set("color", n.colors.join(","));
    if (n.min != null) u.set("min", String(n.min));
    if (n.max != null) u.set("max", String(n.max));
    if (n.best) u.set("best", "1");
    if (n.sort !== "featured") u.set("sort", n.sort);
    const qs = u.toString().replace(/%2C/g, ",");
    router.replace(qs ? `/shop?${qs}` : "/shop", { scroll: false });
  };
  return <ShopGrid filters={f} onChange={go} />;
}
