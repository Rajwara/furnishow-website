"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { categorySlug, formatPrice } from "@/lib/products";
import { searchProducts } from "@/lib/search";

const POPULAR = ["Sofa Sets", "Beds", "Dining Tables", "Arm Chairs", "Credenza"];
const MAX = 5;

/**
 * The menu's search field. Typing shows the best-matching products (photo, category, price);
 * the arrow keys move through them, Enter opens one, or opens /shop?q=… with every result.
 * An empty, focused field suggests popular categories.
 */
export default function SearchField({
  className = "",
  autoFocus,
  onDone,
  onOpenChange,
}: {
  className?: string;
  autoFocus?: boolean;
  /** Called after the visitor picks a result or searches (e.g. to close the phone search bar). */
  onDone?: () => void;
  /** Lets the menu stay visible while the results are open. */
  onOpenChange?: (open: boolean) => void;
}) {
  const router = useRouter();
  const id = useId();
  const box = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);

  const all = q.trim() ? searchProducts(q) : [];
  const results = all.slice(0, MAX);
  // Options the arrow keys move through: the results, then "See all".
  const count = q.trim() ? results.length + 1 : 0;

  useEffect(() => onOpenChange?.(open), [open, onOpenChange]);
  useEffect(() => {
    if (autoFocus) input.current?.focus();
  }, [autoFocus]);
  // "/" focuses the field from anywhere on the page (not while typing elsewhere).
  useEffect(() => {
    if (autoFocus !== undefined) return;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key === "/" && !/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) && !t.isContentEditable && input.current?.offsetParent) {
        e.preventDefault();
        input.current.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [autoFocus]);

  const finish = (href: string) => {
    setOpen(false);
    setActive(-1);
    input.current?.blur();
    router.push(href);
    onDone?.();
  };
  const searchAll = () => q.trim() && finish(`/shop?q=${encodeURIComponent(q.trim())}`);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" && count) {
      e.preventDefault();
      setOpen(true);
      setActive((a) => (a + 1) % count);
    } else if (e.key === "ArrowUp" && count) {
      e.preventDefault();
      setActive((a) => (a <= 0 ? count - 1 : a - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (active >= 0 && active < results.length) finish(`/shop/${results[active].slug}`);
      else searchAll();
    } else if (e.key === "Escape") {
      if (q) setQ("");
      else {
        setOpen(false);
        input.current?.blur();
        onDone?.();
      }
    }
  };

  const optId = (i: number) => `${id}-opt-${i}`;

  return (
    <div
      ref={box}
      className={`relative ${className}`}
      onBlur={(e) => {
        if (!box.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <div className="group flex h-10 items-center gap-2.5 rounded-full border border-ink/10 bg-white/80 pl-4 pr-1.5 transition-[border-color,background-color,box-shadow] focus-within:border-ink/40 focus-within:bg-white focus-within:shadow-[0_8px_24px_-16px_rgba(12,11,10,.5)] hover:border-ink/25">
        <Search className="h-4 w-4 shrink-0 text-ink/60" aria-hidden />
        <input
          ref={input}
          type="search"
          role="combobox"
          aria-label="Search furniture"
          aria-expanded={open}
          aria-controls={`${id}-list`}
          aria-autocomplete="list"
          aria-activedescendant={active >= 0 ? optId(active) : undefined}
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setOpen(true);
            setActive(-1);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKey}
          placeholder="Search furniture…"
          enterKeyHint="search"
          className="min-w-0 flex-1 bg-transparent text-[13.5px] text-ink placeholder:text-muted focus:outline-none [&::-webkit-search-cancel-button]:hidden"
        />
        {q ? (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => {
              setQ("");
              input.current?.focus();
            }}
            className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-ink/50 hover:bg-sand hover:text-ink"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        ) : (
          autoFocus === undefined && (
            <kbd className="mr-1.5 hidden h-5 min-w-5 place-items-center rounded border border-ink/10 px-1 font-sans text-[11px] text-muted xl:grid" aria-hidden>
              /
            </kbd>
          )
        )}
      </div>

      {open && (
        <div
          id={`${id}-list`}
          role="listbox"
          aria-label="Search results"
          className="absolute right-0 top-[calc(100%+8px)] z-[60] w-[min(380px,calc(100vw-48px))] overflow-hidden rounded-2xl border border-line bg-white p-2 shadow-[0_30px_70px_-30px_rgba(12,11,10,.45)] max-lg:left-0 max-lg:w-auto"
          data-lenis-prevent
        >
          {!q.trim() ? (
            <div className="p-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Popular</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {POPULAR.map((c) => (
                  <Link
                    key={c}
                    href={`/shop?category=${categorySlug(c)}`}
                    onClick={() => {
                      setOpen(false);
                      onDone?.();
                    }}
                    className="rounded-full border border-line bg-card px-3 py-1.5 text-[12.5px] font-semibold text-ink transition-colors hover:border-ink"
                  >
                    {c}
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <>
              {results.length ? (
                <ul>
                  {results.map((p, i) => (
                    <li key={p.slug} id={optId(i)} role="option" aria-selected={active === i}>
                      <Link
                        href={`/shop/${p.slug}`}
                        tabIndex={-1}
                        onMouseEnter={() => setActive(i)}
                        onClick={(e) => {
                          e.preventDefault();
                          finish(`/shop/${p.slug}`);
                        }}
                        className={`flex items-center gap-3 rounded-xl p-2 transition-colors ${active === i ? "bg-sand" : ""}`}
                      >
                        <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-sand">
                          {p.images[0] && <Image src={p.images[0]} alt="" fill sizes="48px" className="object-contain p-1" />}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-heading text-[14px] font-bold tracking-[-0.02em] text-ink">{p.name}</span>
                          <span className="block text-[12px] text-muted">{p.category}</span>
                        </span>
                        <span className="shrink-0 text-[13px] font-semibold text-ink">{formatPrice(p.salePrice ?? p.price)}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="px-3 py-4 text-[13.5px] text-body">
                  No pieces match &ldquo;{q.trim()}&rdquo;.{" "}
                  <Link href="/custom-furniture" onClick={() => setOpen(false)} className="font-semibold text-ink underline underline-offset-4">
                    Have it made to order
                  </Link>
                </p>
              )}
              <button
                type="button"
                id={optId(results.length)}
                role="option"
                aria-selected={active === results.length}
                tabIndex={-1}
                onMouseEnter={() => setActive(results.length)}
                onClick={searchAll}
                className={`mt-1 flex w-full items-center justify-between rounded-xl border-t border-line px-3 py-3 text-left text-[13px] font-semibold text-ink transition-colors ${
                  active === results.length ? "bg-sand" : ""
                }`}
              >
                See all {all.length} result{all.length === 1 ? "" : "s"} in the shop
                <span aria-hidden>→</span>
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
