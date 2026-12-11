import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Button from "./Button";
import Photo from "./Photo";
import { Eyebrow } from "./SectionHeading";
import { images } from "@/lib/images";

const posts = [
  { tag: "Care Guide", title: "Caring for Your Premium Furniture: A Complete Guide", date: "Dec 2, 2026 · 6 min read", img: images.journal1 },
  { tag: "Trends", title: "2026 Furniture Trends You Need To Know This Year", date: "Nov 24, 2026 · 5 min read", img: images.journal2 },
  { tag: "Small Spaces", title: "Small Space, Big Style: Furnishing Compact Homes", date: "Nov 18, 2026 · 4 min read", img: images.journal3 },
];

export default function Journal() {
  return (
    <section id="journal" className="bg-ivory pb-24">
      <div className="container-x">
        <div className="flex items-end justify-between gap-6">
          <div>
            <Eyebrow num="07">From the Journal</Eyebrow>
            <h2 className="heading mt-3 text-3xl sm:text-4xl">Stories &amp; Inspiration</h2>
          </div>
          <Button href="#" className="text-[11px]">View All Articles</Button>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <Link href="#" className="group relative block aspect-[4/3] overflow-hidden rounded-2xl sm:aspect-[16/10]">
            <Photo src={images.journalFeatured} alt="Cozy Scandinavian living room" className="transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-white">
              <div className="max-w-sm">
                <span className="rounded-full bg-white/15 px-2.5 py-1 text-[8px] font-semibold uppercase tracking-widest backdrop-blur">
                  Interior Design
                </span>
                <h3 className="mt-3 text-xl font-semibold leading-tight tracking-tight">
                  How To Create a Cozy Scandinavian Living Room in 2026
                </h3>
                <p className="mt-2 text-[11px] text-white/70">
                  Explore the timeless principles of Nordic design — warmth, simplicity, and purposeful furniture that
                  makes a house feel like home.
                </p>
                <div className="mt-4 flex items-center gap-2 text-[10px]">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-white/20 text-[9px] font-semibold">EK</span>
                  <span>Elle Kerr · Dec 8, 2026</span>
                </div>
              </div>
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-ink">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </Link>

          <div className="flex flex-col gap-5">
            {posts.map((p) => (
              <Link key={p.title} href="#" className="group flex items-center gap-4">
                <div className="relative aspect-[4/3] w-36 shrink-0 overflow-hidden rounded-xl">
                  <Photo src={p.img} alt={p.title} sizes="144px" className="transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div>
                  <span className="text-[8px] font-semibold uppercase tracking-widest text-accent">{p.tag}</span>
                  <h3 className="mt-1 text-[14px] font-semibold leading-snug tracking-tight group-hover:underline">{p.title}</h3>
                  <p className="mt-1.5 text-[10px] text-muted">{p.date}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
