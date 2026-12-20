"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useState } from "react";
import { posts } from "@/lib/site";
import PostCard from "./PostCard";

const categories = ["All", ...Array.from(new Set(posts.map((p) => p.category)))];

export default function PostList() {
  const [cat, setCat] = useState("All");
  const list = cat === "All" ? posts : posts.filter((p) => p.category === cat);

  return (
    <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
      <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Filter articles by topic">
        {categories.map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={cat === c}
            onClick={() => setCat(c)}
            className={`relative rounded-full border px-5 py-2.5 text-sm transition-colors ${
              cat === c ? "border-transparent text-ink" : "border-bone/15 text-bone/80 hover:border-bone/40"
            }`}
          >
            {cat === c && (
              <motion.span
                layoutId="post-filter"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
                className="absolute inset-0 rounded-full bg-ember"
              />
            )}
            <span className="relative">{c}</span>
          </button>
        ))}
      </div>

      <LayoutGroup>
        <motion.div layout className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <PostCard key={p.slug} post={p} index={i} featured={cat === "All" && i === 0} />
            ))}
          </AnimatePresence>
        </motion.div>
      </LayoutGroup>
    </section>
  );
}
