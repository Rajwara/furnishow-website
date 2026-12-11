import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMotion from "@/components/motion/PageMotion";
import Photo from "@/components/Photo";
import Author from "@/components/blog/Author";
import PostCard from "@/components/blog/PostCard";
import { formatDate, getPost, posts } from "@/lib/posts";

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
          <header className="bg-gradient-to-b from-sand-light to-sand-dark pb-16 pt-14">
            <div className="container-x max-w-3xl">
              <Link href="/blog" className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-ink/70 hover:text-ink">
                <ArrowLeft className="h-3.5 w-3.5" /> All articles
              </Link>
              <p className="mt-8 text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">{post.category}</p>
              <h1 data-split data-delay="0.35" className="heading mt-3 text-4xl sm:text-5xl">{post.title}</h1>
              <p className="mt-5 text-[14px] leading-relaxed text-muted">{post.excerpt}</p>
              <div className="mt-8 flex items-center justify-between border-t border-ink/10 pt-5">
                <Author name={post.author} sub={formatDate(post.date, "long")} />
                <span className="text-[11px] text-muted">{post.readMinutes} min read</span>
              </div>
            </div>
          </header>

          <div className="container-x max-w-4xl">
            <div data-img-reveal className="relative -mt-2 aspect-[16/9] overflow-hidden rounded-2xl">
              <Photo src={post.image} alt={post.title} priority sizes="(min-width:1024px) 900px, 100vw" />
            </div>
          </div>

          <div data-stagger className="container-x max-w-2xl py-14">
            {post.body.map((b, i) => (
              <div key={i} className="mt-8 first:mt-0">
                {b.heading && <h2 className="heading text-2xl">{b.heading}</h2>}
                <p className={`text-[15px] leading-[1.8] text-ink/80 ${b.heading ? "mt-3" : ""}`}>{b.text}</p>
              </div>
            ))}
          </div>
        </article>

        <section className="border-t border-line py-20">
          <div className="container-x">
            <h2 className="heading text-3xl">Keep Reading</h2>
            <div data-stagger className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
