"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { services, type Service } from "@/lib/site";
import { ease } from "../ui";

/**
 * Each service is a full card that sticks to the top while the next one slides over it.
 * Cards underneath shrink and dim slightly, giving a stacked-deck effect.
 */
function StackCard({
  s,
  i,
  total,
  progress,
  stacked,
}: {
  s: Service;
  i: number;
  total: number;
  progress: MotionValue<number>;
  stacked: boolean;
}) {
  const targetScale = 1 - (total - i) * 0.04;
  const scale = useTransform(progress, [i / total, 1], [1, targetScale]);
  const dim = useTransform(progress, [i / total, (i + 1) / total], [0, i === total - 1 ? 0 : 0.35]);

  return (
    <div
      id={s.slug}
      className={`flex justify-center px-5 md:px-8 ${
        stacked ? "sticky top-0 h-screen items-center" : "scroll-mt-24 py-3"
      }`}
    >
      <motion.article
        style={stacked ? { scale, top: `${i * 22 - 40}px` } : undefined}
        className="relative w-full max-w-6xl origin-top overflow-hidden rounded-[2rem] border border-bone/10 bg-ink-900"
      >
        {stacked && (
          <motion.div aria-hidden style={{ opacity: dim }} className="pointer-events-none absolute inset-0 z-10 bg-ink" />
        )}
        <div
          aria-hidden
          className="absolute -right-32 -top-32 h-96 w-96 rounded-full blur-[110px]"
          style={{ background: `${s.accent}33` }}
        />
        <div className="relative grid gap-10 p-8 md:grid-cols-[1.1fr_1fr] md:p-14">
          <div>
            <div className="flex items-center gap-4">
              <span className="font-serif text-2xl italic" style={{ color: s.accent }}>
                {s.no}
              </span>
              <span className="h-px w-12 bg-bone/20" />
              <span className="text-xs uppercase tracking-[0.2em] text-mist">{s.short}</span>
            </div>
            <h2 className="mt-8 text-5xl font-semibold leading-[0.95] tracking-tightest md:text-7xl">{s.title}</h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-mist">{s.body}</p>
            <div className="mt-8 flex flex-wrap gap-2">
              {s.tags.map((t) => (
                <span key={t} className="rounded-full border border-bone/15 px-3 py-1 text-xs text-bone/80">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-8 rounded-3xl border border-bone/10 bg-ink/60 p-6 md:p-8">
            <div>
              <p className="mb-5 text-xs uppercase tracking-[0.2em] text-mist">What you get</p>
              <ul className="space-y-3">
                {s.deliverables.map((d, k) => (
                  <motion.li
                    key={d}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.6, ease, delay: 0.1 + k * 0.07 }}
                    className="flex items-start gap-3"
                  >
                    <span
                      className="mt-1.5 grid h-4 w-4 shrink-0 place-items-center rounded-full text-[9px] font-bold text-ink"
                      style={{ background: s.accent }}
                      aria-hidden
                    >
                      ✓
                    </span>
                    <span className="text-bone/90">{d}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
            <div className="border-t border-bone/10 pt-6">
              <p className="text-xs uppercase tracking-[0.2em] text-mist">The outcome</p>
              <p className="mt-2 font-serif text-2xl italic leading-snug">{s.outcome}</p>
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export default function ServiceStack() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // The stacked-deck effect needs room: on small or short screens the cards simply scroll.
  const [stacked, setStacked] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px) and (min-height: 720px)");
    const update = () => setStacked(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <section ref={ref} aria-label="Our services" className="relative">
      {services.map((s, i) => (
        <StackCard key={s.slug} s={s} i={i} total={services.length} progress={scrollYProgress} stacked={stacked} />
      ))}
    </section>
  );
}
