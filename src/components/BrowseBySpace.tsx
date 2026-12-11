"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Photo from "./Photo";
import { images } from "@/lib/images";

gsap.registerPlugin(ScrollTrigger, SplitText);

type Space = { n: string; name: string; desc: string; img: string; h: string };

const living: Space = { n: "01", name: "Living Room", desc: "Sofas, armchairs & statement accent pieces", img: images.spaceLiving, h: "h-[460px]" };
const bedroom: Space = { n: "02", name: "Bedroom", desc: "Beds, wardrobes & calming nightstands", img: images.spaceBedroom, h: "h-[490px]" };
const dining: Space = { n: "03", name: "Dining", desc: "Tables, chairs & elegant sideboards", img: images.spaceDining, h: "h-[276px]" };
const storage: Space = { n: "04", name: "Storage", desc: "Cabinets, shelving & smart organisers", img: images.spaceStorage, h: "h-[276px]" };
const office: Space = { n: "05", name: "Home Office", desc: "Desks, task chairs & work-ready storage", img: images.spaceOffice, h: "h-[368px]" };

/** Whole card is the hover target: photo zooms, name turns accent, underline draws. */
const SpaceCard = ({ s }: { s: Space }) => (
  <Link href="/#products" className="group block" data-cursor="view">
    <span className="relative block overflow-hidden rounded-[20px] [transform:translateZ(0)]">
      <span className={`relative block w-full max-md:max-h-[420px] ${s.h} transition-transform duration-500 ease-[cubic-bezier(.5,1,.89,1)] group-hover:scale-105`}>
        <Photo src={s.img} alt={s.name} sizes="(min-width:768px) 33vw, 100vw" />
      </span>
    </span>
    <div className="mt-5 flex items-start gap-3.5">
      <span className="mt-3.5 text-[12px] font-bold tracking-[0.04em] text-accent">{s.n}</span>
      <div className="relative flex-1 border-b border-ink/[0.09] pb-4">
        <h3 className="text-[26px] font-bold leading-[1.1] tracking-tight transition-colors duration-500 ease-[cubic-bezier(.5,1,.89,1)] group-hover:text-accent">
          {s.name}
        </h3>
        <p className="mt-2.5 text-[13px] leading-[1.2] text-muted">{s.desc}</p>
        <span className="absolute -bottom-px left-0 h-px w-0 bg-accent transition-[width] duration-500 ease-[cubic-bezier(.5,1,.89,1)] group-hover:w-full" />
      </div>
    </div>
  </Link>
);

export default function BrowseBySpace() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current!;
    const q = (sel: string) => el.querySelector(sel)!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(el.querySelectorAll(".bs-reveal"), { autoAlpha: 1 });
      return;
    }
    const ease = "power1.out";
    const start = "top 80%";
    let cancelled = false;
    const ctx = gsap.context(() => {});

    document.fonts.ready.then(() => {
      if (cancelled) return;
      ctx.add(() => {
        // Eyebrow
        gsap.fromTo(q(".bs-eyebrow"), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.85, ease, scrollTrigger: { trigger: q(".bs-eyebrow"), start } });

        // Heading: letter by letter (words kept whole so lines wrap normally)
        const title = q(".bs-title");
        const chars = SplitText.create(title, { type: "words,chars" }).chars;
        gsap.set(title, { autoAlpha: 1 });
        gsap.fromTo(chars, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.04, ease, scrollTrigger: { trigger: title, start } });

        // Intro: each visual line rises from under a mask
        const intro = q(".bs-intro");
        const lines = SplitText.create(intro, { type: "lines", mask: "lines", autoSplit: true, onSplit: (self) => self.lines }).lines;
        gsap.set(intro, { autoAlpha: 1 });
        gsap.fromTo(lines, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.3, ease, scrollTrigger: { trigger: intro, start } });

        // Columns: one trigger for all three, 0.15s apart
        const grid = q(".bs-grid");
        gsap.fromTo(grid.querySelectorAll(".bs-col"), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.85, stagger: 0.15, ease, scrollTrigger: { trigger: grid, start } });
      });
      ScrollTrigger.refresh();
    });

    return () => {
      cancelled = true;
      ctx.revert();
    };
  }, []);

  return (
    <section id="spaces" ref={root} className="bg-ivory py-[70px] md:py-[90px] lg:py-[110px]">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="bs-eyebrow bs-reveal eyebrow">
              <span className="num">02</span>
              <span className="bar" /> Categories
            </span>
            <h2 className="bs-title bs-reveal heading mt-3 text-[36px] md:text-[44px] lg:text-[52px]">Browse by Space</h2>
          </div>
          <p className="bs-intro bs-reveal max-w-[240px] text-[14px] leading-6 text-muted md:text-right">
            Carefully curated furniture for every room in your home.
          </p>
        </div>

        {/* The middle column is sticky: it stays pinned while the outer columns keep
            scrolling, until the bottom of the grid catches up with it. */}
        <div className="bs-grid mt-10 grid grid-cols-1 items-start gap-[30px] md:mt-14 md:grid-cols-2 lg:grid-cols-3">
          <div className="bs-col bs-reveal flex flex-col gap-[50px]">
            <SpaceCard s={living} />
            <SpaceCard s={storage} />
          </div>
          <div className="bs-col bs-reveal flex flex-col gap-[50px] md:sticky md:top-[5vh] lg:mt-[72px]">
            <SpaceCard s={bedroom} />
          </div>
          <div className="bs-col bs-reveal flex flex-col gap-[50px] md:col-span-2 md:grid md:grid-cols-2 md:gap-[30px] lg:col-span-1 lg:mt-[30px] lg:flex lg:gap-[50px]">
            <SpaceCard s={dining} />
            <SpaceCard s={office} />
          </div>
        </div>
      </div>
    </section>
  );
}
