import type { Metadata } from "next";
import Link from "next/link";
import { buttonClass, ButtonInner } from "@/components/Button";
import AnnouncementBar from "@/components/promo/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMotion from "@/components/motion/PageMotion";
import Photo from "@/components/Photo";
import SubHeading from "@/components/SubHeading";
import Author from "@/components/blog/Author";
import BlogGrid, { BlogGridFromUrl } from "@/components/blog/BlogGrid";
import { Suspense } from "react";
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
      <AnnouncementBar />
      <Navbar />
      <main>
        <section className="relative overflow-hidden bg-gradient-to-b from-sand-light to-sand-dark py-24 text-center">
          <DustField color="#b8834f" count={400} opacity={0.5} className="mix-blend-multiply" />
          <div className="container-x relative">
            <SubHeading data-reveal className="justify-center">
              From the journal
            </SubHeading>
            <h1 data-split data-delay="0.35" className="mt-5 font-heading text-[clamp(44px,8vw,120px)] font-bold uppercase leading-[0.92] tracking-[-0.06em] text-ink">
              Stories &amp; inspiration
            </h1>
            <p data-reveal data-delay="0.7" className="t-body mx-auto mt-6 max-w-md">
              Design ideas, care guides and the thinking behind our craft — straight from the Furnishow studio.
            </p>
          </div>
        </section>

        <section className="bg-ivory py-20">
          <div className="container-x">
            <Link
              href={`/blog/${f.slug}`}
              className="group grid overflow-hidden rounded-2xl border border-line bg-card md:grid-cols-[1.25fr_1fr]"
            >
              <div data-img-reveal className="relative aspect-[16/10] overflow-hidden md:aspect-auto md:min-h-[420px]">
                <Photo src={f.image} alt={f.title} priority sizes="(min-width:768px) 55vw, 100vw" className="transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute left-4 top-4 inline-flex items-center rounded-full bg-white/90 px-3.5 py-2 font-heading text-[12px] font-bold uppercase leading-[1.2] tracking-[0.02em] text-ink backdrop-blur">
                  Featured article
                </span>
              </div>
              <div data-reveal data-delay="0.2" className="flex flex-col justify-center p-8 lg:p-12">
                <SubHeading>{f.category}</SubHeading>
                <h2 className="mt-4 font-heading text-[28px] font-bold uppercase leading-[1.02] tracking-[-0.05em] text-ink lg:text-[40px]">{f.title}</h2>
                <p className="t-body mt-5">{f.excerpt}</p>
                <div className="mt-6 flex items-center justify-between border-t border-line pt-5">
                  <Author name={f.author} sub={formatDate(f.date, "long")} nameClass="text-[14px] font-bold leading-[1.2] text-ink" subClass="text-[12px] leading-[1.5] text-ink-2" />
                  <span className={buttonClass()}>
                    <ButtonInner>Read article</ButtonInner>
                  </span>
                </div>
              </div>
            </Link>

            <div className="mt-16">
              <Suspense fallback={<BlogGrid posts={latestPosts} />}>
                <BlogGridFromUrl posts={latestPosts} />
              </Suspense>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <PageMotion />
    </>
  );
}
