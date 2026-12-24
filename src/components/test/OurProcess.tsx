"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { Sora } from "next/font/google";
import s from "./OurProcess.module.css";
import SubHeading from "../SubHeading";

const sora = Sora({ subsets: ["latin"], weight: "600", variable: "--font-sora" });

type Step = { n: string; title: string; text: string; img: string; alt: string; pos?: string };
/** Optional photos to use instead of the default ones, in step order (pos = which part shows in the strip). */
export type ProcessImage = { src: string; alt: string; pos?: string };

/* Images: wide strips work best (the box is 95px tall, 150px on tablet/phone). */
const top: Step[] = [
  { n: "01", title: "Discovery", text: "We start by understanding your style, needs, and vision for the space.", img: "/images/test/process-1-sideboard.webp", alt: "White sideboard beside a grey armchair" },
];
const middle: Step[] = [
  { n: "02", title: "Concept Design", text: "Our team creates mood boards and design ideas that capture your aesthetic.", img: "/images/test/process-2-tube-lamp.webp", alt: "Glowing glass tube lamp beside dried branches" },
  { n: "03", title: "Planning", text: "Every detail is refined — from layout to materials — for perfect balance and function.", img: "/images/test/process-3-orange-lamp.webp", alt: "Orange glazed table lamp with a lit shade" },
];
const bottom: Step[] = [
  { n: "04", title: "Execution", text: "We bring the design to life with precision, care, and expert craftsmanship.", img: "/images/test/process-4-cream-sofa.webp", alt: "Cream sofa and pebble table lamp against oak panelling" },
  { n: "05", title: "Final Touch", text: "A complete review and styling ensure your space feels truly finished and personal.", img: "/images/test/process-5-bench.webp", alt: "Low bench beneath a round mirror in a concrete room" },
];

function StepCard({ step, arrow, arrowImg }: { step: Step; arrow: boolean; arrowImg?: string }) {
  return (
    <article className={s.step}>
      {arrow &&
        (arrowImg ? (
          <span className={`${s.arrow} ${s.arrowImg}`} style={{ backgroundImage: `url(${arrowImg})` }} aria-hidden="true" />
        ) : (
          <span className={s.arrow} aria-hidden="true" />
        ))}
      <div className={s.body}>
        <p className={s.label}>Step {step.n}</p>
        <div className={s.media}>
          <Image src={step.img} alt={step.alt} style={step.pos ? { objectPosition: step.pos } : undefined} fill sizes="(max-width:600px) 100vw, (max-width:1080px) 50vw, 380px" />
        </div>
        <h3>{step.title}</h3>
        <p>{step.text}</p>
      </div>
    </article>
  );
}

/**
 * Five steps laid out as a staircase joined by elbow arrows. As each row
 * scrolls into view it fades in and the whole column slides up into place.
 */
/** `images` and `arrowImg` (a transparent arrow image) are optional; without them the defaults are used. */
export default function OurProcess({ images, arrowImg, brand = false }: { images?: ProcessImage[]; arrowImg?: string; brand?: boolean }) {
  const use = (st: Step): Step => {
    const im = images?.[Number(st.n) - 1];
    return im ? { ...st, img: im.src, alt: im.alt, pos: im.pos } : st;
  };
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current!;
    const steps = section.querySelector(`.${s.steps}`)!;
    section.classList.add(s.ready);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          steps.classList.add(s.visible);
          entry.target.classList.add(s.visible);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.15 },
    );
    section.querySelectorAll(`.${s.row}`).forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className={`${s.section} ${sora.variable} ${brand ? s.brand : ""}`}>
      <div className={s.container}>
        <header className={s.heading}>
          {brand ? (
            <SubHeading className="!text-white">Our process</SubHeading>
          ) : (
            <p className={s.eyebrow}>
              <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M12 7 4 16l8 9 8-9zM20 7l-8 9 8 9 8-9z" />
              </svg>
              Our Process
            </p>
          )}
          <h2>Our Design</h2>
        </header>

        <div className={s.steps}>
          <div className={`${s.row} ${s.rowTop}`}>
            {top.map((st) => <StepCard key={st.n} step={use(st)} arrow arrowImg={arrowImg} />)}
          </div>
          <div className={`${s.row} ${s.rowMiddle}`}>
            {middle.map((st) => <StepCard key={st.n} step={use(st)} arrow arrowImg={arrowImg} />)}
          </div>
          <div className={`${s.row} ${s.rowBottom}`}>
            {bottom.map((st) => <StepCard key={st.n} step={use(st)} arrow={false} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
