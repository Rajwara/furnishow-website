import Link from "next/link";
import Photo from "../Photo";
import Author from "./Author";
import { formatDate, type Post } from "@/lib/posts";

export default function PostCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-card transition-shadow hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)]"
    >
      <div className="relative aspect-[16/11] overflow-hidden">
        <Photo src={post.image} alt={post.title} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="transition-transform duration-700 group-hover:scale-105" />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1.5 font-heading text-[11px] font-bold uppercase leading-[1.2] tracking-[0.02em] text-ink backdrop-blur">
          {post.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="mb-2.5 font-heading text-[20px] font-bold uppercase leading-[1.08] tracking-[-0.045em] text-ink decoration-2 underline-offset-4 group-hover:underline lg:text-[22px]">{post.title}</h3>
        <p className="mb-5 flex-1 text-[14px] leading-[1.5] text-muted">{post.excerpt}</p>
        <div className="flex items-center justify-between gap-3 border-t border-line pt-4">
          <Author name={post.author} />
          <span className="text-[12px] leading-[1.5] text-body">
            {formatDate(post.date)} • {post.readMinutes} min read
          </span>
        </div>
      </div>
    </Link>
  );
}
