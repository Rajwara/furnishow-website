"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Words fade from muted to full colour as the block scrolls through the
 * viewport — the "reading" effect used on the about page headings.
 */
export default function RevealText({
  text,
  className = "",
  as: Tag = "h2",
  muted = "text-ink/25",
}: {
  text: string;
  className?: string;
  as?: "h2" | "p";
  muted?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onScroll = () => {
      if (reduced) return setProgress(1);
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the block's top hits 85% of viewport, 1 when it reaches 35%.
      const p = (vh * 0.85 - r.top) / (vh * 0.5);
      setProgress(Math.min(1, Math.max(0, p)));
    };
    const frame = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const lit = Math.round(progress * words.length);
  return (
    <Tag ref={ref as never} className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden className={`transition-colors duration-300 ${i < lit ? "" : muted}`}>
          {w}{" "}
        </span>
      ))}
    </Tag>
  );
}
