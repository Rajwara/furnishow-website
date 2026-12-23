"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import ArrowButton from "./ArrowButton";
import { Rail } from "./Products";
import QuickView from "./QuickView";
import SubHeading from "./SubHeading";
import { formatPrice, getProduct, type Product } from "@/lib/products";
import ps from "./Products.module.css";
import s from "./EveryAngle.module.css";

/** One close-up per category: the product and which of its photos to show. Edit freely. */
const ANGLES = [
  ["arden-contemporary-sofa", "/images/products/Arden-Contemporary-Sofa-close-up-1.webp"],
  ["celeste-quilted-dining-chair", "/images/products/Celeste-Quilted-Dining-Chair-close-up-1.webp"],
  ["aveline-panel-bed", "/images/products/Aveline-Panel-Bed-close-up-2.webp"],
  ["terra-sculptural-coffee-table", "/images/products/Terra-Sculptural-Coffee-Table-close-up.webp"],
  ["orion-frame-arm-chair", "/images/products/Orion-Frame-Arm-Chair-close-up.webp"],
  ["vela-marble-dining-table", "/images/products/Vela-Marble-Dining-Table-close-up.webp"],
  ["aurelia-radiant-wood-credenza", "/images/products/Aurelia-Radiant-Wood-Credenza-close-up-1.webp"],
  ["vero-sculptural-end-table", "/images/products/Vero-Sculptural-End-Table-close-up-1.webp"],
  ["arlo-sculptural-console-table", "/images/products/Arlo-Sculptural-Console-Table-close-up-1.webp"],
  ["orion-luxe-tv-console", "/images/products/Orion-Luxe-TV-Console-close-up.webp"],
  ["obsidian-luxe-foyer-table", "/images/products/Obsidian-Luxe-Foyer-Table-close-up-1.webp"],
  ["verona-modular-ottoman-bench", "/images/products/Verona-Modular-Ottoman-Bench-close-up-1.webp"],
]
  .map(([slug, image]) => ({ p: getProduct(slug), image }))
  .filter((a): a is { p: Product; image: string } => !!a.p);

/**
 * "Every Angle": tall close-up reels of the stitching, grain and finish. Each drifts slowly
 * (pause button top right); hovering shows the product, which opens in Quick View.
 */
export default function EveryAngle() {
  const [stopped, setStopped] = useState<Record<number, boolean>>({});
  const [quick, setQuick] = useState<Product | null>(null);
  const closeQuick = useCallback(() => setQuick(null), []);

  return (
    <section id="every-angle" className={`bg-cream py-24 ${ps.sec}`}>
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <SubHeading>Every Angle</SubHeading>
            <h2 data-split className="t-h2 mt-3.5 uppercase tracking-[-0.05em]">
              Up Close With
              <br />
              The Details
            </h2>
            <p data-reveal className="t-body mt-4 max-w-[460px]">
              The stitching, the grain and the finish, as you would see them in our studio. Tap a piece to see it from every
              side.
            </p>
          </div>
          <ArrowButton href="/shop" className="self-start sm:self-auto">
            Shop all pieces
          </ArrowButton>
        </div>
      </div>

      <div className="mt-10">
        <Rail label="Close-ups">
          {ANGLES.map(({ p, image }, i) => (
            <div key={p.slug} className={`${s.reel} ${stopped[i] ? s.stop : ""}`}>
              <div className={s.art}>
                <Image src={image} alt={`${p.name}, close-up`} fill sizes="(min-width:1000px) 25vw, (min-width:600px) 42vw, 72vw" />
              </div>
              <div className={s.head}>
                {p.category}
                <button type="button" aria-label={stopped[i] ? "Play" : "Pause"} onClick={() => setStopped((o) => ({ ...o, [i]: !o[i] }))}>
                  {stopped[i] ? (
                    <svg viewBox="0 0 20 20" aria-hidden>
                      <path d="M6 4l10 6-10 6Z" fill="currentColor" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 20 20" aria-hidden>
                      <path d="M7 4v12M13 4v12" stroke="currentColor" strokeWidth="2.6" />
                    </svg>
                  )}
                </button>
              </div>
              <button type="button" className={s.pop} onClick={() => setQuick(p)} aria-label={`Quick view: ${p.name}`}>
                <span className={s.thumb}>
                  <Image src={p.images[0]} alt="" fill sizes="64px" style={{ objectFit: "cover" }} />
                </span>
                <span>
                  <b>{p.name}</b>
                  {formatPrice(p.salePrice ?? p.price)}
                </span>
              </button>
            </div>
          ))}
        </Rail>
      </div>
      <QuickView product={quick} onClose={closeQuick} />
    </section>
  );
}
