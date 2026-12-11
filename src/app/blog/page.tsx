import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMotion from "@/components/motion/PageMotion";
import Photo from "@/components/Photo";
import Author from "@/components/blog/Author";
import BlogGrid from "@/components/blog/BlogGrid";
import DustField from "@/components/motion/DustField";
import { featuredPost as f, formatDate, latestPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog — Stories & Inspiration",
  description: "Design ideas, care guides and the thinking behind our craft — straight from the Furnishow studio.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <TopBar text="Every piece backed by our 10-year craftsmanship warranty" />
      <Navbar />
      <main>
        <section className="relative overflow-hidden bg-gradient-to-b from-sand-light to-sand-dark py-24 text-center">
          <DustField color="#b8834f" count={400} opacity={0.5} className="mix-blend-multiply" />
          <div className="container-x relative">
            <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" /> From the Journal
            </span>
            <h1 data-split data-delay="0.35" className="heading mt-5 text-5xl sm:text-6xl lg:text-[72px]">Stories &amp; Inspiration</h1>
            <p data-reveal data-delay="0.7" className="mx-auto mt-6 max-w-sm text-[13px] leading-relaxed text-muted">
              Design ideas, care guides and the thinking behind our craft — straight from the Furnishow studio.
            </p>
          </div>
        </section>

        <section className="bg-ivory py-20">
          <div className="container-x">
            <Link
              href={`/blog/${f.slug}`}
              className="group grid overflow-hidden rounded-2xl border border-line bg-card md:grid-cols-[1.3fr_1fr]"
            >
              <div data-img-reveal className="relative aspect-[16/10] overflow-hidden md:aspect-auto md:min-h-[340px]">
                <Photo src={f.image} alt={f.title} priority sizes="(min-width:768px) 55vw, 100vw" className="transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-wider">
                  <span className="h-1.5 w-1.5 rounded-full bg-ink" /> Featured Article
                </span>
              </div>
              <div data-reveal data-delay="0.2" className="flex flex-col justify-center p-8 lg:p-10">
                <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-accent">{f.category}</span>
                <h2 className="heading mt-3 text-2xl lg:text-[30px] lg:leading-[1.1]">{f.title}</h2>
                <p className="mt-4 text-[12px] leading-relaxed text-muted">{f.excerpt}</p>
                <div className="mt-6 flex items-center justify-between border-t border-line pt-5">
                  <Author name={f.author} sub={formatDate(f.date, "long")} />
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[11px] font-semibold text-white">
                    Read Blog <ArrowUpRight className="h-3 w-3" />
                  </span>
                </div>
              </div>
            </Link>

            <div className="mt-16">
              <BlogGrid posts={latestPosts} />
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <PageMotion />
    </>
  );
}
