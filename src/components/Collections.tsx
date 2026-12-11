"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Button from "./Button";
import Photo from "./Photo";
import { Eyebrow } from "./SectionHeading";
import { images } from "@/lib/images";

const collections = [
  { name: "The Nordic Edit", desc: "Pale oak, clean lines and soft wool — Scandinavian calm for everyday living.", count: "36", from: "$240" },
  { name: "Artisan Oak Series", desc: "Solid oak joinery shaped by hand and finished with natural oils that deepen over time.", count: "42", from: "$310" },
  { name: "Bouclé Comfort", desc: "Sculptural, cocooning silhouettes wrapped in textured bouclé, designed to soften any room and invite you to sink in and stay.", count: "48", from: "$380" },
  { name: "Modern Minimal", desc: "Pared-back forms in muted tones that let your space breathe.", count: "29", from: "$190" },
  { name: "The Studio Line", desc: "Compact, multi-functional pieces made for smaller homes and creative studios.", count: "24", from: "$160" },
];

export default function Collections() {
  const [open, setOpen] = useState(2);
  return (
    <section id="collections" className="bg-ivory py-24">
      <div className="container-x">
        <div className="text-center">
          <Eyebrow num="04">Curated Collection</Eyebrow>
          <h2 data-split className="t-h2 mt-3.5">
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
                  className="flex w-full items-center justify-between py-5 text-left"
                  aria-expanded={active}
                >
                  <span className={`t-h3 flex items-center gap-4 transition-colors ${active ? "text-ink" : "text-muted"}`}>
                    <span className="font-sans text-[18px] font-extrabold leading-[27px] tracking-[-0.36px] text-muted">0{i + 1}</span>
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
                        <p className="t-body">{c.desc}</p>
                        <div className="mt-5 flex items-center gap-4">
                          <Button href="/#products">Explore Collection</Button>
                          <span className="text-[13.5px] leading-[16.2px] text-ink">
                            <b className="font-bold">{c.count}</b> pieces · from <b className="font-bold">{c.from}</b>
                          </span>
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
