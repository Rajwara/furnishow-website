"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import ArrowButton from "./ArrowButton";
import { buttonClass, ButtonInner } from "./Button";
import SubHeading from "./SubHeading";
import { categorySlug, formatPrice, products } from "@/lib/products";

/**
 * One row per shop category (the real collections). Piece counts, starting prices and photos
 * come from the product list; each row links to /shop filtered to that category.
 * Edit the names and descriptions here; the order is the order shown.
 */
const COLLECTIONS: { category: string; name: string; desc: string }[] = [
  { category: "Sofa Sets", name: "Sofas", desc: "Deep, generous seating in leather, bouclé and linen — sculpted curves and clean modern lines built around your living room." },
  { category: "Arm Chairs", name: "Arm Chairs", desc: "Statement chairs with curved shells, framed arms and velvet upholstery, for reading corners and conversation." },
  { category: "Dining Chairs", name: "Dining Chairs", desc: "Upholstered and quilted dining chairs on tapered wood legs, made comfortable enough for long dinners." },
  { category: "Dining Tables", name: "Dining Tables", desc: "Marble, parquet and sculpted-base tables that anchor the room and gather everyone around them." },
  { category: "Beds", name: "Beds", desc: "Panel, channel-tufted and geometric headboards for calm, hotel-style bedrooms." },
  { category: "Coffee Tables", name: "Coffee Tables", desc: "Nesting sets, modular stone tops and live-edge sculptural pieces for the centre of the room." },
  { category: "End Tables", name: "End Tables", desc: "Marble tops on brass and wood pedestals — small tables with real presence beside a sofa or bed." },
  { category: "Console Tables", name: "Console Tables", desc: "Sculptural consoles in oak, stone and brass for entrances, hallways and behind the sofa." },
  { category: "Foyer Tables", name: "Foyer Tables", desc: "Round and nesting foyer tables in black marble and brass that greet guests the moment they arrive." },
  { category: "Credenza", name: "Credenzas", desc: "Wood-veneer and lacquered sideboards with generous storage for dining and living rooms." },
  { category: "TV Console", name: "TV Consoles", desc: "Long, low media units with hidden storage and brass details that keep the living room tidy." },
  { category: "Ottoman / Bench", name: "Ottomans & Benches", desc: "Upholstered ottomans and benches for the foot of the bed, the entrance or extra seating." },
];

const rows = COLLECTIONS.map((c) => {
  const items = products.filter((p) => p.category === c.category);
  const prices = items.map((p) => p.salePrice ?? p.price).filter((n): n is number => n != null);
  return { ...c, count: items.length, from: prices.length ? Math.min(...prices) : null, image: items[0]?.images[0], href: `/shop?category=${categorySlug(c.category)}` };
}).filter((r) => r.count > 0);

const STEP = 5; // rows shown at first, and added by each "See more"

export default function Collections() {
  const [open, setOpen] = useState(0);
  const [shown, setShown] = useState(STEP);
  const left = rows.length - shown;
  return (
    <section id="collections" className="bg-ivory py-24">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <SubHeading>Our Collections</SubHeading>
            <h2 data-split className="t-h2 mt-3.5 uppercase tracking-[-0.05em]">
              Shop Our Signature
              <br />
              Collections
            </h2>
          </div>
          <ArrowButton href="/shop" className="self-start sm:self-auto">
            Shop all {products.length} pieces
          </ArrowButton>
        </div>

        <ul data-stagger className="mt-14 border-t border-line">
          {rows.slice(0, shown).map((c, i) => {
            const active = open === i;
            return (
              <li key={c.category} className={`border-b border-line ${i >= STEP ? "animate-[collIn_.5s_cubic-bezier(.215,.61,.355,1)_both]" : ""}`} style={{ animationDelay: `${(i % STEP) * 60}ms` }}>
                <button
                  onClick={() => setOpen(active ? -1 : i)}
                  className="group flex w-full items-center justify-between gap-4 py-[18px] text-left"
                  aria-expanded={active}
                >
                  <span
                    className={`font-heading text-[length:var(--heading-4)] font-medium uppercase leading-[1.15] tracking-[-0.02em] transition-colors ${active ? "text-ink" : "text-muted group-hover:text-ink"}`}
                  >
                    {c.name}
                  </span>
                  <span className="flex items-center gap-4">
                    <span className="hidden text-[13px] uppercase tracking-[0.02em] text-body sm:inline">
                      {c.count} {c.count === 1 ? "piece" : "pieces"}
                    </span>
                    <span className={`grid h-6 w-6 place-items-center rounded-full bg-ink text-white transition-transform ${active ? "rotate-180" : ""}`}>
                      <ChevronDown className="h-3.5 w-3.5" />
                    </span>
                  </span>
                </button>
                <div className={`grid transition-all duration-500 ${active ? "grid-rows-[1fr] pb-6" : "grid-rows-[0fr]"}`} inert={!active}>
                  <div className="overflow-hidden">
                    <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                      <div className="max-w-md">
                        <p className="t-body">{c.desc}</p>
                        <div className="mt-5 flex flex-wrap items-center gap-4">
                          <ArrowButton href={c.href}>Explore {c.name}</ArrowButton>
                          <span className="text-[13.5px] leading-[16.2px] text-ink">
                            <b className="font-bold">{c.count}</b> {c.count === 1 ? "piece" : "pieces"}
                            {c.from != null && (
                              <>
                                {" "}· from <b className="font-bold">{formatPrice(c.from)}</b>
                              </>
                            )}
                          </span>
                        </div>
                      </div>
                      {c.image && (
                        <Link href={c.href} className="relative block aspect-[3/2] w-full overflow-hidden rounded-xl bg-[#e4deda] sm:w-72" tabIndex={-1} aria-hidden>
                          <Image src={c.image} alt="" fill sizes="(min-width:640px) 288px, 100vw" className="object-cover transition-transform duration-700 hover:scale-105" />
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        {rows.length > STEP && (
          <div className="mt-10 flex justify-center">
            {left > 0 ? (
              <button type="button" className={buttonClass("outline")} onClick={() => setShown((n) => n + STEP)}>
                <ButtonInner>See more ({left})</ButtonInner>
              </button>
            ) : (
              <button
                type="button"
                className={buttonClass("outline")}
                onClick={() => {
                  setShown(STEP);
                  if (open >= STEP) setOpen(-1);
                  document.getElementById("collections")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <ButtonInner>Show less</ButtonInner>
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
