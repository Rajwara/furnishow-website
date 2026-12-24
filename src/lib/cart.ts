"use client";

import { useSyncExternalStore } from "react";
import { products, type Product } from "./products";

/**
 * The shopping bag, kept in this browser (localStorage) so it survives page changes and visits.
 * Any component can read it with useCart() and change it with the functions below.
 */
export type CartLine = { slug: string; qty: number };
type State = { lines: CartLine[]; open: boolean };

const KEY = "furnishow:cart";
const MAX_QTY = 20;
const subs = new Set<() => void>();
let state: State | null = null;
const SERVER: State = { lines: [], open: false };

function load(): State {
  if (state) return state;
  let lines: CartLine[] = [];
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    if (Array.isArray(raw)) lines = raw.filter((l) => products.some((p) => p.slug === l?.slug) && l.qty > 0);
  } catch {}
  state = { lines, open: false };
  return state;
}

function set(next: Partial<State>) {
  state = { ...load(), ...next };
  if (next.lines) {
    try {
      localStorage.setItem(KEY, JSON.stringify(state.lines));
    } catch {}
  }
  subs.forEach((f) => f());
}

// Keep several open tabs in step.
if (typeof window !== "undefined") {
  window.addEventListener("storage", (e) => {
    if (e.key !== KEY) return;
    const open = state?.open ?? false;
    state = null;
    state = { ...load(), open };
    subs.forEach((f) => f());
  });
}

export function addToCart(slug: string, qty = 1, open = true) {
  const lines = load().lines;
  const found = lines.find((l) => l.slug === slug);
  set({
    lines: found ? lines.map((l) => (l.slug === slug ? { ...l, qty: Math.min(MAX_QTY, l.qty + qty) } : l)) : [...lines, { slug, qty: Math.min(MAX_QTY, qty) }],
    ...(open ? { open: true } : {}),
  });
}
export const setQty = (slug: string, qty: number) =>
  set({ lines: qty <= 0 ? load().lines.filter((l) => l.slug !== slug) : load().lines.map((l) => (l.slug === slug ? { ...l, qty: Math.min(MAX_QTY, qty) } : l)) });
export const removeFromCart = (slug: string) => set({ lines: load().lines.filter((l) => l.slug !== slug) });
export const clearCart = () => set({ lines: [] });
export const openCart = () => set({ open: true });
export const closeCart = () => set({ open: false });

export function useCart() {
  const s = useSyncExternalStore(
    (f) => {
      subs.add(f);
      return () => subs.delete(f);
    },
    load,
    () => SERVER,
  );
  return s;
}

export const unitPrice = (p: Product) => p.salePrice ?? p.price ?? 0;

/** The bag's lines joined to their products, with the count and subtotal. */
export function cartSummary(lines: CartLine[]) {
  const items = lines.flatMap((l) => {
    const p = products.find((x) => x.slug === l.slug);
    return p ? [{ ...l, p, total: unitPrice(p) * l.qty }] : [];
  });
  return {
    items,
    count: items.reduce((n, i) => n + i.qty, 0),
    subtotal: items.reduce((n, i) => n + i.total, 0),
    savings: items.reduce((n, i) => n + ((i.p.price ?? unitPrice(i.p)) - unitPrice(i.p)) * i.qty, 0),
  };
}
