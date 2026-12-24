"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { heroProducts } from "@/lib/featured";
import { formatPrice } from "@/lib/products";

const HOLD = 4000; // ms each product stays before the wipe
const WIPE = 1700; // ms the wipe takes (matches .hs-wiping in globals.css)

/**
 * Hero image stage: drops in from above when it enters the viewport, then loops through
 * the featured products (src/lib/featured.ts), in a room photo or a studio photo. The top photo narrows from the right to
 * reveal the next one, and the card switches to that product's name, category, price and link.
 * Pauses while the pointer is over it.
 */
export default function HeroStage() {
  const stage = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [idx, setIdx] = useState(0);
  const [wiping, setWiping] = useState(false);
  const [paused, setPaused] = useState(false);
  const count = heroProducts.length;
  const next = (idx + 1) % count;

  useEffect(() => {
    const el = stage.current!;
    // Images inside the wiping layer keep the full stage width while the layer shrinks.
    const size = () => el.style.setProperty("--stage-w", `${el.offsetWidth}px`);
    size();
    const ro = new ResizeObserver(size);
    ro.observe(el);

    // Observe the parent: the stage itself starts translated out of position.
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el.parentElement!);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  // hold → wipe → next product. A wipe in progress always finishes, even when paused.
  useEffect(() => {
    if (!inView || count < 2) return;
    if (wiping) {
      const t = setTimeout(() => {
        setIdx((i) => (i + 1) % count);
        setWiping(false);
      }, WIPE);
      return () => clearTimeout(t);
    }
    if (paused) return;
    const t = setTimeout(() => setWiping(true), HOLD);
    return () => clearTimeout(t);
  }, [inView, wiping, paused, idx, count]);

  if (!count) return null;
  // The card shows the product being revealed as soon as the wipe starts.
  const p = heroProducts[wiping ? next : idx];

  const slide = (i: number, top: boolean) => {
    const prod = heroProducts[i];
    return (
      <div key={prod.slug} className={`hs-layer hs-product ${prod.room ? "hs-room" : ""} ${top && wiping ? "hs-wiping" : ""}`}>
        <div className="hs-layer-inner">
          <Image
            src={prod.room ?? prod.images[0]}
            alt={top ? prod.name : ""}
            fill
            priority={i === 0}
            sizes={prod.room ? "(min-width:1470px) 1422px, 100vw" : "(min-width:768px) 600px, 100vw"}
            className={prod.room ? "object-cover" : "object-contain"}
            style={prod.room && prod.focus != null ? { objectPosition: `${prod.focus}% 50%` } : undefined}
          />
        </div>
      </div>
    );
  };

  return (
    <div className="relative mt-8">
      <div
        ref={stage}
        className={`hs-stage hs-products ${inView ? "is-in" : ""}`}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        {/* Bottom layer first in the DOM: the next product waits under the current one. */}
        {count > 1 && slide(next, false)}
        {slide(idx, true)}

        <div className="hs-card absolute bottom-5 left-5 z-[2] w-[270px] rounded-[18px] bg-[rgba(249,246,241,0.94)] px-[26px] py-6 shadow-[0_26px_64px_-30px_rgba(12,11,10,.6)] backdrop-blur-[14px] max-sm:bottom-auto max-sm:left-4 max-sm:top-4 max-sm:w-[200px] max-sm:px-[18px] max-sm:py-4 sm:bottom-8 sm:left-8">
          <div key={p.slug} className="hs-card-swap" aria-live="polite">
            <p className="border-b border-ink/[0.09] pb-4 font-heading text-[20px] font-bold leading-[26px] tracking-[-1px] max-[479px]:text-[length:var(--heading-4)]">{p.name}</p>
            <p className="mt-4 flex flex-col gap-[5px] font-heading text-[24px] font-bold leading-[28.8px] tracking-[-1.2px] max-[479px]:text-[length:var(--body-large)]">
              <small className="text-[10.5px] font-medium uppercase leading-[15.75px] tracking-[0.945px] text-muted">Collection</small>
              {p.category}
            </p>
            <p className="mt-4 flex flex-col gap-[5px] font-heading text-[24px] font-bold leading-[28.8px] tracking-[-1.2px] max-[479px]:text-[length:var(--body-large)]">
              <small className="text-[10.5px] font-medium uppercase leading-[15.75px] tracking-[0.945px] text-muted">Price</small>
              {formatPrice(p.salePrice ?? p.price)}
            </p>
            <Link href={`/shop/${p.slug}`} className="mt-4 inline-flex items-center gap-[7px] text-[14px] font-bold leading-[16.8px]">
              View Product <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
