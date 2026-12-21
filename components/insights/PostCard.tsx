"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { Post } from "@/lib/site";
import { Arrow, ease } from "../ui";

export default function PostCard({
  post,
  index = 0,
  featured = false,
  onScroll = false,
}: {
  post: Post;
  index?: number;
  featured?: boolean;
  /** Reveal when scrolled into view instead of on mount. */
  onScroll?: boolean;
}) {
  const shown = { opacity: 1, y: 0 };
  return (
    <motion.div
      layout={!onScroll}
      initial={{ opacity: 0, y: 40 }}
      {...(onScroll ? { whileInView: shown, viewport: { once: true, margin: "-60px" } } : { animate: shown })}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.7, ease, delay: index * 0.06 }}
      className={featured ? "md:col-span-2 lg:col-span-3" : ""}
    >
      <Link
        href={`/insights/${post.slug}`}
        data-cursor="Read"
        className={`group relative flex h-full overflow-hidden rounded-3xl border border-bone/10 bg-ink-900 transition-colors duration-500 hover:border-bone/25 ${
          featured ? "flex-col md:flex-row" : "flex-col"
        }`}
      >
        <div className={`relative overflow-hidden ${featured ? "aspect-[16/10] md:aspect-auto md:w-1/2" : "aspect-[16/10]"}`}>
          <div
            className={`absolute inset-0 bg-gradient-to-br ${post.gradient} transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110`}
          />
          <div className="bg-grid absolute inset-0 opacity-70" />
          <span className="absolute left-5 top-5 rounded-full bg-ink/60 px-3 py-1 text-xs backdrop-blur">{post.category}</span>
          <span className="text-outline absolute -bottom-6 right-4 select-none font-serif text-[7rem] italic leading-none">
            {post.category.charAt(0)}
          </span>
        </div>
        <div className={`flex flex-1 flex-col p-6 md:p-8 ${featured ? "md:justify-center md:p-12" : ""}`}>
          <p className="text-xs uppercase tracking-[0.2em] text-mist">
            {post.date} · {post.readTime}
          </p>
          <h3
            className={`mt-4 font-semibold tracking-tight transition-colors group-hover:text-ember ${
              featured ? "text-3xl md:text-5xl" : "text-2xl"
            }`}
          >
            {post.title}
          </h3>
          <p className="mt-4 flex-1 leading-relaxed text-mist">{post.excerpt}</p>
          <span className="mt-8 inline-flex items-center gap-3 text-sm font-medium">
            Read article
            <span className="grid h-8 w-8 place-items-center rounded-full border border-bone/20 transition-all duration-500 group-hover:-rotate-45 group-hover:border-ember group-hover:bg-ember group-hover:text-ink">
              <Arrow className="h-3 w-3" />
            </span>
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
