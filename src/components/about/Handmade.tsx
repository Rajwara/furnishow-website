"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ArrowButton from "../ArrowButton";

gsap.registerPlugin(ScrollTrigger);

const WORD = "furnishow";

/**
 * About page: a huge "furnishow" with a cut-out chair standing in front of it, the mission
 * on the left and a "full collection" card on the right.
 * Motion: the letters rise in one by one, the chair lifts into place, then the word and
 * the chair drift apart slightly as you scroll.
 */
export default function Handmade() {
  const root = useRef<HTMLElement>(null);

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
    <section ref={root} id="handmade" className="relative overflow-hidden bg-cream pb-14 pt-16 md:pb-16 md:pt-20">
      <div className="container-x relative">
        {/* the word: one mask per letter so each can rise in */}
        <h2
          aria-label={WORD}
          className="hm-word select-none text-center font-heading whitespace-nowrap text-[clamp(56px,20.5vw,340px)] font-bold lowercase leading-[0.86] tracking-[-0.065em] text-ink"
        >
          {WORD.split("").map((c, i) => (
            <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.06em] align-top">
              <span className="hm-ch inline-block">{c}</span>
            </span>
          ))}
        </h2>

        <div className="relative md:min-h-[440px] lg:min-h-[520px]">
          {/* chair in front of the lower half of the word */}
          <div className="hm-chair pointer-events-none relative z-[1] mx-auto -mt-[6vw] w-[72%] max-w-[540px] md:absolute md:left-1/2 md:top-0 md:-mt-[7.5vw] md:w-[38%] md:-translate-x-1/2 xl:-mt-[110px]">
            <div className="hm-chair-inner relative aspect-[685/673] drop-shadow-[0_40px_40px_rgba(60,40,20,0.18)]">
              <Image src="/images/about/handmade-chair.webp" alt="Luma Curved Arm Chair" fill sizes="(min-width:768px) 38vw, 72vw" className="object-contain" />
            </div>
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
                <Image
                  src="/images/products/Nola-Contour-Arm-Chair.webp"
                  alt=""
                  fill
                  sizes="190px"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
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
