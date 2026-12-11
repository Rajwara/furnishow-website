"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Check, Home, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { revealHeading, runAfterFonts } from "./headingReveal";

const promises = [
  { icon: ShieldCheck, title: "10-Year Warranty", text: "Craftsmanship guaranteed on every single piece." },
  { icon: Truck, title: "Free White-Glove Delivery", text: "Delivered, assembled and placed in your home." },
  { icon: RotateCcw, title: "30-Day Easy Returns", text: "Changed your mind? Send it back, hassle-free." },
  { icon: Home, title: "Sustainable Materials", text: "Responsibly sourced timber and low-impact finishes." },
];

/** Where each seal starts: stacked and shrunk behind the first one. */
const FROM = [
  { scale: 0.5, x: "0%" },
  { scale: 0.6, x: "-105%" },
  { scale: 0.7, x: "-210%" },
  { scale: 0.8, x: "-310%" },
];

export default function Promise() {
  const root = useRef<HTMLElement>(null);

  useEffect(
    () =>
      runAfterFonts(() => {
        const el = root.current!;
        revealHeading(el);

        // Desktop: seals fan out from behind the first as the row scrolls through.
        gsap.matchMedia().add("(min-width: 992px)", () => {
          const seals = gsap.utils.toArray<HTMLElement>(el.querySelectorAll(".seal"));
          const tl = gsap.timeline({
            scrollTrigger: { trigger: el.querySelector(".seals"), start: "10% bottom", end: "bottom 50%", scrub: 0.8 },
          });
          seals.forEach((s, i) => {
            tl.fromTo(s, FROM[i] ?? FROM[FROM.length - 1], { scale: 1, x: "0%", ease: "none", duration: 1 }, 0);
          });
        });
      }),
    [],
  );

  return (
    <section ref={root} className="bg-ivory pb-[130px] pt-[110px]">
      <div className="container-x">
        <div className="mx-auto mb-20 max-w-[720px] text-center">
          <span className="rv-fade eyebrow">
            <span className="num">05</span>
            <span className="bar" /> Our Promise
          </span>
          <h2 className="rv-letters heading mt-4 text-[38px] sm:text-5xl lg:text-[56px]">Buy Once, Keep for Life.</h2>
          <p className="rv-lines mx-auto mt-5 max-w-[560px] text-[15px] leading-relaxed text-muted">
            Built slowly, by hand, from honest materials — so every piece earns its place in your home for decades.
          </p>
        </div>

        <div className="seals grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4 lg:gap-y-0">
          {promises.map((p) => (
            <div key={p.title} className="seal relative flex flex-col items-center bg-ivory px-4 pb-6 pt-2.5 text-center will-change-transform">
              <div className="relative mb-6 grid h-[116px] w-[116px] place-items-center rounded-full border border-dashed border-ink/20">
                <div className="grid h-[86px] w-[86px] place-items-center rounded-full border border-line bg-sand text-accent">
                  <p.icon className="h-[22px] w-[22px]" strokeWidth={1.6} />
                </div>
                <span className="absolute right-1.5 top-0.5 grid h-[22px] w-[22px] place-items-center rounded-full bg-accent text-white">
                  <Check className="h-2.5 w-2.5" strokeWidth={3} />
                </span>
              </div>
              <h3 className="mb-2.5 text-[17px] font-semibold tracking-tight">{p.title}</h3>
              <p className="max-w-[220px] text-[13px] leading-normal text-muted">{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
