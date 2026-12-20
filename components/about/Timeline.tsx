"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { milestones } from "@/lib/site";
import { RevealText, SectionLabel, ease } from "../ui";

export default function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.5"] });
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="mx-auto max-w-7xl px-5 py-28 md:px-8">
      <SectionLabel>The journey</SectionLabel>
      <h2 className="mb-20 text-5xl font-semibold leading-[0.95] tracking-tightest md:text-7xl">
        <RevealText
          lines={[
            <>
              From one laptop to a <span className="font-serif font-normal italic text-ember">studio.</span>
            </>,
          ]}
        />
      </h2>

      <div ref={ref} className="relative">
        <div className="absolute left-0 right-0 top-[11px] hidden h-px bg-bone/10 md:block" aria-hidden />
        <motion.div
          style={{ scaleX }}
          className="absolute left-0 right-0 top-[11px] hidden h-px origin-left bg-gradient-to-r from-ember to-steel md:block"
          aria-hidden
        />
        <div className="grid gap-12 md:grid-cols-4 md:gap-8">
          {milestones.map((m, i) => (
            <motion.div
              key={m.year}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, ease, delay: i * 0.15 }}
              className="relative border-l border-bone/10 pl-6 md:border-l-0 md:pl-0"
            >
              <motion.span
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 300, damping: 15, delay: 0.2 + i * 0.15 }}
                className="absolute -left-[6px] top-1.5 h-3 w-3 rounded-full bg-ember ring-4 ring-ink md:left-0 md:top-1 md:h-[15px] md:w-[15px]"
              />
              <p className="font-serif text-6xl italic text-bone/90 md:mt-10">{m.year}</p>
              <h3 className="mt-4 text-xl font-semibold tracking-tight">{m.title}</h3>
              <p className="mt-2 leading-relaxed text-mist">{m.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
