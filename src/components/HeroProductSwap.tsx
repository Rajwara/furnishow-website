"use client";

import { useEffect, useRef } from "react";
import { heroSwapImages } from "@/lib/featured";

const HOLD = 2200; // how long each product stays (ms)
const FLIP = 380; // each half of the flip (ms)

/**
 * "( product )" at the end of the homepage heading: the product between the brackets
 * turns edge-on, swaps to the next one and turns back, every few seconds.
 * Images: transparent cut-outs listed in heroSwapImages (src/lib/featured.ts).
 */
export default function HeroProductSwap() {
  const box = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = box.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let idx = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let alive = true;
    heroSwapImages.forEach((src) => {
      const i = new Image();
      i.src = src;
    });

    // Look the image up each time: the heading's line-split animation may re-create it.
    const img = () => el.isConnected ? el.querySelector("img") : document.querySelector<HTMLImageElement>("[data-hero-swap] img");

    async function flip() {
      const im = img();
      if (!im) return;
      try {
        await im.animate([{ transform: "rotateY(0deg)" }, { transform: "rotateY(90deg)" }], { duration: FLIP, easing: "cubic-bezier(.55,0,.75,.4)", fill: "forwards" }).finished;
        if (!alive) return;
        idx = (idx + 1) % heroSwapImages.length;
        im.src = heroSwapImages[idx];
        await im.animate([{ transform: "rotateY(-90deg)" }, { transform: "rotateY(0deg)" }], { duration: FLIP, easing: "cubic-bezier(.25,.6,.45,1)", fill: "forwards" }).finished;
      } catch {
        return;
      }
      if (alive) timer = setTimeout(flip, HOLD);
    }

    if (!reduce) timer = setTimeout(flip, HOLD + 1200);
    const onVisibility = () => {
      clearTimeout(timer);
      if (!document.hidden && !reduce) timer = setTimeout(flip, HOLD);
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      alive = false;
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <span ref={box} data-hero-swap className="hero-swap" aria-hidden>
      <span className="hero-swap-b">(</span>
      <span className="hero-swap-slot">
        {/* eslint-disable-next-line @next/next/no-img-element -- src is swapped mid-flip */}
        <img src={heroSwapImages[0]} alt="" width={800} height={640} />
      </span>
      <span className="hero-swap-b">)</span>
    </span>
  );
}
