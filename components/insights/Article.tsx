"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import Link from "next/link";
import { useRef, useState } from "react";
import { heroDelay } from "@/lib/intro";
import { posts, site, type Post } from "@/lib/site";
import PostCard from "./PostCard";
import { Arrow, PillButton, ease } from "../ui";

export default function Article({ post }: { post: Post }) {
  const [D] = useState(heroDelay);
  const bodyRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: bodyRef, offset: ["start 0.3", "end 0.7"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <article>
        <header className="relative overflow-hidden pb-16 pt-40 md:pt-52">
          <div className="bg-grid absolute inset-0" aria-hidden />
          <motion.div
            aria-hidden
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 0.5, scale: 1 }}
            transition={{ duration: 1.8, ease, delay: D - 0.3 }}
            className={`absolute -right-40 -top-20 h-[32rem] w-[32rem] rounded-full bg-gradient-to-br ${post.gradient} blur-[120px]`}
          />
          <div className="relative mx-auto max-w-4xl px-5 md:px-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease, delay: D }}
            >
              <Link href="/insights" className="group inline-flex items-center gap-2 text-sm text-mist transition-colors hover:text-ember">
                <Arrow className="h-3.5 w-3.5 rotate-180 transition-transform group-hover:-translate-x-1" />
                All insights
              </Link>
              <p className="mt-8 flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.2em] text-mist">
                <span className="rounded-full bg-ember px-3 py-1 font-medium text-ink">{post.category}</span>
                {post.date} · {post.readTime}
              </p>
            </motion.div>
            <h1 className="mt-8 text-5xl font-semibold leading-[0.98] tracking-tightest md:text-7xl">
              {post.title.split(" ").map((w, i) => (
                <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                  <motion.span
                    className="mr-[0.25em] inline-block"
                    initial={{ y: "110%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.9, ease, delay: D + 0.1 + i * 0.035 }}
                  >
                    {w}
                  </motion.span>
                </span>
              ))}
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease, delay: D + 0.5 }}
              className="mt-8 font-serif text-2xl italic leading-snug text-bone/80 md:text-3xl"
            >
              {post.excerpt}
            </motion.p>
          </div>
        </header>

        <div ref={bodyRef} className="relative mx-auto grid max-w-6xl gap-10 px-5 pb-24 md:px-8 lg:grid-cols-[200px_1fr]">
          {/* Reading progress */}
          <aside className="hidden lg:block">
            <div className="sticky top-32">
              <p className="mb-4 text-xs uppercase tracking-[0.2em] text-mist">Reading</p>
              <div className="h-40 w-px bg-bone/10">
                <motion.div style={{ scaleY: progress }} className="h-full w-px origin-top bg-gradient-to-b from-ember to-steel" />
              </div>
              <ul className="mt-6 space-y-3 text-sm text-mist">
                {post.sections.map((s, i) => (
                  <li key={s.heading}>
                    <a href={`#section-${i}`} className="transition-colors hover:text-ember">
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <div className="max-w-2xl">
            {post.sections.map((s, i) => (
              <motion.section
                key={s.heading}
                id={`section-${i}`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.8, ease }}
                className="scroll-mt-28 pb-12"
              >
                <h2 className="flex items-baseline gap-4 text-3xl font-semibold tracking-tight md:text-4xl">
                  <span className="font-serif text-xl font-normal italic text-ember">0{i + 1}</span>
                  {s.heading}
                </h2>
                {s.paragraphs.map((p, k) => (
                  <p key={k} className="mt-5 text-lg leading-[1.8] text-bone/80">
                    {p}
                  </p>
                ))}
              </motion.section>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease }}
              className="mt-6 rounded-3xl border border-ember/30 bg-gradient-to-br from-ember/[0.08] to-transparent p-8"
            >
              <p className="text-2xl font-semibold tracking-tight">Want help putting this into practice?</p>
              <p className="mt-3 text-mist">
                Book a free strategy call with the {site.name} team and get a clear plan for your business.
              </p>
              <div className="mt-6">
                <PillButton href="/contact">Book a free call</PillButton>
              </div>
            </motion.div>
          </div>
        </div>
      </article>

      <section className="mx-auto max-w-7xl border-t border-bone/10 px-5 py-24 md:px-8">
        <h2 className="mb-10 text-4xl font-semibold tracking-tight md:text-5xl">
          Keep <span className="font-serif font-normal italic text-ember">reading</span>
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {related.map((p, i) => (
            <PostCard key={p.slug} post={p} index={i} onScroll />
          ))}
        </div>
      </section>
    </>
  );
}
