"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ArrowButton from "../ArrowButton";
import { ABOUT_BANNER, ABOUT_BANNER_SECONDS } from "@/lib/aboutBanner";

gsap.registerPlugin(ScrollTrigger);

const WORD = "furnishow";
const ITEMS = ABOUT_BANNER;
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * About page banner: a huge "furnishow" with six products taking turns in front of it, a cut-out chair standing in front of it, the mission
 * on the left and a "full collection" card on the right.
 * Motion: the letters rise in one by one, the chair lifts into place, then the word and
 * the chair drift apart slightly as you scroll.
 */
export default function Handmade() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const next = (active + 1) % ITEMS.length;

  // the next product comes in every few seconds (paused while hovered)
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % ITEMS.length), ABOUT_BANNER_SECONDS * 1000);
    return () => clearTimeout(t);
  }, [active, paused]);

  useEffect(() => {
    const el = root.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const start = { trigger: el, start: "top 75%" };
      gsap.from(".hm-ch", { yPercent: 110, duration: 1.1, ease: "power4.out", stagger: 0.05, scrollTrigger: start });
      gsap.from(".hm-chair", { y: 120, scale: 0.92, autoAlpha: 0, duration: 1.4, ease: "expo.out", delay: 0.35, scrollTrigger: start });
      gsap.from(".hm-side", { y: 24, autoAlpha: 0, duration: 0.9, ease: "power2.out", delay: 0.7, stagger: 0.12, scrollTrigger: start });
      // gentle parallax while the section passes
      const scrub = { trigger: el, start: "top bottom", end: "bottom top", scrub: true };
      gsap.to(".hm-word", { yPercent: 12, ease: "none", scrollTrigger: scrub });
      gsap.fromTo(".hm-chair-inner", { yPercent: 6 }, { yPercent: -6, ease: "none", scrollTrigger: scrub });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="handmade" className="relative flex flex-col overflow-hidden bg-cream pb-10 pt-10 md:min-h-[calc(100svh-100px)] md:pb-10 md:pt-10">
      <div className="container-x relative flex flex-1 flex-col">
        {/* the word: one mask per letter so each can rise in */}
        <h1
          aria-label="Furnishow"
          className="hm-word select-none text-center font-heading whitespace-nowrap text-[clamp(56px,20.5vw,340px)] font-bold lowercase leading-[0.86] tracking-[-0.065em] text-ink"
        >
          {WORD.split("").map((c, i) => (
            <span key={i} aria-hidden className="inline-block pb-[0.06em] align-top [clip-path:inset(-0.1em_-0.25em_0_-0.25em)]">
              <span className="hm-ch inline-block">{c}</span>
            </span>
          ))}
        </h1>

        <div className="relative md:min-h-[420px] md:flex-1 lg:min-h-[440px]">
          {/* chair in front of the lower half of the word */}
          <div className="hm-chair pointer-events-none relative z-[1] mx-auto -mt-[6vw] w-[72%] max-w-[540px] md:absolute md:left-1/2 md:top-0 md:-mt-[7.5vw] md:w-[34%] md:-translate-x-1/2 xl:-mt-[110px]">
            <div
              className="hm-chair-inner pointer-events-auto relative aspect-[685/673] drop-shadow-[0_40px_40px_rgba(60,40,20,0.18)]"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              {ITEMS.map((it, i) => (
                <Image
                  key={it.img}
                  src={it.img}
                  alt={i === active ? `Furnishow ${it.label.toLowerCase()}` : ""}
                  aria-hidden={i !== active}
                  fill
                  priority={i < 2}
                  sizes="(min-width:768px) 38vw, 72vw"
                  style={{ scale: String((it.scale ?? 1) * (i === active ? 1 : 0.94)), transformOrigin: "50% 100%" }}
                  className={`object-contain object-bottom transition-[opacity,translate,scale] duration-[900ms] ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none ${
                    i === active ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
                  }`}
                />
              ))}
            </div>
            {/* which product is in front, linking to it */}
            <Link
              href={ITEMS[active].href}
              className="pointer-events-auto relative mx-auto mt-4 flex w-max max-w-full items-center gap-2 text-[13px] font-medium text-ink-2 hover:text-accent"
              aria-live="polite"
            >
              <span className="text-body">
                {pad(active + 1)} / {pad(ITEMS.length)}
              </span>
              <span className="h-px w-5 bg-ink/30" />
              Shop {ITEMS[active].label} →
            </Link>
          </div>

          <div className="relative z-[2] mt-8 flex flex-col gap-8 md:absolute md:inset-x-0 md:bottom-0 md:mt-0 md:flex-row md:items-end md:justify-between">
            <div className="hm-side max-w-[300px]">
              <p className="text-[14px] leading-[1.55] text-ink-2">
                Our mission is to make furniture worth keeping: handcrafted from solid wood and natural fabrics, built slowly
                in our own studio, and finished with a touch of modern design.
              </p>
              <ArrowButton href="/shop" className="mt-5">
                Explore
              </ArrowButton>
            </div>

            <Link href="/shop" className="hm-side group block w-[150px] self-start md:w-[190px] md:self-auto" aria-label="See the full collection">
              <span className="relative block aspect-square overflow-hidden rounded-[22px] border-4 border-white bg-[#e4deda] shadow-[0_20px_40px_-24px_rgba(12,11,10,.45)]">
                {ITEMS.map((it, i) => (
                  <Image
                    key={it.img}
                    src={it.img}
                    alt=""
                    fill
                    sizes="190px"
                    className={`object-contain p-5 transition-[opacity,scale] duration-700 group-hover:scale-110 ${i === next ? "opacity-100" : "opacity-0"}`}
                  />
                ))}
              </span>
              <span className="mt-2.5 flex items-center justify-center rounded-full bg-ink px-4 py-2.5 text-[14px] font-medium text-white transition-colors group-hover:bg-accent">
                Full collection
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
