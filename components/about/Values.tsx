"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { values } from "@/lib/site";
import { RevealText, SectionLabel, ease } from "../ui";

const icons: Record<string, React.ReactNode> = {
  target: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
    </>
  ),
  chat: <path d="M4 5h16v11H9l-5 4V5Z" />,
  hands: <path d="M7 11V6a2 2 0 1 1 4 0v5m0-1V4a2 2 0 1 1 4 0v6m0-1a2 2 0 1 1 4 0v4a7 7 0 0 1-7 7h-1a7 7 0 0 1-6-3.5L3 13a2 2 0 0 1 3.4-2L7 12" />,
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9S14.5 18.5 12 21c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3Z" />
    </>
  ),
};

function TiltCard({ v, i }: { v: (typeof values)[number]; i: number }) {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [10, -10]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-10, 10]), { stiffness: 200, damping: 20 });
  const glowX = useTransform(mx, (v) => `${v * 100}%`);
  const glowY = useTransform(my, (v) => `${v * 100}%`);
  const glow = useTransform(
    [glowX, glowY],
    ([x, y]) => `radial-gradient(320px circle at ${x} ${y}, rgba(79,134,176,0.22), transparent 65%)`,
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, ease, delay: i * 0.1 }}
      style={{ perspective: 900 }}
    >
      <motion.article
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          mx.set((e.clientX - r.left) / r.width);
          my.set((e.clientY - r.top) / r.height);
        }}
        onPointerLeave={() => {
          mx.set(0.5);
          my.set(0.5);
        }}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="group relative h-full overflow-hidden rounded-3xl border border-bone/10 bg-ink-900 p-8"
      >
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: glow }}
        />
        <div style={{ transform: "translateZ(40px)" }} className="relative">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-ember/10 text-ember">
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              {icons[v.icon]}
            </svg>
          </span>
          <h3 className="mt-10 text-2xl font-semibold tracking-tight">{v.title}</h3>
          <p className="mt-3 leading-relaxed text-mist">{v.body}</p>
        </div>
      </motion.article>
    </motion.div>
  );
}

export default function Values() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 md:px-8">
      <SectionLabel>What we stand for</SectionLabel>
      <h2 className="mb-16 text-5xl font-semibold leading-[0.95] tracking-tightest md:text-7xl">
        <RevealText
          lines={[
            "Four rules we",
            <>
              never <span className="font-serif font-normal italic text-ember">bend.</span>
            </>,
          ]}
        />
      </h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {values.map((v, i) => (
          <TiltCard key={v.title} v={v} i={i} />
        ))}
      </div>
    </section>
  );
}
