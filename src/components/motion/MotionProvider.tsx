"use client";

/**
 * Site-wide motion engine.
 *
 * Server components opt in with data attributes — no client code needed:
 *   data-reveal            fade + rise when scrolled into view   (data-delay="0.2")
 *   data-stagger           children fade + rise one after another
 *   data-split             headline lines slide up from a mask
 *   data-img-reveal        image unmasks (clip-path) and settles from a zoom
 *   data-parallax="0.15"   inner image drifts against the scroll
 *   data-count             number counts up (keeps prefix/suffix: "24K+", "4.9", "98%")
 *   data-line              vertical line draws while its parent scrolls past
 *   data-magnetic          element is pulled toward the cursor (all pill buttons get this)
 *
 * Also runs Lenis smooth scrolling, synced with GSAP ScrollTrigger.
 * Everything is skipped when the visitor prefers reduced motion.
 */
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, SplitText);

const EASE = "power3.out";

function parseCount(text: string) {
  const m = text.match(/^(\D*)([\d,.]+)(.*)$/);
  if (!m) return null;
  const raw = m[2].replace(/,/g, "");
  const decimals = raw.includes(".") ? raw.split(".")[1].length : 0;
  return { prefix: m[1], value: parseFloat(raw), suffix: m[3], decimals, comma: m[2].includes(",") };
}

export function setupAnimations(root: HTMLElement) {
  // "play none none none" plays once without self-killing (once:true can corrupt
  // ScrollTrigger's list when many triggers are created mid-navigation).
  const st = (el: Element, start = "top 88%") => ({ trigger: el, start, toggleActions: "play none none none" });

  root.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
    gsap.fromTo(
      el,
      { autoAlpha: 0, y: 40 },
      { autoAlpha: 1, y: 0, duration: 1.1, ease: EASE, delay: Number(el.dataset.delay || 0), scrollTrigger: st(el) },
    );
  });

  root.querySelectorAll<HTMLElement>("[data-stagger]").forEach((el) => {
    gsap.fromTo(
      el.children,
      { autoAlpha: 0, y: 36 },
      { autoAlpha: 1, y: 0, duration: 0.9, ease: EASE, stagger: 0.09, scrollTrigger: st(el) },
    );
  });

  root.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => {
    const split = SplitText.create(el, { type: "lines", mask: "lines", linesClass: "split-line" });
    gsap.set(el, { autoAlpha: 1 });
    gsap.from(split.lines, {
      yPercent: 110,
      duration: 1.15,
      ease: "power4.out",
      stagger: 0.1,
      delay: Number(el.dataset.delay || 0),
      scrollTrigger: st(el, "top 92%"),
    });
  });

  root.querySelectorAll<HTMLElement>("[data-img-reveal]").forEach((el) => {
    const inner = el.querySelector("img, [role=img]");
    const tl = gsap.timeline({ scrollTrigger: st(el, "top 90%") });
    tl.fromTo(
      el,
      { clipPath: "inset(12% 8% 12% 8% round 24px)", autoAlpha: 0 },
      { clipPath: "inset(0% 0% 0% 0% round 0px)", autoAlpha: 1, duration: 1.4, ease: "expo.out" },
    );
    if (inner) tl.fromTo(inner, { scale: 1.25 }, { scale: 1, duration: 1.8, ease: "expo.out" }, 0);
  });

  root.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
    const amount = Number(el.dataset.parallax || 0.12) * 100;
    const inner = el.querySelector("img, [role=img]") ?? el;
    gsap.set(inner, { scale: 1 + amount / 100 });
    gsap.fromTo(
      inner,
      { yPercent: -amount / 2 },
      { yPercent: amount / 2, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
    );
  });

  root.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
    const c = parseCount(el.textContent?.trim() || "");
    if (!c) return;
    const obj = { v: 0 };
    const render = () => {
      const n = obj.v.toFixed(c.decimals);
      el.textContent = c.prefix + (c.comma ? Number(n).toLocaleString("en-US") : n) + c.suffix;
    };
    gsap.to(obj, { v: c.value, duration: 2, ease: "power2.out", onUpdate: render, scrollTrigger: st(el, "top 95%") });
    render();
  });

  // Lines that draw as you scroll through their parent
  root.querySelectorAll<HTMLElement>("[data-line]").forEach((el) => {
    gsap.fromTo(
      el,
      { scaleY: 0 },
      { scaleY: 1, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top 70%", end: "bottom 60%", scrub: 0.5 } },
    );
  });

  // Magnetic hover (pointer devices only)
  const cleanups: (() => void)[] = [];
  if (window.matchMedia("(pointer: fine)").matches) {
    root.querySelectorAll<HTMLElement>("[data-magnetic], a.rounded-full, button.rounded-full").forEach((el) => {
      const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - (r.left + r.width / 2)) * 0.25);
        yTo((e.clientY - (r.top + r.height / 2)) * 0.35);
      };
      const leave = () => {
        xTo(0);
        yTo(0);
      };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      cleanups.push(() => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      });
    });
  }
  return () => cleanups.forEach((f) => f());
}

/** Shared Lenis instance so page transitions can reset scroll. */
export const lenisStore: { current: Lenis | null } = { current: null };

/**
 * Animates everything tagged inside `root`. Called by PageTransition (the
 * route template) — its effect runs only after the page has hydrated, so
 * GSAP never touches DOM that React is about to replace.
 */
export function startPageAnimations(root: HTMLElement) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.documentElement.classList.remove("motion");
    return () => {};
  }
  if (!window.location.hash) lenisStore.current?.scrollTo(0, { immediate: true });
  let cleanupHover = () => {};
  let cancelled = false;
  const ctx = gsap.context(() => {});
  document.fonts.ready.then(() => {
    if (cancelled) return;
    ctx.add(() => {
      cleanupHover = setupAnimations(root);
    });
    ScrollTrigger.refresh();
    // Arriving with a #section in the address (e.g. /about#process from the menu):
    // jump there once the layout has settled.
    const target = window.location.hash ? document.getElementById(decodeURIComponent(window.location.hash.slice(1))) : null;
    if (target) {
      if (lenisStore.current) lenisStore.current.scrollTo(target, { offset: -80, immediate: true, force: true });
      else target.scrollIntoView();
    }
  });
  return () => {
    cancelled = true;
    cleanupHover();
    ctx.revert();
  };
}

export default function MotionProvider({ children }: { children: React.ReactNode }) {

  // Smooth scrolling — created once for the whole session.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.15, anchors: { offset: -80 }, autoRaf: false });
    lenisStore.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisStore.current = null;
    };
  }, []);

  return <>{children}</>;
}
