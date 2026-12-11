import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMotion from "@/components/motion/PageMotion";
import Photo from "@/components/Photo";
import Button from "@/components/Button";
import { Eyebrow } from "@/components/SectionHeading";
import PostCard from "@/components/blog/PostCard";
import { authorBios, getPost, posts } from "@/lib/posts";

/** "2026-09-10" -> "Sep 10th, 2026" */
function ordinalDate(iso: string) {
  const d = new Date(iso + "T00:00:00Z");
  const day = d.getUTCDate();
  const suffix = day % 10 === 1 && day !== 11 ? "st" : day % 10 === 2 && day !== 12 ? "nd" : day % 10 === 3 && day !== 13 ? "rd" : "th";
  const month = d.toLocaleDateString("en-US", { month: "short", timeZone: "UTC" });
  return `${month} ${day}${suffix}, ${d.getUTCFullYear()}`;
}

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", title: post.title, description: post.excerpt, publishedTime: post.date, authors: [post.author] },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = posts.filter((p) => p.slug !== post.slug && p.category === post.category).slice(0, 3);
  const more = related.length ? related : posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <TopBar text="Every piece backed by our 10-year craftsmanship warranty" />
      <Navbar />
      <main className="bg-ivory">
        <article>
          <header className="bg-gradient-to-b from-sand-light to-sand-dark pb-20 pt-20 text-center">
            <div className="container-x">
              <span className="inline-flex items-center gap-2 text-[11.5px] font-semibold uppercase leading-[1.2] tracking-[0.16em] text-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" /> {post.category}
              </span>
              <h1
                data-split
                data-delay="0.35"
                className="mx-auto mt-5 max-w-[1200px] font-heading text-[38px] font-bold leading-[1.2] tracking-[-0.03em] text-ink sm:text-[52px] lg:text-[64px] xl:text-[80px]"
              >
                {post.title}
              </h1>
              <p data-reveal data-delay="0.7" className="t-body mx-auto mt-6 max-w-xl">{post.excerpt}</p>
            </div>
          </header>

          <div className="container-x pt-16">
            <div data-img-reveal className="relative aspect-[16/9] overflow-hidden rounded-2xl lg:aspect-[16/7]">
              <Photo src={post.image} alt={post.title} priority sizes="(min-width:1470px) 1422px, 100vw" />
            </div>
          </div>

          <div className="container-x grid gap-12 py-16 lg:grid-cols-[minmax(0,930px)_1fr] lg:gap-16">
            <div data-stagger className="min-w-0">
              {post.body.map((b, i) => (
                <div key={i}>
                  {b.heading && (
                    <h2 className={`mb-4 font-heading text-[26px] font-bold leading-[1.2] text-ink lg:text-[32px] ${i === 0 ? "" : "mt-10"}`}>
                      {b.heading}
                    </h2>
                  )}
                  <p className="mb-5 text-[16px] leading-[1.5] text-article">{b.text}</p>
                </div>
              ))}
            </div>

            <aside className="lg:sticky lg:top-28 lg:self-start">
              <div data-reveal className="rounded-2xl border border-line bg-card p-7">
                <p className="mb-2.5 text-[10.5px] font-semibold uppercase leading-[1.5] tracking-[0.11em] text-accent">Written by</p>
                <p className="mb-2.5 font-heading text-[24px] font-bold leading-[1.2] tracking-[-0.03em] text-ink">{post.author}</p>
                <p className="text-[14px] leading-[1.5] text-body">{authorBios[post.author] ?? "Writer for the Furnishow journal."}</p>
                <div className="mt-6 flex items-end justify-between gap-4 border-t border-line pt-6">
                  <div>
                    <p className="text-[14px] font-bold leading-[1.5] tracking-[-0.02em] text-ink">{ordinalDate(post.date)}</p>
                    <p className="mt-2 text-[12px] font-semibold uppercase leading-[1.5] tracking-[0.1em] text-body">Published</p>
                  </div>
                  <p className="text-[12px] leading-[1.5] text-body">{post.readMinutes} min read</p>
                </div>
                <Button href="/blog" className="mt-6 w-full justify-center">All articles</Button>
              </div>
            </aside>
          </div>
        </article>

        <section className="border-t border-line py-24">
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <Eyebrow num="02">Keep Reading</Eyebrow>
                <h2 data-split className="t-h2 mt-4 text-ink">More From the Journal</h2>
              </div>
              <Button href="/blog">View All Articles</Button>
            </div>
            <div data-stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <PageMotion />
    </>
  );
}
