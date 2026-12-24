"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { addToCart } from "@/lib/cart";
import ArrowButton from "./ArrowButton";
import { lenisStore } from "./motion/MotionProvider";
import { buttonClass, ButtonInner } from "./Button";
import { formatPrice, type Product } from "@/lib/products";
import s from "./QuickView.module.css";

const noop = () => () => {};

const onSale = (p: Product) => p.salePrice != null && p.price != null && p.salePrice < p.price;

/**
 * Side drawer with a product's photos, price, summary and links (the Home v2 quick view).
 * Escape, the backdrop or the × closes it; focus returns to the button that opened it.
 */
export default function QuickView({ product, onClose }: { product: Product | null; onClose: () => void }) {
  const dr = useRef<HTMLElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const open = product !== null;
  // The drawer is portalled to <body>, which only exists in the browser.
  const mounted = useSyncExternalStore(noop, () => true, () => false);

  useEffect(() => {
    if (!open) return;
    opener.current = document.activeElement as HTMLElement;
    document.documentElement.style.overflow = "hidden";
    lenisStore.current?.stop();
    const t = setTimeout(() => dr.current?.querySelector<HTMLElement>(`.${s.x}`)?.focus({ preventScroll: true }), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab" || !dr.current) return;
      const f = [...dr.current.querySelectorAll<HTMLElement>("button,a")];
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) {
        e.preventDefault();
        f.at(-1)!.focus();
      } else if (!e.shiftKey && document.activeElement === f.at(-1)) {
        e.preventDefault();
        f[0].focus();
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
  }, [open, onClose]);

  if (!mounted) return null;
  const p = product;
  return createPortal(
    <div className={`${s.layer} ${open ? s.on : ""}`}>
      <div className={`${s.veil} ${open ? s.on : ""}`} onClick={onClose} />
      <aside ref={dr} className={`${s.dr} ${open ? s.on : ""}`} role="dialog" aria-modal="true" aria-label="Quick view" inert={!open} data-lenis-prevent>
        {p && (
          <>
            <div className={s.gal} data-lenis-prevent>
              {p.images.map((src, v) => (
                <div key={src}>
                  <Image src={src} alt={v ? `${p.name}, view ${v + 1}` : p.name} fill sizes="(min-width:700px) 460px, 86vw" />
                </div>
              ))}
            </div>
            <div className={s.inf} data-lenis-prevent>
              <p className={s.cat}>{p.category}</p>
              <h2 className={s.name}>{p.name}</h2>
              <p className={s.price}>
                <b>{formatPrice(onSale(p) ? p.salePrice : p.price)}</b>
                {onSale(p) && <s>{formatPrice(p.price)}</s>}
              </p>
              <p className={s.stock}>{p.inStock ? "In stock" : "Made to order"}</p>
              <p className={s.sum}>{p.summary}</p>
              {p.tags.length > 0 && (
                <ul className={s.chips}>
                  {p.tags.slice(0, 4).map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              )}
              <div className={s.buy} onClick={onClose}>
                <ArrowButton onClick={() => addToCart(p.slug)}>Add to bag</ArrowButton>
                <Link href={`/shop/${p.slug}`} className={buttonClass("outline")}>
                  <ButtonInner>{p.model ? "Details & 3D model" : "View full details"}</ButtonInner>
                </Link>
              </div>
              <p className={s.note}>✓ &nbsp;Delivered in 3–6 weeks · 14-day returns</p>
              <button type="button" className={s.keep} onClick={onClose}>
                Keep browsing
              </button>
            </div>
            <button type="button" className={s.x} onClick={onClose} aria-label="Close">
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
                <path d="m4 4 12 12M16 4 4 16" />
              </svg>
            </button>
          </>
        )}
      </aside>
    </div>,
    document.body,
  );
}
