"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROCESS_STEPS } from "@/lib/aboutProcess";
import SubHeading from "../SubHeading";

gsap.registerPlugin(ScrollTrigger);

/** Where each step sits on large screens: rows of [left %] inside the container (card width 26%). */
const ROWS = [[52], [33, 71], [19, 56]];
const W = 26;

/**
 * About page: the five-step process on a dark background, laid out in a staggered cascade.
 * Each step has a connector line that draws in, an image strip that wipes open and drifts,
 * then its label, title and text rising in.
 */
export default function OurProcess() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".op-head > *", { y: 40, autoAlpha: 0, duration: 1, ease: "power3.out", stagger: 0.12, scrollTrigger: { trigger: el, start: "top 75%" } });
      gsap.utils.toArray<HTMLElement>(".op-step").forEach((step) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: step, start: "top 82%" } });
        const line = step.querySelector<SVGPathElement>(".op-line");
        if (line && getComputedStyle(line).display !== "none") tl.from(line, { strokeDashoffset: 1, duration: 0.7, ease: "power2.inOut" });
        tl.from(step.querySelector(".op-dot"), { scale: 0, duration: 0.4, ease: "back.out(3)" }, "<0.2")
          .from(step.querySelector(".op-label"), { x: -14, autoAlpha: 0, duration: 0.5, ease: "power2.out" }, "<")
          .fromTo(step.querySelector(".op-img"), { clipPath: "inset(0 100% 0 0 round 14px)" }, { clipPath: "inset(0 0% 0 0 round 14px)", duration: 1.1, ease: "expo.inOut" }, "<0.1")
          .fromTo(step.querySelector(".op-img img"), { scale: 1.45 }, { scale: 1.18, duration: 1.6, ease: "expo.out" }, "<")
          .from(step.querySelectorAll(".op-title, .op-text"), { y: 24, autoAlpha: 0, duration: 0.8, ease: "power3.out", stagger: 0.1 }, "<0.5");
        // slow drift of the photo inside its strip while scrolling
        // (kept slightly zoomed so the drift never shows an edge)
        gsap.fromTo(step.querySelector(".op-img img"), { yPercent: -7 }, { yPercent: 7, ease: "none", scrollTrigger: { trigger: step, start: "top bottom", end: "bottom top", scrub: true } });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  let n = 0;
  return (
    <section ref={root} className="relative overflow-hidden bg-[#0c0b0a] py-20 text-white md:py-28">
      <div className="container-x relative">
        <div className="op-head lg:absolute lg:left-6 lg:top-0">
          <SubHeading className="!text-white">Our process</SubHeading>
          <h2 className="mt-5 font-heading text-[length:var(--heading-1)] font-bold uppercase leading-[0.95] tracking-[-0.05em]">
            How we
            <br />
            make it
          </h2>
        </div>

        <div role="list" className="mt-14 grid gap-14 sm:grid-cols-2 sm:gap-x-8 lg:mt-0 lg:block lg:space-y-6">
          {ROWS.map((row, r) => (
            <div key={r} className="contents lg:flex">
              {row.map((left, k) => {
                const i = n++;
                const s = PROCESS_STEPS[i];
                const prev = k ? row[k - 1] + W : 0;
                return (
                  <div role="listitem" key={s.title} className="op-step relative lg:shrink-0" style={{ ["--ml" as string]: `${left - prev}%`, ["--w" as string]: `${W}%` }}>
                    <div className="lg:ml-0">
                      <p className="op-label flex items-center gap-3 text-[15px] font-semibold text-tan">
                        <span className="op-dot h-2.5 w-2.5 rounded-full bg-tan" />
                        Step {String(i + 1).padStart(2, "0")}
                      </p>
                      <div className="relative mt-5">
                        {/* connector: from the image's left edge, across and down, ending in an arrow */}
                        <svg aria-hidden className="pointer-events-none absolute right-[calc(100%+12px)] top-1/2 hidden h-[110px] w-[96px] overflow-visible lg:block" viewBox="0 0 96 110" fill="none">
                          <path className="op-line" d="M96 1 H1 V104" pathLength={1} stroke="rgba(255,255,255,.35)" strokeWidth="1.2" strokeDasharray="1" />
                          <path d="M-3.5 100 L1 107 L5.5 100" stroke="rgba(255,255,255,.35)" strokeWidth="1.2" />
                        </svg>
                        <div className="op-img relative aspect-[4/1] overflow-hidden rounded-[14px] bg-white/5">
                          <Image src={s.img} alt={s.title} fill sizes="(min-width:1024px) 26vw, (min-width:640px) 50vw, 100vw" className="object-cover" style={{ objectPosition: s.pos }} />
                        </div>
                      </div>
                      <h3 className="op-title mt-8 font-heading text-[length:var(--heading-4)] font-bold uppercase tracking-[-0.03em] lg:mt-12">{s.title}</h3>
                      <p className="op-text mt-3 max-w-[300px] text-[15px] leading-[1.6] text-white/75">{s.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
