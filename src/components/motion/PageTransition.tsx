"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/** Curtain wipe + content fade each time a route mounts (used by app/template.tsx). */
export default function PageTransition({ children }: { children: React.ReactNode }) {
  const curtain = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(curtain.current, { display: "none" });
      return;
    }
    const tl = gsap.timeline();
    tl.fromTo(curtain.current, { yPercent: 0 }, { yPercent: -100, duration: 1, ease: "expo.inOut", delay: 0.05 })
      .fromTo(content.current, { y: 60, autoAlpha: 0.4 }, { y: 0, autoAlpha: 1, duration: 1.1, ease: "expo.out", clearProps: "transform" }, "-=0.6")
      .set(curtain.current, { display: "none" });
    return () => {
      tl.kill();
    };
  }, []);

  return (
    <>
      <div
        ref={curtain}
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center bg-ink motion-reduce:hidden"
      >
        <span className="text-sm font-semibold tracking-[0.4em] text-white/80">FURNISHOW</span>
      </div>
      <div ref={content}>{children}</div>
    </>
  );
}
