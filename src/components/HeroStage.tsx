"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Photo from "./Photo";
import { images } from "@/lib/images";

/**
 * Hero image stage: drops in from above when it enters the viewport, then
 * loops through four photos — each top layer narrows from the right,
 * wiping away to reveal the one beneath (hold 4s, wipe 1.7s, 13.7s loop).
 * The product card fades up once the stage has landed.
 */
export default function HeroStage() {
  const stage = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = stage.current!;
    // Images inside wiping layers keep the full stage width while the layer shrinks.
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

  // Bottom layer first in the DOM; the last slide sits on top and wipes first.
  const [first, second, third, fourth] = images.heroSlides;
  const layers = [
    { src: fourth, cls: "" },
    { src: third, cls: "hs-wipe hs-wipe-2" },
    { src: second, cls: "hs-wipe hs-wipe-3" },
    { src: first, cls: "hs-wipe hs-wipe-4" },
  ];

  return (
    <div className="relative mt-8">
      <div ref={stage} className={`hs-stage ${inView ? "is-in" : ""}`}>
        {layers.map((l, i) => (
          <div key={i} className={`hs-layer ${l.cls}`}>
            <div className="hs-layer-inner">
              <Photo src={l.src} alt={i === 3 ? "Living room interior" : ""} priority={i === 3} sizes="(min-width:1200px) 1152px, 100vw" />
            </div>
          </div>
        ))}

        <div className="hs-card absolute bottom-5 left-5 z-[2] w-48 rounded-xl bg-white/90 p-4 shadow-lg backdrop-blur sm:bottom-8 sm:left-8">
          <p className="border-b border-line pb-2 text-[13px] font-semibold">Cozy Curve Sofa</p>
          <p className="mt-2 text-[8px] font-semibold uppercase tracking-widest text-muted">Collection</p>
          <p className="text-sm font-semibold">Signature</p>
          <p className="mt-2 text-[8px] font-semibold uppercase tracking-widest text-muted">Released</p>
          <p className="text-sm font-semibold">2026</p>
          <Link href="/#products" className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold">
            View Product <ArrowUpRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}
