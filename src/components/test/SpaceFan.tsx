"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import SubHeading from "../SubHeading";

/** Room scenes in the fan. Swap `img` for your AI room images (docs/image-prompts.md). */
const SPACES = [
  { title: "Living room", sub: "Deep sofas and solid oak tables", tags: ["sofas", "tables", "rugs"], img: "/images/space-living.webp", href: "/shop?category=sofas" },
  { title: "Dining room", sub: "Tables made for long dinners", tags: ["tables", "chairs"], img: "/images/space-dining.webp", href: "/shop?category=tables" },
  { title: "Bedroom", sub: "Calm, low and made to last", tags: ["beds", "storage"], img: "/images/space-bedroom.webp", href: "/shop?category=beds" },
  { title: "Reading corner", sub: "One chair, one lamp, one hour", tags: ["arm chairs", "ottomans"], img: "/images/about-yellow-chair.webp", href: "/shop?category=arm-chairs" },
  { title: "Home office", sub: "Quiet desks and honest wood", tags: ["tables", "storage"], img: "/images/space-office.webp", href: "/shop?category=tables" },
  { title: "Storage wall", sub: "Sideboards with soft-close doors", tags: ["storage", "oak"], img: "/images/space-storage.webp", href: "/shop?category=storage" },
  { title: "Lounge", sub: "Sculpted pieces in warm fabrics", tags: ["sofas", "arm chairs"], img: "/images/about-hero.webp", href: "/shop" },
];
const N = SPACES.length;
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Test page: "Create your space with us". A fan of tall room cards with the active one in the
 * middle (biggest, with an enquiry field), smaller cards stepping back on both sides.
 * Click a side card, use the arrows or swipe to bring it to the front. It also advances by
 * itself every 5 seconds until the visitor interacts.
 */
export default function SpaceFan() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const touch = useRef(0);
  const router = useRouter();

  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => setActive((a) => (a + 1) % N), 5000);
    return () => clearInterval(t);
  }, [auto]);

  const go = (i: number) => {
    setAuto(false);
    setActive(((i % N) + N) % N);
  };

  return (
    <section className="relative overflow-hidden bg-cream py-20 md:py-28">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SubHeading>Design service</SubHeading>
            <h2 className="mt-4 font-heading text-[length:var(--heading-2)] font-bold uppercase leading-[1] tracking-[-0.05em]">
              Create your space
              <br />
              <span className="text-accent">with us</span>
            </h2>
          </div>
          <div className="flex gap-2" aria-label="Rooms">
            {["Comfort", "Rooms", "Made to order"].map((t) => (
              <span key={t} className="rounded-full border border-ink/20 px-3.5 py-1.5 text-[12px] font-medium uppercase tracking-[0.04em]">
                {t}
              </span>
            ))}
          </div>
        </div>

        <div
          className="relative mt-12 h-[clamp(440px,48vw,620px)] select-none"
          onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - touch.current;
            if (Math.abs(dx) > 40) go(active + (dx < 0 ? 1 : -1));
          }}
        >
          {SPACES.map((s, i) => {
            let d = i - active;
            if (d > N / 2) d -= N;
            if (d < -N / 2) d += N;
            const ad = Math.abs(d);
            const on = d === 0;
            return (
              <article
                key={s.title}
                aria-hidden={!on}
                onClick={() => !on && go(i)}
                className={`absolute left-1/2 top-1/2 h-full w-[min(78vw,400px)] overflow-hidden rounded-[26px] bg-ink shadow-[0_30px_60px_-30px_rgba(12,11,10,.5)] transition-[transform,opacity,filter] duration-700 ease-[cubic-bezier(.2,.8,.2,1)] ${on ? "" : "cursor-pointer"}`}
                style={{
                  transform: `translate(-50%,-50%) translateX(${d * 74}%) scale(${1 - ad * 0.14})`,
                  zIndex: 10 - ad,
                  opacity: ad > 2 ? 0 : 1,
                  filter: on ? "none" : `brightness(${1 - ad * 0.12})`,
                  pointerEvents: ad > 2 ? "none" : undefined,
                }}
              >
                <Image src={s.img} alt={on ? s.title : ""} fill sizes="400px" className={`object-cover transition-transform duration-[1.4s] ${on ? "scale-100" : "scale-110"}`} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/20" />
                <span className="absolute right-5 top-5 text-[13px] font-medium text-white/85">
                  {pad(i + 1)}/{pad(N)}
                </span>
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <h3 className="font-heading text-[clamp(24px,2.6vw,34px)] font-bold uppercase leading-[1] tracking-[-0.04em]">{s.title}</h3>
                  <p className="mt-1.5 text-[13px] text-white/80">{s.sub}</p>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {s.tags.map((t) => (
                      <li key={t} className="rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-medium text-ink">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <div className={`grid transition-[grid-template-rows,opacity] duration-500 ${on ? "mt-4 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                    <form
                      className="flex min-h-0 items-center gap-1 overflow-hidden rounded-full bg-white/15 p-1 pl-4 backdrop-blur-md"
                      onSubmit={(e) => {
                        e.preventDefault();
                        const email = new FormData(e.currentTarget).get("email");
                        router.push(`/contact-2?room=${encodeURIComponent(s.title)}&email=${encodeURIComponent(String(email))}`);
                      }}
                    >
                      <input name="email" type="email" required tabIndex={on ? 0 : -1} placeholder="Enter your e-mail" className="min-w-0 flex-1 bg-transparent text-[13px] text-white outline-none placeholder:text-white/70" />
                      <button tabIndex={on ? 0 : -1} className="rounded-full bg-white px-4 py-2 text-[12px] font-semibold text-ink transition-colors hover:bg-accent hover:text-white">
                        Contact us →
                      </button>
                    </form>
                  </div>
                  <Link href={s.href} tabIndex={on ? 0 : -1} className={`mt-3 inline-block text-[12px] font-medium underline underline-offset-4 transition-opacity ${on ? "opacity-90" : "pointer-events-none opacity-0"}`}>
                    Shop this room
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <button aria-label="Previous room" onClick={() => go(active - 1)} className="grid h-12 w-12 place-items-center rounded-full border border-ink/20 transition-colors hover:bg-ink hover:text-white">
              ←
            </button>
            <button aria-label="Next room" onClick={() => go(active + 1)} className="grid h-12 w-12 place-items-center rounded-full border border-ink/20 transition-colors hover:bg-ink hover:text-white">
              →
            </button>
            <span className="ml-2 text-[13px] text-body" aria-live="polite">
              {pad(active + 1)} / {pad(N)} · {SPACES[active].title}
            </span>
          </div>
          <p className="max-w-[340px] text-[14px] leading-[1.5] text-body">
            <strong className="font-heading text-[22px] font-bold italic text-ink">24,000+</strong> customers love the results and have created the
            room they always wanted with Furnishow.
          </p>
        </div>
      </div>
    </section>
  );
}
