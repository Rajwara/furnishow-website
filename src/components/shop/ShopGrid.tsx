"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ChevronDown, SlidersHorizontal, X } from "lucide-react";
import QuickView from "@/components/QuickView";
import ShopCard from "./ShopCard";
import { categorySlug, formatPrice, productCategories, products, type Product } from "@/lib/products";
import { searchProducts } from "@/lib/search";
import {
  BEST_SELLERS,
  COLORS,
  MATERIALS,
  ONLY,
  colorsOf,
  isBestSeller,
  materialsOf,
  priceOf,
  type ColorId,
  type MaterialId,
  type OnlyId,
} from "@/lib/shopFilters";

type Sort = "featured" | "best" | "price-asc" | "price-desc" | "name";
const SORTS: { id: Sort; label: string }[] = [
  { id: "featured", label: "Featured" },
  { id: "best", label: "Most popular" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
  { id: "name", label: "Name: A to Z" },
];

export type Filters = {
  cats: string[];
  mats: MaterialId[];
  colors: ColorId[];
  only: OnlyId[];
  min: number | null;
  max: number | null;
  sort: Sort;
  q: string;
};
export const NO_FILTERS: Filters = { cats: [], mats: [], colors: [], only: [], min: null, max: null, sort: "featured", q: "" };

// Price slider bounds, rounded out to the nearest Rs 5,000.
const prices = products.map(priceOf).filter(Boolean);
const LO = Math.floor(Math.min(...prices) / 5000) * 5000;
const HI = Math.ceil(Math.max(...prices) / 5000) * 5000;
const STEP = 500;
const PRESETS: [string, number | null, number | null][] = [
  ["Under 20k", null, 20000],
  ["20k – 35k", 20000, 35000],
  ["35k – 50k", 35000, 50000],
  ["50k+", 50000, null],
];

type Facet = "cats" | "mats" | "colors" | "only" | "price";
/** Does a product pass the filters? `skip` leaves one filter out, for the counts beside its options. */
function passes(p: Product, f: Filters, skip?: Facet) {
  if (skip !== "cats" && f.cats.length && !f.cats.includes(categorySlug(p.category))) return false;
  if (skip !== "mats" && f.mats.length && !materialsOf(p).some((m) => f.mats.includes(m))) return false;
  if (skip !== "colors" && f.colors.length && !colorsOf(p).some((c) => f.colors.includes(c))) return false;
  if (skip !== "only" && f.only.length && !ONLY.filter((o) => f.only.includes(o.id)).every((o) => o.test(p))) return false;
  if (skip !== "price" && ((f.min != null && priceOf(p) < f.min) || (f.max != null && priceOf(p) > f.max))) return false;
  return true;
}

const toggle = <T,>(list: T[], v: T) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
const priceLabel = (f: Filters) =>
  f.min != null && f.max != null ? `${formatPrice(f.min)} – ${formatPrice(f.max)}` : f.min != null ? `Over ${formatPrice(f.min)}` : `Under ${formatPrice(f.max)}`;
const count = (f: Filters) => f.cats.length + f.mats.length + f.colors.length + f.only.length + (f.min != null || f.max != null ? 1 : 0);

/* ---------- small parts ---------- */

/** A pill that turns black when chosen. Options with no matching pieces fade out. */
function Chip({ on, onClick, n, children }: { on: boolean; onClick: () => void; n?: number; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      title={n != null ? `${n} ${n === 1 ? "piece" : "pieces"}` : undefined}
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-[7px] text-[12.5px] font-semibold leading-none transition-colors ${
        on ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:border-ink"
      } ${n === 0 && !on ? "opacity-40" : ""}`}
    >
      {children}
    </button>
  );
}

/** A sidebar section with a title that folds it open and shut. */
function Section({ title, active, children, open: start = true }: { title: string; active?: number; children: React.ReactNode; open?: boolean }) {
  const [open, setOpen] = useState(start);
  return (
    <div className="border-t border-line py-5">
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex w-full items-center justify-between gap-3 text-left">
        <span className="font-heading text-[14px] font-bold uppercase tracking-[-0.02em] text-ink">
          {title}
          {!!active && <span className="ml-2 inline-grid h-[18px] min-w-[18px] place-items-center rounded-full bg-ink px-1 align-[1px] text-[10.5px] text-white">{active}</span>}
        </span>
        <ChevronDown className={`h-4 w-4 text-muted transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>
      <div className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden">
          <div className="pt-4">{children}</div>
        </div>
      </div>
    </div>
  );
}

const thumb =
  "[&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:h-[18px] [&::-moz-range-thumb]:w-[18px] [&::-moz-range-thumb]:cursor-grab [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-ink [&::-moz-range-thumb]:bg-white [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-[18px] [&::-webkit-slider-thumb]:w-[18px] [&::-webkit-slider-thumb]:cursor-grab [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-ink [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-[0_2px_6px_rgba(0,0,0,.2)]";

function Price({ f, set }: { f: Filters; set: (p: Partial<Filters>) => void }) {
  const lo = f.min ?? LO;
  const hi = f.max ?? HI;
  const pct = (v: number) => ((v - LO) / (HI - LO)) * 100;
  const setRange = (a: number, b: number) => set({ min: a <= LO ? null : a, max: b >= HI ? null : b });
  return (
    <>
      <div className="flex items-center justify-between text-[13px] font-semibold text-ink">
        <span>{formatPrice(lo)}</span>
        <span>
          {formatPrice(hi)}
          {hi >= HI && "+"}
        </span>
      </div>
      <div className="relative mt-3 h-6">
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
      <p className="mb-2 mt-4 text-[12px] font-medium text-muted">Quick picks</p>
      <div className="flex flex-wrap gap-1.5">
        {PRESETS.map(([label, a, b]) => {
          const on = f.min === a && f.max === b;
          return (
            <Chip key={label} on={on} onClick={() => (on ? set({ min: null, max: null }) : set({ min: a, max: b }))}>
              {label}
            </Chip>
          );
        })}
      </div>
    </>
  );
}

/** The sort menu, top right of the grid. */
function SortMenu({ value, onChange }: { value: Sort; onChange: (s: Sort) => void }) {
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
    <div ref={box} className="relative flex items-center gap-2.5">
      <span className="hidden text-[13px] text-muted sm:inline">Sort by</span>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => setOpen(!open)}
        className="flex h-10 items-center gap-2 rounded-full bg-sand px-4 text-[13px] font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
      >
        {SORTS.find((x) => x.id === value)!.label}
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>
      {open && (
        <ul role="listbox" aria-label="Sort by" className="absolute right-0 top-[calc(100%+8px)] z-30 w-[220px] rounded-2xl border border-line bg-white p-2 shadow-[0_30px_70px_-30px_rgba(12,11,10,.45)]">
          {SORTS.map((x) => (
            <li key={x.id}>
              <button
                type="button"
                role="option"
                aria-selected={value === x.id}
                onClick={() => {
                  onChange(x.id);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-[13.5px] transition-colors hover:bg-sand ${
                  value === x.id ? "font-semibold text-ink" : "text-body"
                }`}
              >
                {x.label}
                {value === x.id && <span className="h-2 w-2 rounded-full bg-accent" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ---------- the shop ---------- */

/** The shop: a filter sidebar (a drawer on phones and tablets) beside the product grid. */
export function ShopGrid({ filters: f = NO_FILTERS, onChange }: { filters?: Filters; onChange?: (f: Filters) => void }) {
  const [quick, setQuick] = useState<Product | null>(null);
  const [drawer, setDrawer] = useState(false);
  const closeQuick = useCallback(() => setQuick(null), []);
  const set = (patch: Partial<Filters>) => onChange?.({ ...f, ...patch });
  const clear = () => onChange?.({ ...NO_FILTERS, sort: f.sort });

  // The drawer closes on Escape and stops the page scrolling behind it.
  useEffect(() => {
    if (!drawer) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setDrawer(false);
    document.addEventListener("keydown", esc);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", esc);
      document.documentElement.style.overflow = "";
    };
  }, [drawer]);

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
  const active = count(f);

  const chips: { key: string; label: React.ReactNode; clear: () => void }[] = [
    ...(f.q.trim() ? [{ key: "q", label: <>&ldquo;{f.q.trim()}&rdquo;</>, clear: () => set({ q: "" }) }] : []),
    ...f.cats.map((c) => ({ key: `c-${c}`, label: productCategories.find((x) => categorySlug(x) === c) ?? c, clear: () => set({ cats: f.cats.filter((x) => x !== c) }) })),
    ...(priced ? [{ key: "price", label: priceLabel(f), clear: () => set({ min: null, max: null }) }] : []),
    ...f.mats.map((m) => ({ key: `m-${m}`, label: MATERIALS.find((x) => x.id === m)!.label, clear: () => set({ mats: f.mats.filter((x) => x !== m) }) })),
    ...f.colors.map((c) => ({ key: `k-${c}`, label: COLORS.find((x) => x.id === c)!.label, clear: () => set({ colors: f.colors.filter((x) => x !== c) }) })),
    ...f.only.map((o) => ({ key: `o-${o}`, label: ONLY.find((x) => x.id === o)!.label, clear: () => set({ only: f.only.filter((x) => x !== o) }) })),
  ];

  const sidebar = (
    <>
      <div className="flex items-center justify-between pb-5">
        <p className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.12em] text-muted">
          <SlidersHorizontal className="h-4 w-4" aria-hidden /> Filter
        </p>
        {active > 0 && (
          <button type="button" onClick={clear} className="text-[12.5px] font-semibold text-muted underline underline-offset-4 hover:text-ink">
            Clear all
          </button>
        )}
      </div>
      <Section title="Category" active={f.cats.length}>
        <div className="flex flex-wrap gap-1.5">
          {productCategories.map((c) => {
            const slug = categorySlug(c);
            return (
              <Chip key={c} on={f.cats.includes(slug)} onClick={() => set({ cats: toggle(f.cats, slug) })} n={countFor("cats", (p) => p.category === c)}>
                {c}
              </Chip>
            );
          })}
        </div>
      </Section>
      <Section title="Price range" active={priced ? 1 : 0}>
        <Price f={f} set={set} />
      </Section>
      <Section title="Material" active={f.mats.length}>
        <div className="flex flex-wrap gap-1.5">
          {MATERIALS.map((m) => (
            <Chip key={m.id} on={f.mats.includes(m.id)} onClick={() => set({ mats: toggle(f.mats, m.id) })} n={countFor("mats", (p) => materialsOf(p).includes(m.id))}>
              {m.label}
            </Chip>
          ))}
        </div>
      </Section>
      <Section title="Finish" active={f.colors.length}>
        <div className="flex flex-wrap gap-1.5">
          {COLORS.map((c) => (
            <Chip key={c.id} on={f.colors.includes(c.id)} onClick={() => set({ colors: toggle(f.colors, c.id) })} n={countFor("colors", (p) => colorsOf(p).includes(c.id))}>
              <span className="h-3.5 w-3.5 shrink-0 rounded-[3px] shadow-[inset_0_0_0_1px_rgba(12,11,10,.15)]" style={{ background: c.swatch }} aria-hidden />
              {c.label}
            </Chip>
          ))}
        </div>
      </Section>
      <Section title="Show only" active={f.only.length}>
        <div className="flex flex-wrap gap-1.5">
          {ONLY.map((o) => (
            <Chip key={o.id} on={f.only.includes(o.id)} onClick={() => set({ only: toggle(f.only, o.id) })} n={countFor("only", o.test)}>
              {o.label}
            </Chip>
          ))}
        </div>
      </Section>
    </>
  );

  return (
    <div id="products-grid" className="scroll-mt-24">
      {/* Top bar */}
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-line pb-5">
        <h2 className="font-heading text-[clamp(22px,2.4vw,30px)] font-bold uppercase leading-none tracking-[-0.05em] text-ink">All products</h2>
        <div className="flex items-center gap-3 sm:gap-5">
          <p className="hidden text-[13px] text-body sm:block" aria-live="polite">
            Showing <strong className="font-semibold text-ink">{n}</strong> {n === 1 ? "result" : "results"}
          </p>
          <button
            type="button"
            onClick={() => setDrawer(true)}
            className="flex h-10 items-center gap-2 rounded-full border border-ink px-4 text-[13px] font-semibold text-ink lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden />
            Filters
            {active > 0 && <span className="grid h-5 min-w-5 place-items-center rounded-full bg-ink px-1 text-[11px] text-white">{active}</span>}
          </button>
          <SortMenu value={f.sort} onChange={(sort) => set({ sort })} />
        </div>
      </div>

      <div className="mt-8 lg:grid lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[270px_minmax(0,1fr)] xl:gap-12">
        {/* Sidebar (desktop) */}
        <aside className="hidden lg:block" aria-label="Filters">
          <div className="sticky top-28 max-h-[calc(100svh-8rem)] overflow-y-auto pb-8 pr-2" data-lenis-prevent>
            {sidebar}
          </div>
        </aside>

        {/* Drawer (phones and tablets) */}
        <div className={`fixed inset-0 z-[80] lg:hidden ${drawer ? "" : "pointer-events-none"}`} aria-hidden={!drawer}>
          <div className={`absolute inset-0 bg-ink/40 transition-opacity duration-300 ${drawer ? "opacity-100" : "opacity-0"}`} onClick={() => setDrawer(false)} />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Filters"
            inert={!drawer}
            className={`absolute inset-y-0 left-0 flex w-[min(380px,88vw)] flex-col bg-ivory shadow-2xl transition-transform duration-300 ease-out ${drawer ? "translate-x-0" : "-translate-x-full"}`}
          >
            <div className="flex items-center justify-between border-b border-line px-6 py-4">
              <p className="font-heading text-[18px] font-bold uppercase tracking-[-0.04em] text-ink">Filters</p>
              <button type="button" onClick={() => setDrawer(false)} aria-label="Close filters" className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white">
                <X className="h-4 w-4" aria-hidden />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-6 pt-5" data-lenis-prevent>
              {sidebar}
            </div>
            <div className="border-t border-line p-4">
              <button type="button" onClick={() => setDrawer(false)} className="h-12 w-full rounded-full bg-ink text-[14px] font-semibold text-white transition-colors hover:bg-accent">
                Show {n} {n === 1 ? "piece" : "pieces"}
              </button>
            </div>
          </div>
        </div>

        <div>
          {/* Active filters */}
          <div className={`flex flex-wrap items-center gap-2 ${chips.length ? "mb-6" : "mb-4 sm:hidden"}`}>
            <p className="mr-1 text-[13px] text-body sm:hidden">
              Showing <strong className="font-semibold text-ink">{n}</strong> {n === 1 ? "result" : "results"}
            </p>
            {chips.map((c) => (
              <button
                key={c.key}
                type="button"
                onClick={c.clear}
                className="group inline-flex items-center gap-1.5 rounded-full bg-sand px-3 py-1.5 text-[12.5px] font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
              >
                {c.label}
                <X className="h-3.5 w-3.5 opacity-60 group-hover:opacity-100" aria-hidden />
                <span className="sr-only">(remove filter)</span>
              </button>
            ))}
            {chips.length > 0 && (
              <button type="button" onClick={() => onChange?.({ ...NO_FILTERS, sort: f.sort })} className="px-1 text-[12.5px] font-semibold text-muted underline underline-offset-4 hover:text-ink">
                Clear all
              </button>
            )}
          </div>

          {n ? (
            <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-4">
              {list.map((p, i) => (
                <ShopCard key={p.slug} p={p} i={i % 6} onQuick={setQuick} priority={i < 3} dots sizes="(min-width:1470px) 360px, (min-width:1024px) 25vw, (min-width:640px) 33vw, 50vw" />
              ))}
            </div>
          ) : (
            <div className="mx-auto max-w-[440px] py-16 text-center">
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
        </div>
      </div>
      <QuickView product={quick} onClose={closeQuick} />
    </div>
  );
}

const num = (v: string | null) => (v && /^\d+$/.test(v) ? +v : null);
const listParam = <T extends string>(v: string | null, ok: readonly { id: string }[] | null) =>
  (v ? v.split(",").filter((x) => x && (!ok || ok.some((o) => o.id === x))) : []) as T[];

/**
 * The shop with its filters in the address:
 * ?category=beds,sofa-sets&material=wood&color=black&only=sale,3d&min=…&max=…&sort=…&q=…
 * (?best=1 from older links still means "Best sellers".)
 */
export function ShopGridFromUrl() {
  const params = useSearchParams();
  const router = useRouter();
  const sort = params.get("sort") as Sort | null;
  const only = listParam<OnlyId>(params.get("only"), ONLY);
  if (params.get("best") === "1" && !only.includes("best")) only.push("best");
  const f: Filters = {
    cats: listParam(params.get("category"), null),
    mats: listParam<MaterialId>(params.get("material"), MATERIALS),
    colors: listParam<ColorId>(params.get("color"), COLORS),
    only,
    min: num(params.get("min")),
    max: num(params.get("max")),
    sort: sort && SORTS.some((x) => x.id === sort) ? sort : "featured",
    q: params.get("q") ?? "",
  };
  const go = (n: Filters) => {
    const u = new URLSearchParams();
    if (n.q.trim()) u.set("q", n.q.trim());
    if (n.cats.length) u.set("category", n.cats.join(","));
    if (n.mats.length) u.set("material", n.mats.join(","));
    if (n.colors.length) u.set("color", n.colors.join(","));
    if (n.only.length) u.set("only", n.only.join(","));
    if (n.min != null) u.set("min", String(n.min));
    if (n.max != null) u.set("max", String(n.max));
    if (n.sort !== "featured") u.set("sort", n.sort);
    const qs = u.toString().replace(/%2C/g, ",");
    router.replace(qs ? `/shop?${qs}` : "/shop", { scroll: false });
  };
  return <ShopGrid filters={f} onChange={go} />;
}
