"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import ArrowButton from "./ArrowButton";
import QuickView from "./QuickView";
import SubHeading from "./SubHeading";
import { formatPrice, products, type Product } from "@/lib/products";
import s from "./Products.module.css";

/** Tabs above the slider: each lists the products of these shop categories. Edit freely. */
const TABS: Record<string, string[]> = {
  Sofas: ["Sofa Sets"],
  "Arm chairs": ["Arm Chairs"],
  "Dining chairs": ["Dining Chairs"],
  Beds: ["Beds"],
  Tables: ["Dining Tables", "Coffee Tables", "End Tables", "Console Tables", "Foyer Tables"],
  Storage: ["Credenza", "TV Console"],
  "Ottomans & benches": ["Ottoman / Bench"],
};

const onSale = (p: Product) => p.salePrice != null && p.price != null && p.salePrice < p.price;

const Arrow = ({ dir }: { dir: 1 | -1 }) => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden style={dir < 0 ? { transform: "scaleX(-1)" } : undefined}>
    <path d="M3 10h14M12 5l5 5-5 5" />
  </svg>
);

function Card({ p, i, onQuick }: { p: Product; i: number; onQuick: (p: Product) => void }) {
  const off = onSale(p) ? Math.round((1 - p.salePrice! / p.price!) * 100) : 0;
  const href = `/shop/${p.slug}`;
  const sizes = "(min-width:1000px) 25vw, (min-width:600px) 42vw, 72vw";
  return (
    <div className={s.pc} style={{ "--i": i } as React.CSSProperties}>
      <div className={s.top}>
        <Link href={href} className={s.pm} tabIndex={-1} aria-hidden data-cursor="view">
          <span className={s.art}>
            <Image src={p.images[0]} alt="" fill sizes={sizes} />
          </span>
          {p.images[1] && (
            <span className={`${s.art} ${s.b}`}>
              <Image src={p.images[1]} alt="" fill sizes={sizes} />
            </span>
          )}
          {off > 0 && <span className={`${s.badge} ${s.sale}`}>-{off}%</span>}
          {p.model && <span className={s.badge}>3D</span>}
        </Link>
        <button type="button" className={s.qv} onClick={() => onQuick(p)} aria-label={`Quick view: ${p.name}`}>
          Quick View
        </button>
      </div>
      <div className={s.pi}>
        <h3>
          <Link href={href}>{p.name}</Link>
        </h3>
        <p>
          {formatPrice(onSale(p) ? p.salePrice : p.price)}
          {onSale(p) && <s>{formatPrice(p.price)}</s>}
        </p>
      </div>
    </div>
  );
}

/** Horizontal slider with a progress line and arrows. */
export function Rail({ children, resetKey = "", label = "Products" }: { children: React.ReactNode; resetKey?: string; label?: string }) {
  const el = useRef<HTMLDivElement>(null);
  const [st, setSt] = useState({ p: 0.25, start: true, end: false });
  const upd = useCallback(() => {
    const r = el.current;
    if (!r) return;
    const m = r.scrollWidth - r.clientWidth;
    setSt({ p: Math.min(1, (r.scrollLeft + r.clientWidth) / r.scrollWidth), start: r.scrollLeft < 4, end: r.scrollLeft > m - 4 });
  }, []);
  useEffect(() => {
    const r = el.current!;
    r.scrollLeft = 0;
    upd();
    const ro = new ResizeObserver(upd);
    ro.observe(r);
    return () => ro.disconnect();
  }, [upd, resetKey]);
  const go = (d: number) => {
    const r = el.current!;
    r.scrollBy({ left: d * ((r.firstElementChild as HTMLElement).offsetWidth + 16), behavior: "smooth" });
  };
  return (
    <>
      <div
        ref={el}
        className={s.rail}
        tabIndex={0}
        aria-label={label}
        onScroll={upd}
        onKeyDown={(e) => {
          const d = ({ ArrowLeft: -1, ArrowRight: 1 } as Record<string, number>)[e.key];
          if (d && e.target === e.currentTarget) {
            e.preventDefault();
            go(d);
          }
        }}
      >
        {children}
      </div>
      <div className={s.bar}>
        <i style={{ "--p": st.p } as React.CSSProperties} />
        <button type="button" aria-label="Previous" disabled={st.start} onClick={() => go(-1)}>
          <Arrow dir={-1} />
        </button>
        <button type="button" aria-label="Next" disabled={st.end} onClick={() => go(1)}>
          <Arrow dir={1} />
        </button>
      </div>
    </>
  );
}

export default function Products() {
  const names = Object.keys(TABS);
  const [tab, setTab] = useState(names[0]);
  const [quick, setQuick] = useState<Product | null>(null);
  const closeQuick = useCallback(() => setQuick(null), []);
  const list = products.filter((p) => TABS[tab].includes(p.category));
  return (
    <section id="products" className={`bg-sand py-24 ${s.sec}`}>
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <SubHeading>Curated Selection</SubHeading>
            <h2 data-split className="t-h2 mt-3.5 uppercase tracking-[-0.05em]">
              Pieces Made To
              <br />
              Live With
            </h2>
          </div>
          <ArrowButton href="/shop" className="self-start sm:self-auto">
            View all Products
          </ArrowButton>
        </div>
      </div>

      <div className={s.tabs} role="tablist" aria-label="Product type">
        {names.map((n) => (
          <button key={n} type="button" role="tab" aria-selected={n === tab} onClick={() => setTab(n)}>
            <span>{n}</span>
          </button>
        ))}
      </div>
      <Rail resetKey={tab}>
        {list.map((p, i) => (
          <Card key={`${tab}-${p.slug}`} p={p} i={i} onQuick={setQuick} />
        ))}
      </Rail>
      <QuickView product={quick} onClose={closeQuick} />
    </section>
  );
}
