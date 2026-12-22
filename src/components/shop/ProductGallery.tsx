"use client";

import { useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { Box } from "lucide-react";

const ModelViewer = dynamic(() => import("./ModelViewer"), { ssr: false });

/** Main image with thumbnails underneath; a "3D" thumbnail swaps in the model viewer. */
export default function ProductGallery({ images, name, model }: { images: string[]; name: string; model: string | null }) {
  const [active, setActive] = useState<number | "3d">(0);
  const thumb = "relative aspect-square overflow-hidden rounded-xl bg-[#e6e2de] ring-offset-2 ring-offset-ivory transition";

  return (
    <div className="lg:sticky lg:top-24 lg:self-start">
      <div className="relative aspect-[1200/1425] overflow-hidden rounded-2xl bg-[#e6e2de]">
        {active === "3d" && model ? (
          <ModelViewer src={model} title={name} />
        ) : (
          images.map((src, i) => (
            <Image
              key={src}
              src={src}
              alt={i === 0 ? name : `${name}, view ${i + 1}`}
              fill
              priority={i === 0}
              sizes="(min-width:1024px) 50vw, 100vw"
              className={`object-cover transition-opacity duration-500 ${i === active ? "opacity-100" : "opacity-0"}`}
            />
          ))
        )}
      </div>

      <div className="mt-3 grid grid-cols-5 gap-2.5">
        {images.map((src, i) => (
          <button key={src} onClick={() => setActive(i)} aria-label={`Show view ${i + 1}`} aria-pressed={active === i} className={`${thumb} ${active === i ? "ring-2 ring-ink" : "opacity-80 hover:opacity-100"}`}>
            <Image src={src} alt="" fill sizes="120px" className="object-cover" />
          </button>
        ))}
        {model && (
          <button onClick={() => setActive("3d")} aria-pressed={active === "3d"} className={`${thumb} flex flex-col items-center justify-center gap-1 text-[12px] font-bold uppercase tracking-[0.08em] text-ink ${active === "3d" ? "ring-2 ring-ink" : "hover:bg-sand-dark"}`}>
            <Box className="h-5 w-5" strokeWidth={1.8} />
            View 3D
          </button>
        )}
      </div>
    </div>
  );
}
