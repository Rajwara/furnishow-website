import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * Centered section heading reveal, played once at "top 80%":
 *   .rv-fade     eyebrow fades up 16px
 *   .rv-letters  heading splits into letters (kept inside words), 0.04s apart
 *   .rv-lines    summary splits into lines, 0.3s apart
 * Call inside a gsap.context so everything reverts on unmount.
 */
export function revealHeading(root: Element) {
  const once = (el: Element) => ({ trigger: el, start: "top 80%", toggleActions: "play none none none" });
  const ease = "power1.out";

  root.querySelectorAll(".rv-fade").forEach((el) => {
    gsap.fromTo(el, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.9, ease, scrollTrigger: once(el) });
  });
  root.querySelectorAll(".rv-letters").forEach((el) => {
    const split = SplitText.create(el, { type: "words,chars" });
    gsap.set(el, { autoAlpha: 1 });
    gsap.fromTo(split.chars, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.9, ease, stagger: 0.04, scrollTrigger: once(el) });
  });
  root.querySelectorAll(".rv-lines").forEach((el) => {
    const split = SplitText.create(el, { type: "lines" });
    gsap.set(el, { autoAlpha: 1 });
    gsap.fromTo(split.lines, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.6, ease, stagger: 0.3, scrollTrigger: once(el) });
  });
}

/** Runs `setup` after web fonts load (so splits measure final text), inside a revertible context. */
export function runAfterFonts(setup: () => void) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelectorAll(".rv-fade, .rv-letters, .rv-lines").forEach((el) => ((el as HTMLElement).style.visibility = "visible"));
    return () => {};
  }
  let cancelled = false;
  const ctx = gsap.context(() => {});
  document.fonts.ready.then(() => {
    if (cancelled) return;
    ctx.add(setup);
    ScrollTrigger.refresh();
  });
  return () => {
    cancelled = true;
    ctx.revert();
  };
}
