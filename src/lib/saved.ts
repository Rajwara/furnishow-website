"use client";

import { useSyncExternalStore } from "react";

/** Pieces a visitor has hearted, kept in this browser only (there are no accounts yet). */
const KEY = "furnishow:saved";
const subs = new Set<() => void>();
let cache: string[] | null = null;

function read(): string[] {
  if (cache) return cache;
  try {
    cache = JSON.parse(localStorage.getItem(KEY) ?? "[]");
  } catch {
    cache = [];
  }
  return cache!;
}
const EMPTY: string[] = [];

export function toggleSaved(slug: string) {
  const now = read();
  cache = now.includes(slug) ? now.filter((s) => s !== slug) : [...now, slug];
  try {
    localStorage.setItem(KEY, JSON.stringify(cache));
  } catch {}
  subs.forEach((f) => f());
}

export function useSaved() {
  return useSyncExternalStore(
    (f) => {
      subs.add(f);
      return () => subs.delete(f);
    },
    read,
    () => EMPTY,
  );
}
