"use client";

import { posts } from "@/lib/site";
import PostCard from "./insights/PostCard";
import { PillButton, RevealText, SectionLabel } from "./ui";

export default function LatestInsights() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 md:px-8">
      <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div>
          <SectionLabel>Insights</SectionLabel>
          <h2 className="text-5xl font-semibold leading-[0.95] tracking-tightest md:text-7xl">
            <RevealText
              lines={[
                "Fresh from",
                <span key="a" className="font-serif font-normal italic text-ember">the journal.</span>,
              ]}
            />
          </h2>
        </div>
        <PillButton href="/insights" variant="ghost">
          All articles
        </PillButton>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {posts.slice(0, 3).map((p, i) => (
          <PostCard key={p.slug} post={p} index={i} onScroll />
        ))}
      </div>
    </section>
  );
}
