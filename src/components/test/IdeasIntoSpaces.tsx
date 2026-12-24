"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { Geist } from "next/font/google";
import s from "./IdeasIntoSpaces.module.css";
import SubHeading from "../SubHeading";

const geist = Geist({ subsets: ["latin"], weight: "400", variable: "--font-geist" });

const TITLE = "Ideas into spaces";

const cards = [
  { src: "/images/test/ideas-1-sketching.webp", w: 325, h: 401, alt: "Designer sketching at a workbench", name: "1 - Discover Needs", time: "( 1-2 weeks)", plan: false },
  { src: "/images/test/ideas-2-plan.webp", w: 305, h: 309, alt: "Architectural floor plan with dimensions", name: "2 - Shape Concept", time: "( 2-3 weeks)", plan: true },
  { src: "/images/test/ideas-3-table.webp", w: 325, h: 401, alt: "Craftsman assembling a round wooden table", name: "3 - Refine Details", time: "( 1-2 weeks)", plan: false },
  { src: "/images/test/ideas-4-floor-plan.webp", w: 296, h: 307, alt: "Furnished two-bedroom floor plan", name: "4 - Bring to Life", time: "( 2-4 weeks)", plan: true },
];

const stats = [
  { v: "4 Steps", l: "From concept to completion" },
  { v: "20 days", l: "Average design phase" },
  { v: "100%", l: "Tailored to your space" },
];

// Heading split into words and letters; each letter gets its stagger index.
let n = 0;
const words = TITLE.split(/\s+/).map((word) => Array.from(word).map((ch) => ({ ch, i: n++ })));

/**
 * Letters rise in, the four step cards flip in (and flip back when you scroll
 * up past them), the stats settle, and the background slowly zooms as the
 * section scrolls by. Below 992px the stats become a looping strip.
 */
export default function IdeasIntoSpaces({ brand = false }: { brand?: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const section = sectionRef.current!, title = titleRef.current!, cardsEl = cardsRef.current!, statsEl = statsRef.current!, bg = bgRef.current!;
    section.classList.add(s.isAnimated);

    let queued = false;
    let frame = 0;
    function update() {
      queued = false;
      const vh = innerHeight, r = section.getBoundingClientRect();
      if (title.getBoundingClientRect().top < vh * 0.85) title.classList.add(s.isIn);
      // cards flip in, and flip back when you scroll up past them
      cardsEl.classList.toggle(s.isIn, cardsEl.getBoundingClientRect().top < vh * (innerWidth < 992 ? 0.7 : 0.45));
      if (statsEl.getBoundingClientRect().top < vh * 0.5) statsEl.classList.add(s.isIn);
      // slow background zoom while scrolling
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      bg.style.transform = `scale(${1 + p * 0.1})`;
    }
    function queue() {
      if (!queued) {
        queued = true;
        frame = requestAnimationFrame(update);
      }
    }
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    update();
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
    };
  }, []);

  return (
    <section ref={sectionRef} className={`${s.ideas} ${geist.variable} ${brand ? s.brand : ""}`}>
      <Image ref={bgRef} className={s.bg} src="/images/test/ideas-bg.webp" alt="" fill sizes="100vw" />
      <div className={s.overlay} />

      <div className={s.container}>
        {brand && (
          <SubHeading className="mb-5 !text-white">Our method</SubHeading>
        )}
        <h2 ref={titleRef} className={s.title} aria-label={TITLE}>
          {words.map((letters, wi) => (
            <span key={wi}>
              {wi > 0 && " "}
              <span className={s.word} aria-hidden="true">
                {letters.map(({ ch, i }) => (
                  <span key={i} className={s.letter} style={{ "--i": i } as React.CSSProperties}>
                    {ch}
                  </span>
                ))}
              </span>
            </span>
          ))}
        </h2>
        <div className={s.line} />

        <div ref={cardsRef} className={s.cards}>
          {cards.map((c) => (
            <article key={c.name} className={`${s.card} ${c.plan ? s.cardPlan : ""}`}>
              <Image className={c.plan ? s.plan : s.photo} src={c.src} width={c.w} height={c.h} alt={c.alt} sizes="(min-width:992px) 25vw, (min-width:600px) 50vw, 100vw" />
              <div className={s.info}>
                <span className={s.name}>{c.name}</span>
                <span className={s.time}>{c.time}</span>
              </div>
            </article>
          ))}
        </div>

        <div ref={statsRef} className={s.stats}>
          <div className={s.track}>
            {stats.map((st) => (
              <div key={st.v} className={s.stat}><b>{st.v}</b><span>{st.l}</span></div>
            ))}
          </div>
          {/* copy used only by the looping strip on tablet and mobile */}
          <div className={s.track} aria-hidden="true">
            {stats.map((st) => (
              <div key={st.v} className={s.stat}><b>{st.v}</b><span>{st.l}</span></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
