"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useCallback, useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { work, type CaseStudy } from "@/lib/site";
import { setScrollLocked } from "../SmoothScroll";
import { Arrow, PillButton, ease } from "../ui";

const filters = ["All", ...Array.from(new Set(work.map((w) => w.industry)))];

function Card({ item, index, onOpen }: { item: CaseStudy; index: number; onOpen: () => void }) {
  return (
    <motion.button
      layout
      layoutId={`case-${item.slug}`}
      onClick={onOpen}
      data-cursor="Open"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.6, ease }}
      className={`group relative block w-full overflow-hidden rounded-3xl border border-bone/10 text-left ${
        index % 3 === 0 ? "md:col-span-2 aspect-[4/3] md:aspect-[16/9]" : "aspect-[4/5] md:aspect-auto"
      }`}
    >
      <motion.div layoutId={`case-bg-${item.slug}`} className="absolute inset-0 overflow-hidden">
        <div
          className={`absolute inset-0 bg-gradient-to-br ${item.gradient} transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110`}
        />
      </motion.div>
      <div className="bg-grid absolute inset-0 opacity-60" />
      <span className="text-outline absolute -right-3 top-3 select-none text-[8rem] font-semibold leading-none tracking-tightest md:text-[10rem]">
        0{work.indexOf(item) + 1}
      </span>
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/70 to-transparent p-6 pt-24 md:p-8">
        <p className="text-xs uppercase tracking-[0.2em] text-bone/60">
          {item.industry} · {item.year}
        </p>
        <div className="mt-3 flex items-end justify-between gap-4">
          <div>
            <motion.h3 layoutId={`case-title-${item.slug}`} className="text-3xl font-semibold tracking-tight md:text-4xl">
              {item.client}
            </motion.h3>
            <p className="mt-2 font-serif text-2xl italic text-ember">{item.result}</p>
          </div>
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-bone text-ink transition-transform duration-500 group-hover:-rotate-45">
            <Arrow className="h-4 w-4" />
          </span>
        </div>
      </div>
    </motion.button>
  );
}

function CaseModal({ item, onClose }: { item: CaseStudy; onClose: () => void }) {
  useEffect(() => {
    setScrollLocked(true);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      setScrollLocked(false);
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[80] grid place-items-center p-3 md:p-8" role="dialog" aria-modal="true" aria-label={item.client}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-ink/80 backdrop-blur-md"
      />
      <motion.article
        layoutId={`case-${item.slug}`}
        transition={{ duration: 0.7, ease }}
        data-lenis-prevent
        className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto overflow-x-hidden rounded-[2rem] border border-bone/10 bg-ink-900"
      >
        <div className="relative h-56 overflow-hidden md:h-72">
          <motion.div layoutId={`case-bg-${item.slug}`} className={`absolute inset-0 bg-gradient-to-br ${item.gradient}`} />
          <div className="bg-grid absolute inset-0 opacity-60" />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-900 to-transparent p-6 pt-20 md:p-10">
            <p className="text-xs uppercase tracking-[0.2em] text-bone/70">
              {item.industry} · {item.services.join(" + ")} · {item.year}
            </p>
            <motion.h2 layoutId={`case-title-${item.slug}`} className="mt-2 text-4xl font-semibold tracking-tight md:text-6xl">
              {item.client}
            </motion.h2>
          </div>
        </div>

        <button
          onClick={onClose}
          aria-label="Close case study"
          className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-ink/70 backdrop-blur transition-colors hover:bg-ember hover:text-ink"
        >
          <span className="absolute h-px w-4 rotate-45 bg-current" />
          <span className="absolute h-px w-4 -rotate-45 bg-current" />
        </button>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0, transition: { delay: 0.35, duration: 0.6, ease } }}
          exit={{ opacity: 0, transition: { duration: 0.15 } }}
          className="p-6 md:p-10"
        >
          <p className="font-serif text-3xl italic leading-snug text-bone/90 md:text-4xl">{item.summary}</p>

          <div className="mt-10 grid grid-cols-3 gap-3">
            {item.metrics.map((m, i) => (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0, transition: { delay: 0.5 + i * 0.1, duration: 0.6, ease } }}
                className="rounded-2xl border border-bone/10 bg-ink/50 p-4 md:p-6"
              >
                <p className="text-2xl font-semibold tracking-tight text-ember md:text-5xl">{m.value}</p>
                <p className="mt-2 text-xs text-mist md:text-sm">{m.label}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 grid gap-10 md:grid-cols-2">
            <div>
              <p className="mb-3 text-xs uppercase tracking-[0.2em] text-mist">The challenge</p>
              <p className="text-lg leading-relaxed text-bone/85">{item.challenge}</p>
            </div>
            <div>
              <p className="mb-3 text-xs uppercase tracking-[0.2em] text-mist">What we did</p>
              <ul className="space-y-3">
                {item.approach.map((a) => (
                  <li key={a} className="flex gap-3 text-lg leading-relaxed text-bone/85">
                    <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-ember" aria-hidden />
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-bone/10 pt-8">
            <p className="text-mist">Want results like these?</p>
            <PillButton href="/contact">Start your project</PillButton>
          </div>
        </motion.div>
      </motion.article>
    </div>
  );
}

export default function WorkGrid() {
  const [filter, setFilter] = useState("All");
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const items = useMemo(() => (filter === "All" ? work : work.filter((w) => w.industry === filter)), [filter]);
  const open = work.find((w) => w.slug === openSlug) ?? null;
  const close = useCallback(() => setOpenSlug(null), []);

  return (
    <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
      <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Filter by industry">
        {filters.map((f) => (
          <button
            key={f}
            role="tab"
            aria-selected={filter === f}
            onClick={() => setFilter(f)}
            className={`relative rounded-full border px-5 py-2.5 text-sm transition-colors ${
              filter === f ? "border-transparent text-ink" : "border-bone/15 text-bone/80 hover:border-bone/40"
            }`}
          >
            {filter === f && (
              <motion.span
                layoutId="work-filter"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
                className="absolute inset-0 rounded-full bg-ember"
              />
            )}
            <span className="relative">{f}</span>
          </button>
        ))}
      </div>

      <LayoutGroup>
        <motion.div layout className="grid auto-rows-[minmax(22rem,auto)] gap-4 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {items.map((item, i) => (
              <Card key={item.slug} item={item} index={i} onOpen={() => setOpenSlug(item.slug)} />
            ))}
          </AnimatePresence>
        </motion.div>

        {mounted &&
          createPortal(
            <AnimatePresence>{open && <CaseModal key={open.slug} item={open} onClose={close} />}</AnimatePresence>,
            document.body,
          )}
      </LayoutGroup>
    </section>
  );
}
