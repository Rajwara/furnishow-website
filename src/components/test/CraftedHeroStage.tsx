"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Photo from "../Photo";
import { images } from "@/lib/images";

/**
 * Hero image stage: drops in from above when it enters the viewport, then
 * loops through four photos — each top layer narrows from the right,
 * wiping away to reveal the one beneath (hold 4s, wipe 1.7s, 13.7s loop).
 * The product card fades up once the stage has landed.
 */
export default function CraftedHeroStage() {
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
              <Photo src={l.src} alt={i === 3 ? "Living room interior" : ""} priority={i === 3} sizes="(min-width:1470px) 1422px, 100vw" />
            </div>
          </div>
        ))}

        <div className="hs-card absolute bottom-5 left-5 z-[2] w-[270px] rounded-[18px] bg-[rgba(249,246,241,0.94)] px-[26px] py-6 shadow-[0_26px_64px_-30px_rgba(12,11,10,.6)] backdrop-blur-[14px] max-sm:w-[240px] max-sm:px-[22px] max-sm:py-5 sm:bottom-8 sm:left-8">
          <p className="border-b border-ink/[0.09] pb-4 font-heading text-[20px] font-bold leading-[30px] tracking-[-1px] max-[479px]:text-[length:var(--heading-4)]">Cozy Curve Sofa</p>
          <p className="mt-4 flex flex-col gap-[5px] font-heading text-[24px] font-bold leading-[28.8px] tracking-[-1.2px] max-[479px]:text-[length:var(--body-large)]">
            <small className="text-[10.5px] font-medium uppercase leading-[15.75px] tracking-[0.945px] text-muted">Collection</small>
            Signature
          </p>
          <p className="mt-4 flex flex-col gap-[5px] font-heading text-[24px] font-bold leading-[28.8px] tracking-[-1.2px] max-[479px]:text-[length:var(--body-large)]">
            <small className="text-[10.5px] font-medium uppercase leading-[15.75px] tracking-[0.945px] text-muted">Released</small>
            2026
          </p>
          <Link href="/#products" className="mt-4 inline-flex items-center gap-[7px] text-[14px] font-bold leading-[16.8px]">
            View Product <ArrowUpRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}
