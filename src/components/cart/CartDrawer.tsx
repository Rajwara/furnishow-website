"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { Banknote, Minus, Plus, ShoppingBag, Truck, X } from "lucide-react";
import ArrowButton from "@/components/ArrowButton";
import { lenisStore } from "@/components/motion/MotionProvider";
import { addToCart, cartSummary, closeCart, removeFromCart, setQty, unitPrice, useCart } from "@/lib/cart";
import { formatPrice, products } from "@/lib/products";
import { BEST_SELLERS } from "@/lib/shopFilters";

const noop = () => () => {};
const suggestions = BEST_SELLERS.slice(0, 3).map((s) => products.find((p) => p.slug === s)!).filter(Boolean);

/**
 * The bag: a panel that slides in from the right whenever the cart is opened (the bag icon in the
 * menu, or adding a piece). "Checkout" goes to /checkout, which takes cash-on-delivery orders.
 */
export default function CartDrawer() {
  const { lines, open } = useCart();
  const { items, count, subtotal, savings } = cartSummary(lines);
  const panel = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  const mounted = useSyncExternalStore(noop, () => true, () => false);

  useEffect(() => {
    if (!open) return;
    opener.current = document.activeElement as HTMLElement | null;
    lenisStore.current?.stop();
    document.documentElement.style.overflow = "hidden";
    const t = setTimeout(() => panel.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
      // keep Tab inside the panel
      if (e.key === "Tab" && panel.current) {
        const f = [...panel.current.querySelectorAll<HTMLElement>("a[href],button:not([disabled]),input")];
        if (!f.length) return;
        const [first, last] = [f[0], f[f.length - 1]];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      lenisStore.current?.start();
      opener.current?.focus?.({ preventScroll: true });
    };
  }, [open]);

  if (!mounted) return null;
  return createPortal(
    <div className={`fixed inset-0 z-[120] ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
      <div className={`absolute inset-0 bg-ink/40 backdrop-blur-[2px] transition-opacity duration-500 ${open ? "opacity-100" : "opacity-0"}`} onClick={closeCart} />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label="Your bag"
        inert={!open}
        data-lenis-prevent
        className={`absolute inset-y-0 right-0 flex w-full max-w-[460px] flex-col bg-ivory shadow-[-30px_0_80px_-30px_rgba(12,11,10,.4)] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <p className="font-heading text-[22px] font-bold uppercase tracking-[-0.05em] text-ink">
            Your bag{count > 0 && <span className="ml-2 align-[3px] text-[14px] tracking-normal text-muted">({count})</span>}
          </p>
          <button type="button" data-autofocus onClick={closeCart} aria-label="Close bag" className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white">
            <X className="h-4 w-4" aria-hidden />
          </button>
        </div>

        {items.length ? (
          <>
            <p className="flex items-center gap-2.5 bg-sand px-6 py-3 text-[13px] font-medium text-ink">
              <Truck className="h-4 w-4 shrink-0 text-accent" aria-hidden /> Free white-glove delivery on every order
            </p>

            {/* Items */}
            <ul className="flex-1 divide-y divide-line overflow-y-auto px-6" data-lenis-prevent>
              {items.map(({ p, qty, total }) => (
                <li key={p.slug} className="flex gap-4 py-5">
                  <Link href={`/shop/${p.slug}`} onClick={closeCart} className="relative h-[96px] w-[96px] shrink-0 overflow-hidden rounded-xl bg-[#e4deda]">
                    <Image src={p.images[0]} alt={p.name} fill sizes="96px" className="object-contain p-1.5" />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <Link href={`/shop/${p.slug}`} onClick={closeCart} className="font-heading text-[15px] font-bold uppercase leading-[1.15] tracking-[-0.03em] text-ink hover:underline">
                          {p.name}
                        </Link>
                        <p className="mt-1 text-[12.5px] text-muted">
                          {p.category} · {formatPrice(unitPrice(p))}
                        </p>
                      </div>
                      <p className="shrink-0 font-heading text-[15px] font-bold tracking-[-0.02em] text-ink">{formatPrice(total)}</p>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="flex h-9 items-center rounded-full border border-line bg-white">
                        <button type="button" onClick={() => setQty(p.slug, qty - 1)} aria-label={`One fewer ${p.name}`} className="grid h-9 w-9 place-items-center rounded-full text-ink hover:bg-sand">
                          <Minus className="h-3.5 w-3.5" aria-hidden />
                        </button>
                        <span className="w-7 text-center text-[14px] font-semibold tabular-nums text-ink" aria-live="polite" aria-label={`Quantity ${qty}`}>
                          {qty}
                        </span>
                        <button type="button" onClick={() => setQty(p.slug, qty + 1)} aria-label={`One more ${p.name}`} className="grid h-9 w-9 place-items-center rounded-full text-ink hover:bg-sand">
                          <Plus className="h-3.5 w-3.5" aria-hidden />
                        </button>
                      </div>
                      <button type="button" onClick={() => removeFromCart(p.slug)} className="text-[12.5px] font-semibold text-muted underline underline-offset-4 hover:text-ink">
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            {/* Totals */}
            <div className="border-t border-line bg-white/60 px-6 pb-6 pt-5">
              <dl className="space-y-2 text-[14px]">
                <div className="flex justify-between text-body">
                  <dt>Subtotal</dt>
                  <dd className="font-semibold text-ink">{formatPrice(subtotal)}</dd>
                </div>
                {savings > 0 && (
                  <div className="flex justify-between text-body">
                    <dt>You save</dt>
                    <dd className="font-semibold text-[#ba0f26]">{formatPrice(savings)}</dd>
                  </div>
                )}
                <div className="flex justify-between text-body">
                  <dt>Delivery</dt>
                  <dd className="font-semibold text-ink">Free</dd>
                </div>
                <div className="flex items-baseline justify-between border-t border-line pt-3">
                  <dt className="font-heading text-[16px] font-bold uppercase tracking-[-0.03em] text-ink">Total</dt>
                  <dd className="font-heading text-[22px] font-bold tracking-[-0.03em] text-ink">{formatPrice(subtotal)}</dd>
                </div>
              </dl>
              <div className="mt-5" onClick={closeCart}>
                <ArrowButton href="/checkout" className="w-full [&>span:first-child]:flex-1">
                  Checkout
                </ArrowButton>
              </div>
              <p className="mt-3 flex items-center justify-center gap-2 text-center text-[12.5px] leading-[1.5] text-body">
                <Banknote className="h-4 w-4 text-accent" aria-hidden /> Cash on delivery available
              </p>
            </div>
          </>
        ) : (
          <div className="flex flex-1 flex-col overflow-y-auto px-6 py-10" data-lenis-prevent>
            <div className="text-center">
              <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-sand text-ink">
                <ShoppingBag className="h-6 w-6" strokeWidth={1.6} aria-hidden />
              </span>
              <p className="mt-5 font-heading text-[22px] font-bold uppercase tracking-[-0.05em] text-ink">Your bag is empty</p>
              <p className="mx-auto mt-2 max-w-[300px] text-[14px] leading-[1.6] text-body">Find something you&rsquo;ll keep for life, or start with one of our best sellers.</p>
              <ArrowButton href="/shop" className="mt-6">
                Shop the collection
              </ArrowButton>
            </div>
            <p className="mt-12 font-heading text-[13px] font-bold uppercase tracking-[0.04em] text-muted">Best sellers</p>
            <ul className="mt-3 divide-y divide-line border-y border-line">
              {suggestions.map((p) => (
                <li key={p.slug} className="flex items-center gap-4 py-3.5">
                  <Link href={`/shop/${p.slug}`} onClick={closeCart} className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-[#e4deda]">
                    <Image src={p.images[0]} alt="" fill sizes="64px" className="object-contain p-1" />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <Link href={`/shop/${p.slug}`} onClick={closeCart} className="block truncate font-heading text-[14px] font-bold uppercase tracking-[-0.03em] text-ink hover:underline">
                      {p.name}
                    </Link>
                    <p className="mt-0.5 text-[13px] text-body">{formatPrice(unitPrice(p))}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => addToCart(p.slug)}
                    aria-label={`Add ${p.name} to bag`}
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink text-white transition-colors hover:bg-accent"
                  >
                    <Plus className="h-4 w-4" aria-hidden />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
