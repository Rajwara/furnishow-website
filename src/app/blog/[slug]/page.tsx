import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AnnouncementBar from "@/components/promo/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMotion from "@/components/motion/PageMotion";
import Photo from "@/components/Photo";
import Button from "@/components/Button";
import SubHeading from "@/components/SubHeading";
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
      <AnnouncementBar />
      <Navbar />
      <main className="bg-ivory">
        <article>
          <header className="bg-gradient-to-b from-sand-light to-sand-dark sec-y text-center">
            <div className="container-x">
              <SubHeading data-reveal className="justify-center">
                {post.category}
              </SubHeading>
              <h1
                data-split
                data-delay="0.35"
                className="mx-auto mt-5 max-w-[1200px] font-heading text-[clamp(34px,5.6vw,80px)] font-bold uppercase leading-[1] tracking-[-0.05em] text-ink"
              >
                {post.title}
              </h1>
              <p data-reveal data-delay="0.7" className="t-body mx-auto mt-6 max-w-xl">{post.excerpt}</p>
            </div>
          </header>

          <div className="container-x pt-10 sm:pt-14">
            <div data-img-reveal className="relative aspect-[16/9] overflow-hidden rounded-2xl lg:aspect-[16/7]">
              <Photo src={post.image} alt={post.title} priority sizes="(min-width:1470px) 1422px, 100vw" />
            </div>
          </div>

          <div className="container-x grid gap-12 pt-10 sm:pt-14 sec-b lg:grid-cols-[minmax(0,930px)_1fr] lg:gap-16">
            <div data-stagger className="min-w-0">
              {post.body.map((b, i) => (
                <div key={i}>
                  {b.heading && (
                    <h2 className={`mb-4 font-heading text-[24px] font-bold uppercase leading-[1.1] tracking-[-0.04em] text-ink lg:text-[30px] ${i === 0 ? "" : "mt-10"}`}>
                      {b.heading}
                    </h2>
                  )}
                  <p className="mb-5 text-[16px] leading-[1.5] text-article">{b.text}</p>
                </div>
              ))}
            </div>

            <aside className="lg:sticky lg:top-28 lg:self-start">
              <div data-reveal className="rounded-2xl border border-line bg-card p-7">
                <SubHeading className="mb-3">Written by</SubHeading>
                <p className="mb-2.5 font-heading text-[24px] font-bold uppercase leading-[1.1] tracking-[-0.04em] text-ink">{post.author}</p>
                <p className="text-[14px] leading-[1.5] text-body">{authorBios[post.author] ?? "Writer for the Furnishow journal."}</p>
                <div className="mt-6 flex items-end justify-between gap-4 border-t border-line pt-6">
                  <div>
                    <p className="text-[14px] font-bold leading-[1.5] tracking-[-0.02em] text-ink">{ordinalDate(post.date)}</p>
                    <p className="mt-2 text-[12px] font-semibold uppercase leading-[1.5] tracking-[0.1em] text-body">Published</p>
                  </div>
                  <p className="text-[12px] leading-[1.5] text-body">{post.readMinutes} min read</p>
                </div>
                <Button href="/blog" full className="mt-6">All articles</Button>
              </div>
            </aside>
          </div>
        </article>

        <section className="border-t border-line sec-y">
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <SubHeading>Keep reading</SubHeading>
                <h2 data-split className="mt-4 font-heading text-[length:var(--heading-2)] font-bold uppercase leading-[1.05] tracking-[-0.05em] text-ink">More from the journal</h2>
              </div>
              <Button href="/blog">View all articles</Button>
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
