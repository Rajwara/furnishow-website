import Image from "next/image";
import { ImageIcon } from "lucide-react";

type Props = {
  /** Path inside /public, e.g. "/images/hero.jpg". Leave empty to show a placeholder. */
  src?: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

/**
 * Fills its (relatively positioned) parent. Shows a warm placeholder until a
 * real image path is set in src/lib/images.ts.
 */
export default function Photo({ src, alt, className = "", sizes = "100vw", priority }: Props) {
  if (src) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={`bg-[#e9dccb] object-cover ${className}`}
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={alt}
      className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#e9dccb] via-[#d9c4a8] to-[#c3a483] ${className}`}
    >
      <div className="flex w-full flex-col items-center gap-1 text-[#8a6c4d]/70">
        <ImageIcon className="h-6 w-6" strokeWidth={1.5} />
        <span className="line-clamp-1 px-3 text-center text-[10px] font-medium uppercase tracking-widest">{alt}</span>
      </div>
    </div>
  );
}
