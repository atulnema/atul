"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { RevealText, SectionLabel, ease } from "./ui";

export default function FAQ({
  items,
  label = "Questions",
  title = "Good questions,",
  accent = "straight answers.",
}: {
  items: { q: string; a: string }[];
  label?: string;
  title?: string;
  accent?: string;
}) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="mx-auto max-w-7xl px-5 py-28 md:px-8">
      <div className="grid gap-12 md:grid-cols-[1fr_1.4fr]">
        <div className="md:sticky md:top-32 md:self-start">
          <SectionLabel>{label}</SectionLabel>
          <h2 className="text-5xl font-semibold leading-[0.95] tracking-tightest md:text-6xl">
            <RevealText
              lines={[title, <span key="a" className="font-serif font-normal italic text-ember">{accent}</span>]}
            />
          </h2>
        </div>

        <div className="border-t border-bone/10">
          {items.map((item, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={item.q}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.7, ease, delay: i * 0.06 }}
                className="border-b border-bone/10"
              >
                <h3>
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="group flex w-full items-center justify-between gap-6 py-7 text-left"
                  >
                    <span
                      className={`text-xl font-medium tracking-tight transition-colors md:text-2xl ${
                        isOpen ? "text-ember" : "group-hover:text-bone/70"
                      }`}
                    >
                      {item.q}
                    </span>
                    <span
                      className={`relative grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-colors duration-500 ${
                        isOpen ? "border-ember bg-ember text-ink" : "border-bone/20"
                      }`}
                    >
                      <span className="absolute h-px w-4 bg-current" />
                      <motion.span
                        animate={{ rotate: isOpen ? 0 : 90 }}
                        transition={{ duration: 0.4, ease }}
                        className="absolute h-px w-4 bg-current"
                      />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-8 text-lg leading-relaxed text-mist">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
