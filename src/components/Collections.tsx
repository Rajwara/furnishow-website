"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Button from "./Button";
import Photo from "./Photo";
import { Eyebrow } from "./SectionHeading";
import { images } from "@/lib/images";

const collections = [
  { name: "The Nordic Edit", desc: "Pale oak, clean lines and soft wool — Scandinavian calm for everyday living.", meta: "36 pieces · From $240" },
  { name: "Artisan Oak Series", desc: "Solid oak joinery shaped by hand and finished with natural oils that deepen over time.", meta: "42 pieces · From $310" },
  { name: "Bouclé Comfort", desc: "Sculptural, cocooning silhouettes wrapped in textured bouclé, designed to soften any room and invite you to sink in and stay.", meta: "48 pieces · From $380" },
  { name: "Modern Minimal", desc: "Pared-back forms in muted tones that let your space breathe.", meta: "29 pieces · From $190" },
  { name: "The Studio Line", desc: "Compact, multi-functional pieces made for smaller homes and creative studios.", meta: "24 pieces · From $160" },
];

export default function Collections() {
  const [open, setOpen] = useState(2);
  return (
    <section id="collections" className="bg-ivory py-24">
      <div className="container-x">
        <div className="text-center">
          <Eyebrow num="04">Curated Collection</Eyebrow>
          <h2 data-split className="heading mt-3 text-3xl sm:text-4xl">
            Shop Our Signature
            <br />
            Collections
          </h2>
        </div>

        <ul data-stagger className="mt-14">
          {collections.map((c, i) => {
            const active = open === i;
            return (
              <li key={c.name} className="border-b border-line">
                <button
                  onClick={() => setOpen(active ? -1 : i)}
                  className="flex w-full items-center justify-between py-4 text-left"
                  aria-expanded={active}
                >
                  <span className={`flex items-center gap-3 text-[15px] font-semibold tracking-tight transition-colors ${open === -1 || active || i < open ? "text-ink" : "text-ink/40"}`}>
                    <span className="text-[9px] text-accent">0{i + 1}</span>
                    {c.name}
                  </span>
                  <span className={`grid h-6 w-6 place-items-center rounded-full bg-ink text-white transition-transform ${active ? "rotate-180" : ""}`}>
                    <ChevronDown className="h-3.5 w-3.5" />
                  </span>
                </button>
                <div className={`grid transition-all duration-500 ${active ? "grid-rows-[1fr] pb-6" : "grid-rows-[0fr]"}`}>
                  <div className="overflow-hidden">
                    <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                      <div className="max-w-sm">
                        <p className="text-[12px] leading-relaxed text-muted">{c.desc}</p>
                        <div className="mt-5 flex items-center gap-4">
                          <Button href="/#products" className="text-[11px]">Explore Collection</Button>
                          <span className="text-[10px] text-muted">{c.meta}</span>
                        </div>
                      </div>
                      <div className="relative aspect-[3/2] w-full overflow-hidden rounded-xl sm:w-60">
                        <Photo src={images.collection} alt={c.name} sizes="240px" />
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
