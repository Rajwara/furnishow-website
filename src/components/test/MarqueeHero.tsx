"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Poppins } from "next/font/google";
import s from "./MarqueeHero.module.css";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-poppins" });

/* List each image once; the strip repeats them for the endless loop. */
const IMAGES = [
  { src: "/images/test/marquee-1-ring-lamp.jpg", w: 536, h: 620, alt: "Lounge with a double-ring pendant light", wide: false },
  { src: "/images/test/marquee-2-gold-ring.jpg", w: 754, h: 620, alt: "Dark living room under a gold ring chandelier", wide: true },
  { src: "/images/test/marquee-3-starburst.jpg", w: 536, h: 620, alt: "Grey sofa beneath a brass starburst pendant", wide: false },
  { src: "/images/test/marquee-4-wave-lamp.jpg", w: 754, h: 620, alt: "Corner sofa under a sculptural wave pendant", wide: true },
  { src: "/images/test/marquee-5-cream-sofa.jpg", w: 648, h: 720, alt: "Cream modular sofa with a black side table", wide: false },
];

/**
 * Centered headline over an endless strip of photos. The group of images is
 * repeated as many times as the screen needs so the loop never shows a gap.
 */
export default function MarqueeHero() {
  const marqueeRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);
  const [copies, setCopies] = useState(2);

  // Work out how many copies fill the screen (re-checked on resize).
  useEffect(() => {
    const marquee = marqueeRef.current!, group = groupRef.current!;
    const fill = () => {
      const width = group.offsetWidth;
      if (!width) return;
      setCopies((c) => Math.max(c, Math.ceil(marquee.clientWidth / width) + 1));
    };
    fill();
    const ro = new ResizeObserver(fill);
    ro.observe(marquee);
    ro.observe(group);
    return () => ro.disconnect();
  }, []);

  // Keep every copy in step with the first one.
  useEffect(() => {
    const marquee = marqueeRef.current!;
    const first = groupRef.current!.getAnimations()[0];
    if (!first) return;
    marquee.querySelectorAll(`.${s.group}`).forEach((g) => {
      g.getAnimations().forEach((a) => (a.currentTime = first.currentTime));
    });
  }, [copies]);

  return (
    <section className={`${s.mh} ${poppins.variable}`}>
      <div className={s.head}>
        <p className={s.label}>
          <span className={s.dot} aria-hidden="true" />
          Home - Lighting
        </p>
        <h2 className={s.title}>Handcrafted Lighting That Shapes How Every Room Feels After Dark</h2>
      </div>

      <div ref={marqueeRef} className={s.marquee}>
        {Array.from({ length: copies }, (_, n) => (
          <div key={n} ref={n === 0 ? groupRef : undefined} className={s.group} aria-hidden={n > 0 ? true : undefined}>
            {IMAGES.map((img) => (
              <Image
                key={img.src}
                src={img.src}
                width={img.w}
                height={img.h}
                alt={n > 0 ? "" : img.alt}
                className={img.wide ? s.wide : undefined}
                sizes="(max-width:600px) 400px, (max-width:991px) 560px, 754px"
                loading="eager"
              />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
