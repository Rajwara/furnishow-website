"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/** Soft follower cursor that grows over links/buttons and shows "View" over images. */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = dot.current!;
    gsap.set(el, { xPercent: -50, yPercent: -50, autoAlpha: 0 });
    const xTo = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3" });

    const move = (e: PointerEvent) => {
      gsap.to(el, { autoAlpha: 1, duration: 0.2, overwrite: "auto" });
      xTo(e.clientX);
      yTo(e.clientY);
      const t = e.target as HTMLElement;
      const media = t.closest("[data-cursor='view'], a [role=img], a img");
      const interactive = t.closest("a, button, input, [role=tab]");
      if (media) {
        gsap.to(el, { width: 76, height: 76, backgroundColor: "#0c0c0a", duration: 0.35 });
        label.current!.textContent = "View";
      } else if (interactive) {
        gsap.to(el, { width: 44, height: 44, backgroundColor: "rgba(184,131,79,0.25)", duration: 0.35 });
        label.current!.textContent = "";
      } else {
        gsap.to(el, { width: 10, height: 10, backgroundColor: "#0c0c0a", duration: 0.35 });
        label.current!.textContent = "";
      }
    };
    const leave = () => gsap.to(el, { autoAlpha: 0, duration: 0.2 });
    window.addEventListener("pointermove", move);
    document.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div
      ref={dot}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[90] hidden h-2.5 w-2.5 items-center justify-center rounded-full bg-ink mix-blend-normal [@media(pointer:fine)]:flex"
    >
      <span ref={label} className="text-[10px] font-semibold uppercase tracking-wider text-white" />
    </div>
  );
}
