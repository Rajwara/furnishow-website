"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Photo from "../Photo";
import { revealHeading, runAfterFonts } from "./headingReveal";
import { aboutImages } from "@/lib/images";

const steps = [
  { n: "01", label: "Design & Source", title: "It starts with a sketch.", text: "Every collection begins on paper, then we choose sustainably harvested timber and premium textiles for how they age, feel and last.", chips: ["Sustainable timber", "Premium textiles"], img: aboutImages.step1, alt: "Floor lamp and side table" },
  { n: "02", label: "Handcraft & Finish", title: "Built and finished by hand.", text: "Our makers cut, join and hand-finish every piece in small batches — and nothing leaves before passing a 40-point quality check.", chips: ["40-point check", "14-day lead time"], img: aboutImages.step2, alt: "Leather chair in the studio" },
  { n: "03", label: "White-Glove Delivery", title: "Delivered & placed for you.", text: "Our own team delivers, assembles and places every order exactly where you want it, then takes the packaging away with them.", chips: ["Free delivery", "In-home assembly"], img: aboutImages.step3, alt: "Blue armchair with cushion" },
];

/**
 * Sticky stacked rows: each row pins 20vh from the top and the next slides
 * over it. As a row gets covered, its image and text card split apart and
 * tilt back (desktop only).
 */
export default function Process() {
  const root = useRef<HTMLElement>(null);

  useEffect(
    () =>
      runAfterFonts(() => {
        const el = root.current!;
        revealHeading(el);

        gsap.matchMedia().add("(min-width: 992px)", () => {
          const $ = (s: string) => el.querySelector(s);
          gsap.timeline({
            scrollTrigger: { trigger: $(".proc-in"), start: "20% bottom", end: "60% top", scrub: 0.8 },
          })
            .to($(".flow-img.is-1"), { x: -80, y: -80, rotationX: -8, ease: "none", duration: 0.4 }, 0.21)
            .to($(".flow-txt.is-1"), { x: 80, y: -80, rotationX: 8, ease: "none", duration: 0.4 }, 0.21)
            .to($(".flow-txt.is-2"), { x: -40, y: -40, rotationX: -8, ease: "none", duration: 0.4 }, 0.61)
            .to($(".flow-img.is-2"), { x: 40, y: -40, rotationX: 8, ease: "none", duration: 0.4 }, 0.61);
        });
      }),
    [],
  );

  return (
    <section id="process" ref={root} className="bg-ivory pb-40 pt-[60px]">
      <div className="container-x">
        <div className="mx-auto mb-20 max-w-[720px] text-center">
          <span className="rv-fade eyebrow">
            <span className="num">06</span>
            <span className="bar" /> How It&rsquo;s Made
          </span>
          <h2 className="rv-letters t-h2 mt-4 text-ink">Every Piece, Made by Hand.</h2>
          <p className="rv-lines t-body mx-auto mt-5 max-w-[560px]">
            A slower, more considered way of making furniture — from the first sketch to your front door.
          </p>
        </div>

        <div className="proc-in flex flex-col gap-[60px]">
          {steps.map((s, i) => {
            const flip = i === 1; // row 2: text left, image right
            const cls = i < 2 ? ` is-${i + 1}` : ""; // last row has no exit animation
            const image = (
              <div className={`flow-img${cls} relative h-[360px] origin-top-left overflow-hidden rounded-[22px] bg-[#3a2f27] lg:h-auto`}>
                <Photo src={s.img} alt={s.alt} sizes="(min-width:992px) 50vw, 100vw" />
                <span className="absolute left-[18px] top-[18px] flex items-center gap-2 rounded-full bg-ivory px-3.5 py-[7px] text-[12px] font-semibold leading-[1.2] tracking-[0.02em] text-ink">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" /> Step {s.n}
                </span>
              </div>
            );
            const text = (
              <div className={`flow-txt${cls} relative flex flex-col justify-center rounded-3xl border border-line bg-sand p-8 sm:p-[50px]`}>
                <div className="mb-6 flex items-center gap-4">
                  <span className="text-[52px] font-bold leading-[1.5] tracking-[-0.05em] text-tan">{s.n}</span>
                  <span className="h-px w-[60px] bg-ink/15" />
                  <span className="text-[12px] font-semibold uppercase leading-[1.5] tracking-[0.12em] text-ink">{s.label}</span>
                </div>
                <h3 className="mb-[18px] font-heading text-[30px] font-bold leading-[1.2] tracking-[-0.05em] text-ink lg:text-[38px]">{s.title}</h3>
                <p className="max-w-[460px] text-[16px] leading-[1.5] text-body">{s.text}</p>
                <div className="mt-6 flex flex-wrap gap-2.5 border-t border-ink/10 pt-6">
                  {s.chips.map((c) => (
                    <span key={c} className="rounded-full border border-line bg-ivory px-4 py-2 text-[13px] font-medium leading-[1.2] text-ink">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            );
            return (
              <div key={s.n} className="flow-row relative grid gap-6 lg:sticky lg:top-[20vh] lg:h-[550px] lg:grid-cols-2 lg:gap-16">
                {flip ? (
                  <>
                    {text}
                    {image}
                  </>
                ) : (
                  <>
                    {image}
                    {text}
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
