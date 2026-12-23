"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import ArrowButton from "@/components/ArrowButton";
import { promoFonts } from "./fonts";
import s from "./promo.module.css";

type Slide = { title: string; image: string };
const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");

const Arrow = ({ dir }: { dir: -1 | 1 }) => (
  <svg className={s.ic} viewBox="0 0 20 20" aria-hidden>
    <path d={dir < 0 ? "M18 10H2M7 5l-5 5 5 5" : "M2 10h16M13 5l5 5-5 5"} />
  </svg>
);

/**
 * Full-width slideshow: each slide wipes up over the last, the headline slides in,
 * and a progress line moves to the next slide every 6 seconds (paused on hover).
 * `offset` is how much of the screen height sits above it (bars and menu).
 */
export default function HeroSlider({
  slides,
  label,
  full,
  priority,
  offset,
  edge,
  cta,
  ctaLabel = "Shop all",
}: {
  slides: Slide[];
  label: string;
  full?: boolean;
  priority?: boolean;
  offset?: string;
  /** Distance of the caption and arrows from each side, e.g. to match the site's page width. */
  edge?: string;
  /** "arrow": the white pill + round arrow button (homepage). Default: the square Home v2 button. */
  cta?: "arrow";
  ctaLabel?: string;
}) {
  const [st, setSt] = useState({ n: 0, old: -1, first: true });
  const go = (t: number) => setSt((c) => ({ n: (t + slides.length) % slides.length, old: c.n, first: false }));
  return (
    <section
      className={cx(s.show, full && s.full, promoFonts)}
      style={{ ...(offset && { "--show-offset": offset }), ...(edge && { "--edge": edge }) } as React.CSSProperties}
      aria-label={label}
    >
      {slides.map((sl, i) => (
        <div
          key={sl.image}
          className={cx(s.sl, i === st.n && s.on, i === st.n && !st.first && s.go, i === st.old && i !== st.n && !st.first && s.was)}
          inert={i !== st.n}
        >
          <div className={s.art}>
            <Image src={sl.image} alt="" fill sizes="100vw" priority={priority && i === 0} />
          </div>
          <div className={s.cap}>
            <h2 className={s.h}>{sl.title}</h2>
            <p>
              {cta === "arrow" ? (
                <ArrowButton href="/shop" light>
                  {ctaLabel}
                </ArrowButton>
              ) : (
                <Link className={s.btn} href="/shop">
                  {ctaLabel}
                </Link>
              )}
            </p>
          </div>
        </div>
      ))}
      {/* with reduced motion the line never animates, so slides only change with the arrows */}
      <div className={cx(s.ctl, s.run)} onAnimationEnd={(e) => e.animationName.includes("bar") && go(st.n + 1)}>
        <span>
          0{st.n + 1} <s>| 0{slides.length}</s>
        </span>
        <i key={`${st.n}-${st.old}`} />
        <button type="button" aria-label="Previous slide" onClick={() => go(st.n - 1)}>
          <Arrow dir={-1} />
        </button>
        <button type="button" aria-label="Next slide" onClick={() => go(st.n + 1)}>
          <Arrow dir={1} />
        </button>
      </div>
    </section>
  );
}
