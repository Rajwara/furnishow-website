"use client";

import { useEffect, useRef } from "react";
import type * as THREE_NS from "three";

type Three = typeof THREE_NS;
export type SceneApi = {
  render: (t: number, pointer: { x: number; y: number }) => void;
  resize: (w: number, h: number) => void;
  dispose: () => void;
};

/**
 * Lazy-loads three.js when the container nears the viewport, renders only while
 * visible, follows the pointer and cleans up everything on unmount.
 */
export function useThreeScene(build: (THREE: Three, canvas: HTMLCanvasElement, w: number, h: number) => SceneApi) {
  const ref = useRef<HTMLDivElement>(null);
  const buildRef = useRef(build);

  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    let api: SceneApi | null = null;
    let raf = 0;
    let visible = false;
    let disposed = false;
    const pointer = { x: 0, y: 0 };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const loop = (t: number) => {
      if (!api || disposed) return;
      api.render(reduced ? 0 : t / 1000, pointer);
      if (visible && !reduced) raf = requestAnimationFrame(loop);
    };
    const start = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(loop);
    };

    const onPointer = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const ro = new ResizeObserver(() => {
      if (api) {
        api.resize(host.clientWidth, host.clientHeight);
        if (!visible || reduced) start();
      }
    });

    const io = new IntersectionObserver(
      async ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !api) {
          const THREE = await import("three");
          if (disposed) return;
          const canvas = document.createElement("canvas");
          canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";
          host.appendChild(canvas);
          api = buildRef.current(THREE, canvas, host.clientWidth, host.clientHeight);
          ro.observe(host);
          canvas.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 1200, easing: "ease-out" });
        }
        if (visible) start();
      },
      { rootMargin: "200px" },
    );
    io.observe(host);
    window.addEventListener("pointermove", onPointer, { passive: true });

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onPointer);
      api?.dispose();
      host.querySelector("canvas")?.remove();
    };
  }, []);

  return ref;
}
