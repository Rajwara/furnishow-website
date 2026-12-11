"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowLeft, ArrowRight } from "lucide-react";
import PostCard from "./PostCard";
import { categories, type Category, type Post } from "@/lib/posts";

const PER_PAGE = 6;

export default function BlogGrid({ posts }: { posts: Post[] }) {
  const [cat, setCat] = useState<Category | "All">("All");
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
            className={`rounded-full border px-4 py-1.5 text-[11px] font-medium transition-colors ${
              cat === c ? "border-accent bg-accent text-white" : "border-line bg-card text-ink/70 hover:text-ink"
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
        <p className="py-20 text-center text-sm text-muted">No articles in this category yet.</p>
      )}

      {pages > 1 && (
        <div className="mt-10 flex justify-center gap-3">
          {page > 0 && (
            <button onClick={() => goTo(page - 1)} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-5 py-2.5 text-[12px] font-semibold hover:bg-white">
              <ArrowLeft className="h-3.5 w-3.5" /> Previous
            </button>
          )}
          {page < pages - 1 && (
            <button onClick={() => goTo(page + 1)} className="inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-[12px] font-semibold text-white hover:bg-ink-soft">
              Next Blog <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
