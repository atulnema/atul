"use client";

import { motion } from "framer-motion";
import { RevealText, SectionLabel, ease } from "../ui";

const steps = [
  { title: "You send a note", body: "Tell us about your business and goals. Two minutes, no forms longer than this one." },
  { title: "We reply in a day", body: "A real person reads every enquiry and replies within one business day to book a call." },
  { title: "Free strategy call", body: "Thirty minutes on video. We look at your site, your market and where the quick wins are." },
  { title: "Your growth plan", body: "A written plan with priorities, timelines and a clear quote. No pressure to sign." },
];

export default function NextSteps() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-28 md:px-8">
      <SectionLabel>What happens next</SectionLabel>
      <h2 className="mb-16 text-5xl font-semibold leading-[0.95] tracking-tightest md:text-7xl">
        <RevealText
          lines={[
            <>
              Simple, quick and <span className="font-serif font-normal italic text-ember">honest.</span>
            </>,
          ]}
        />
      </h2>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 50, rotate: -2 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease, delay: i * 0.12 }}
            className="group relative overflow-hidden rounded-3xl border border-bone/10 bg-ink-900 p-8"
          >
            <span className="text-outline block text-8xl font-semibold leading-none tracking-tightest transition-colors duration-500 group-hover:text-ember">
              {i + 1}
            </span>
            <h3 className="mt-8 text-2xl font-semibold tracking-tight">{s.title}</h3>
            <p className="mt-3 leading-relaxed text-mist">{s.body}</p>
            {i < steps.length - 1 && (
              <motion.span
                aria-hidden
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease, delay: 0.4 + i * 0.12 }}
                className="absolute bottom-0 left-0 h-0.5 w-full origin-left bg-gradient-to-r from-ember to-steel"
              />
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
