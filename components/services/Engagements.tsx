"use client";

import { motion } from "framer-motion";
import { engagements } from "@/lib/site";
import { PillButton, RevealText, SectionLabel, ease } from "../ui";

export default function Engagements() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-28 md:px-8">
      <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <SectionLabel>Ways to work together</SectionLabel>
          <h2 className="text-5xl font-semibold leading-[0.95] tracking-tightest md:text-7xl">
            <RevealText
              lines={[
                "Flexible by",
                <span key="a" className="font-serif font-normal italic text-ember">design.</span>,
              ]}
            />
          </h2>
        </div>
        <p className="max-w-sm text-mist">
          Every plan is quoted after a free strategy call, so you only pay for what your goals
          actually need.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {engagements.map((e, i) => (
          <motion.article
            key={e.name}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.9, ease, delay: i * 0.12 }}
            whileHover={{ y: -8 }}
            className={`relative flex flex-col overflow-hidden rounded-3xl border p-8 md:p-10 ${
              e.featured ? "border-ember/50 bg-gradient-to-b from-ember/[0.08] to-ink-900" : "border-bone/10 bg-ink-900"
            }`}
          >
            {e.featured && (
              <span className="absolute right-6 top-6 rounded-full bg-ember px-3 py-1 text-xs font-medium text-ink">
                {e.tagline}
              </span>
            )}
            {!e.featured && <p className="text-xs uppercase tracking-[0.2em] text-mist">{e.tagline}</p>}
            <h3 className={`text-4xl font-semibold tracking-tight ${e.featured ? "mt-0" : "mt-3"}`}>{e.name}</h3>
            <p className="mt-4 leading-relaxed text-mist">{e.body}</p>
            <ul className="mt-8 flex-1 space-y-3 border-t border-bone/10 pt-8">
              {e.points.map((p) => (
                <li key={p} className="flex items-center gap-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-ember" aria-hidden />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <PillButton href="/contact" variant={e.featured ? "solid" : "ghost"}>
                Talk to us
              </PillButton>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
