import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ArrowButton from "./ArrowButton";
import Photo from "./Photo";
import SubHeading from "./SubHeading";
import { featuredPost, formatDate, latestPosts } from "@/lib/posts";

const featured = featuredPost;
const posts = latestPosts.slice(0, 3);

export default function Journal() {
  return (
    <section id="journal" className="bg-ivory pb-24">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <SubHeading>From the Journal</SubHeading>
            <h2 data-split className="t-h2 mt-3.5 uppercase tracking-[-0.05em]">Stories &amp; Inspiration</h2>
          </div>
          <ArrowButton href="/blog" className="self-start sm:self-auto">
            View All Articles
          </ArrowButton>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <Link data-img-reveal href={`/blog/${featured.slug}`} className="group relative block overflow-hidden rounded-2xl">
            {/* sets the card's minimum height; the card grows if the post list beside it is taller */}
            <span aria-hidden className="block aspect-[4/3] sm:aspect-[16/10]" />
            <Photo src={featured.image} alt={featured.title} className="transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-white">
              <div className="max-w-sm">
                <span className="rounded-full bg-white/15 px-3 py-1.5 text-[12px] font-medium uppercase leading-[14.4px] tracking-[0.48px] backdrop-blur">
                  {featured.category}
                </span>
                <h3 className="mt-3 font-heading text-[length:var(--heading-3)] font-bold uppercase leading-[1.1] tracking-[-0.04em]">
                  {featured.title}
                </h3>
                <p className="mt-3 text-[16px] leading-6 text-white/[0.88]">{featured.excerpt}</p>
                <div className="mt-5 flex items-center gap-2.5 text-[12px] leading-[18px]">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-white/20 text-[9px] font-semibold">
                    {featured.author.split(" ").map((n) => n[0]).join("")}
                  </span>
                  <span><b className="text-[16px] font-bold leading-[19.2px]">{featured.author}</b> · {formatDate(featured.date)}</span>
                </div>
              </div>
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-ink">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </Link>

          {/* on large screens the three posts share the featured card's height equally */}
          <div data-stagger className="flex flex-col gap-5 lg:grid lg:grid-rows-3">
            {posts.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="group flex items-center gap-4 lg:items-stretch lg:gap-5">
                <div className="relative aspect-[4/3] w-36 shrink-0 overflow-hidden rounded-xl lg:aspect-auto lg:h-full lg:w-[42%] lg:max-w-[240px]">
                  <Photo src={p.image} alt={p.title} sizes="(min-width:1024px) 240px, 144px" className="transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="lg:flex lg:flex-col lg:justify-center">
                  <span className="text-[13px] font-medium uppercase leading-[1.2] tracking-[0.02em] text-accent">{p.category}</span>
                  <h3 className="mt-1.5 font-heading text-[length:var(--heading-4)] font-bold leading-[1.2] tracking-[-0.03em] group-hover:underline">{p.title}</h3>
                  <p className="mt-2 text-[14px] leading-[16.8px] text-muted">{formatDate(p.date)} · {p.readMinutes} min read</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
