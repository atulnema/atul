"use client";

import { motion } from "framer-motion";
import { PillButton, RevealText, SectionLabel, ease } from "../ui";

const industries = [
  { name: "Healthcare", note: "Hospitals, clinics, IVF and eye care", accent: "#3FA7A0" },
  { name: "Education", note: "Schools, coaching and academies", accent: "#F47615" },
  { name: "Real Estate", note: "Developers, brokers and projects", accent: "#C9653A" },
  { name: "E-commerce", note: "D2C brands and online stores", accent: "#4F86B0" },
  { name: "Hospitality", note: "Hotels, resorts and restaurants", accent: "#9DB4C0" },
  { name: "Local Business", note: "Service businesses across Jabalpur and MP", accent: "#E8A33D" },
];

/** Shown on /work while case studies are hidden (see `show.caseStudies` in lib/site.ts). */
export default function WorkComingSoon() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pb-16 md:px-8">
        <SectionLabel>Industries we know well</SectionLabel>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((it, i) => (
            <motion.article
              key={it.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, ease, delay: (i % 3) * 0.1 }}
              className="group relative overflow-hidden rounded-3xl border border-bone/10 bg-ink-900 p-8"
            >
              <div
                aria-hidden
                className="absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-30 blur-[70px] transition-opacity duration-700 group-hover:opacity-70"
                style={{ background: it.accent }}
              />
              <span className="relative font-serif text-xl italic" style={{ color: it.accent }}>
                0{i + 1}
              </span>
              <h3 className="relative mt-10 text-3xl font-semibold tracking-tight">{it.name}</h3>
              <p className="relative mt-2 text-mist">{it.note}</p>
              <motion.span
                aria-hidden
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease, delay: 0.3 + (i % 3) * 0.1 }}
                className="absolute bottom-0 left-0 h-0.5 w-full origin-left"
                style={{ background: it.accent }}
              />
            </motion.article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.9, ease }}
          className="relative overflow-hidden rounded-[2rem] border border-ember/30 bg-gradient-to-br from-ember/[0.08] via-ink-900 to-ink-900 p-8 md:p-14"
        >
          <div className="grid gap-10 md:grid-cols-[1.3fr_1fr] md:items-end">
            <div>
              <p className="mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-mist">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ember opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-ember" />
                </span>
                Case studies in progress
              </p>
              <h2 className="text-4xl font-semibold leading-[0.95] tracking-tightest md:text-6xl">
                <RevealText
                  lines={[
                    "Full write-ups,",
                    <span key="a" className="font-serif font-normal italic text-ember">coming soon.</span>,
                  ]}
                />
              </h2>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-mist">
                We are writing up recent projects with our clients&rsquo; permission. Until then, book a
                call and we will walk you through work relevant to your industry, numbers included.
              </p>
            </div>
            <div className="md:justify-self-end">
              <PillButton href="/contact">Ask to see our work</PillButton>
            </div>
          </div>
        </motion.div>
      </section>
    </>
  );
}
