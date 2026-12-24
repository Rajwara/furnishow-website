"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import gsap from "gsap";
import { buttonClass, ButtonInner } from "../Button";
import PostCard from "./PostCard";
import { categories, type Category, type Post } from "@/lib/posts";

const PER_PAGE = 6;

export const blogCategorySlug = (c: string) => c.toLowerCase().replace(/[^a-z0-9]+/g, "-");

/** Opens on the category in ?category= (e.g. /blog?category=care-guides), so menu links land filtered. */
export function BlogGridFromUrl({ posts }: { posts: Post[] }) {
  const slug = useSearchParams().get("category");
  const initial = categories.find((c) => blogCategorySlug(c) === slug) ?? "All";
  return <BlogGrid key={initial} posts={posts} initial={initial} />;
}

export default function BlogGrid({ posts, initial = "All" }: { posts: Post[]; initial?: Category | "All" }) {
  const [cat, setCat] = useState<Category | "All">(initial);
  const [page, setPage] = useState(0);
  const gridRef = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (!gridRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(
      gridRef.current.children,
      { autoAlpha: 0, y: 30, scale: 0.97 },
      { autoAlpha: 1, y: 0, scale: 1, duration: 0.7, ease: "power3.out", stagger: 0.07 },
    );
  }, [cat, page]);

  const filtered = cat === "All" ? posts : posts.filter((p) => p.category === cat);
  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const visible = filtered.slice(page * PER_PAGE, (page + 1) * PER_PAGE);

  const choose = (c: Category | "All") => {
    setCat(c);
    setPage(0);
  };
  const goTo = (p: number) => {
    setPage(p);
    document.getElementById("articles")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div id="articles" className="scroll-mt-24">
      <div className="flex flex-wrap gap-2 border-b border-line pb-5" role="tablist" aria-label="Filter by category">
        {(["All", ...categories] as const).map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={cat === c}
            onClick={() => choose(c)}
            className={`rounded-full border px-5 py-2.5 font-heading text-[14px] font-semibold leading-[1.2] transition-colors ${
              cat === c ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:border-ink"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {visible.length ? (
        <div ref={gridRef} data-stagger className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      ) : (
        <p className="py-20 text-center text-[16px] leading-[1.5] text-body">No articles in this category yet.</p>
      )}

      {pages > 1 && (
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          {page > 0 && (
            <button onClick={() => goTo(page - 1)} className={buttonClass("outline")}>
              <ButtonInner>Previous</ButtonInner>
            </button>
          )}
          {page < pages - 1 && (
            <button onClick={() => goTo(page + 1)} className={buttonClass()}>
              <ButtonInner>Next page</ButtonInner>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
