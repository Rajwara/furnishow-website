"use client";

import { useEffect, useState } from "react";
import { Check, Home, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { Eyebrow } from "../SectionHeading";

const promises = [
  { icon: ShieldCheck, title: "10-Year Warranty", text: "Backed by our craftsmen — no questions on structural faults." },
  { icon: Truck, title: "Free White-Glove", text: "Delivered, assembled and placed in your home at no cost." },
  { icon: RotateCcw, title: "30-Day Easy Returns", text: "Changed your mind? Return it within 30 days, hassle-free." },
  { icon: Home, title: "Sustainable Materials", text: "Responsibly sourced timber and low-impact finishes, always." },
];

export default function Promise() {
  const [active, setActive] = useState(promises.length - 1);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setActive((a) => (a + 1) % promises.length), 2600);
    return () => clearInterval(id);
  }, [paused]);
  return (
    <section className="bg-ivory pb-24">
      <div className="container-x text-center">
        <Eyebrow num="05">Our Promise</Eyebrow>
        <h2 data-split className="heading mt-4 text-3xl sm:text-4xl">Buy Once, Keep for Life.</h2>
        <p className="mx-auto mt-4 max-w-md text-[12px] leading-relaxed text-muted">
          Every piece is made to outlast trends — and we stand behind it long after it reaches your door.
        </p>

        <ul onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)} data-stagger className="mx-auto mt-14 grid max-w-3xl grid-cols-2 gap-8 sm:grid-cols-4">
          {promises.map((p, i) => {
            const on = i === active;
            return (
              <li key={p.title}>
                <button
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className="group flex w-full flex-col items-center"
                  aria-pressed={on}
                >
                  <span
                    className={`relative grid place-items-center rounded-full transition-all duration-300 ${
                      on ? "h-20 w-20 bg-sand-light ring-8 ring-sand/70" : "h-14 w-14 bg-sand/70 ring-4 ring-sand/40"
                    }`}
                  >
                    <p.icon className={`transition-all ${on ? "h-6 w-6 text-accent" : "h-5 w-5 text-muted"}`} strokeWidth={1.6} />
                    {on && (
                      <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-accent text-white">
                        <Check className="h-3 w-3" />
                      </span>
                    )}
                  </span>
                  <span className={`mt-5 text-[13px] font-semibold transition-colors ${on ? "text-ink" : "text-ink/60"}`}>{p.title}</span>
                  <span className={`mt-1.5 max-w-[170px] text-[11px] leading-relaxed transition-opacity ${on ? "text-muted opacity-100" : "text-muted opacity-60"}`}>
                    {p.text}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
