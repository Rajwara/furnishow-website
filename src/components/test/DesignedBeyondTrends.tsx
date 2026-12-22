"use client";

import { useEffect, useRef } from "react";
import { Inter_Tight } from "next/font/google";
import s from "./DesignedBeyondTrends.module.css";

const interTight = Inter_Tight({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-inter-tight" });

/* Product images (transparent WebP, 800x640). Add, remove or reorder freely. */
const IMAGES = [
  "/images/test/cream-boucle-lounge-chair.webp",
  "/images/test/olive-velvet-ottoman.webp",
  "/images/test/oak-oatmeal-lounge-chair.webp",
  "/images/test/linen-floor-lamp.webp",
  "/images/test/sand-linen-dining-chair.webp",
];

const HOLD = 2200; // how long each image stays (ms)
const FLIP = 380; // duration of each half of the flip (ms)

/**
 * "DESIGNED ( ) BEYOND TRENDS": the words rise in when the heading scrolls
 * into view, then the product between the brackets flips to the next one
 * every few seconds (turns edge-on, swaps, turns back).
 */
export default function DesignedBeyondTrends() {
  const headRef = useRef<HTMLHeadingElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const head = headRef.current!;
    const img = imgRef.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let idx = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let alive = true;

    IMAGES.forEach((src) => {
      const i = new Image();
      i.src = src;
    }); // preload

    async function flipNext() {
      try {
        await img.animate([{ transform: "rotateY(0deg)" }, { transform: "rotateY(90deg)" }], {
          duration: FLIP, easing: "cubic-bezier(.55,0,.75,.4)", fill: "forwards",
        }).finished;
        if (!alive) return;
        idx = (idx + 1) % IMAGES.length;
        img.src = IMAGES[idx];
        await img.animate([{ transform: "rotateY(-90deg)" }, { transform: "rotateY(0deg)" }], {
          duration: FLIP, easing: "cubic-bezier(.25,.6,.45,1)", fill: "forwards",
        }).finished;
      } catch {
        return; // animation cancelled (page left)
      }
      if (alive) timer = setTimeout(flipNext, HOLD);
    }

    // Reveal on scroll, then start cycling
    const io = new IntersectionObserver(
      (entries, obs) => {
        if (!entries[0].isIntersecting) return;
        head.classList.add(s.in);
        obs.disconnect();
        if (!reduce) timer = setTimeout(flipNext, HOLD + 900);
      },
      { threshold: 0.3 },
    );
    io.observe(head);

    // Pause while the tab is hidden
    const onVisibility = () => {
      clearTimeout(timer);
      if (!document.hidden && head.classList.contains(s.in) && !reduce) timer = setTimeout(flipNext, HOLD);
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      alive = false;
      clearTimeout(timer);
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      img.getAnimations().forEach((a) => a.cancel());
    };
  }, []);

  return (
    <div className={`${s.wrap} ${interTight.variable}`}>
      <section className={s.aboutHead}>
        <div className={s.eyebrow}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden>
            <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9 4.9 19.1" />
          </svg>
          About us
        </div>

        <h2 ref={headRef} className={s.dbt} aria-label="Designed beyond trends">
          <span className={s.row} aria-hidden="true">
            <span className={s.w}>Designed</span>
            <span className={s.w}>(</span>
            <span className={`${s.w} ${s.slot}`}>
              {/* eslint-disable-next-line @next/next/no-img-element -- src is swapped mid-flip by the animation */}
              <img ref={imgRef} src={IMAGES[0]} alt="" width={800} height={640} />
            </span>
            <span className={s.w}>)</span>
          </span>
          <span className={s.row} aria-hidden="true">
            <span className={s.w}>Beyond trends</span>
          </span>
        </h2>
      </section>
    </div>
  );
}
