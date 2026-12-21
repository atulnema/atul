"use client";

import { motion } from "framer-motion";
import { comparison } from "@/lib/site";
import { RevealText, SectionLabel, ease } from "../ui";

export default function Comparison() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 md:px-8">
      <SectionLabel>Why clients switch</SectionLabel>
      <h2 className="mb-14 text-5xl font-semibold leading-[0.95] tracking-tightest md:text-7xl">
        <RevealText
          lines={[
            "Not your typical",
            <span key="a" className="font-serif font-normal italic text-ember">agency.</span>,
          ]}
        />
      </h2>

      <div className="overflow-hidden rounded-3xl border border-bone/10">
        <div className="grid grid-cols-[1fr_1fr] border-b border-bone/10 bg-ink-900 text-xs uppercase tracking-[0.2em] text-mist md:grid-cols-[0.8fr_1fr_1fr]">
          <span className="hidden p-5 md:block md:p-6">&nbsp;</span>
          <span className="p-5 md:p-6">Typical agency</span>
          <span className="flex items-center gap-2 p-5 text-ember md:p-6">
            <span className="h-1.5 w-1.5 rounded-full bg-ember" /> Alphastrix
          </span>
        </div>
        {comparison.map((row, i) => (
          <motion.div
            key={row.topic}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7, ease, delay: i * 0.08 }}
            className="group grid grid-cols-[1fr_1fr] border-b border-bone/10 transition-colors last:border-b-0 hover:bg-bone/[0.02] md:grid-cols-[0.8fr_1fr_1fr]"
          >
            <span className="col-span-2 px-5 pt-5 text-sm font-medium md:col-span-1 md:p-6 md:text-base">{row.topic}</span>
            <span className="flex items-start gap-3 p-5 text-mist line-through decoration-bone/20 md:p-6">
              <span aria-hidden className="mt-0.5 text-bone/30">✕</span>
              {row.them}
            </span>
            <span className="flex items-start gap-3 p-5 md:p-6">
              <motion.span
                aria-hidden
                initial={{ scale: 0, rotate: -90 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.3 + i * 0.08 }}
                className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-ember text-[11px] font-bold text-ink"
              >
                ✓
              </motion.span>
              {row.us}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
