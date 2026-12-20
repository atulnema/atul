"use client";

import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { heroDelay } from "@/lib/intro";
import { ease } from "./ui";

/** Shared animated hero for inner pages: masked title lines, drifting orbs, scroll fade. */
export default function PageHero({
  eyebrow,
  lines,
  intro,
  accent = "steel",
  children,
}: {
  eyebrow: string;
  lines: React.ReactNode[];
  intro?: string;
  accent?: "steel" | "ember";
  children?: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const [D] = useState(heroDelay);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 40, damping: 20 });
  const sy = useSpring(my, { stiffness: 40, damping: 20 });
  const orbX = useTransform(sx, (v) => v * 70);
  const orbY = useTransform(sy, (v) => v * 70);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      onPointerMove={(e) => {
        mx.set(e.clientX / window.innerWidth - 0.5);
        my.set(e.clientY / window.innerHeight - 0.5);
      }}
      className="relative overflow-hidden pb-20 pt-40 md:pb-28 md:pt-52"
    >
      <div className="bg-grid absolute inset-0" aria-hidden />
      <motion.div
        aria-hidden
        style={{ x: orbX, y: orbY }}
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.8, ease, delay: D - 0.3 }}
        className={`absolute -right-24 -top-24 h-[30rem] w-[30rem] rounded-full blur-[120px] ${
          accent === "steel" ? "bg-steel/35" : "bg-ember/20"
        }`}
      />

      <motion.div style={{ y, opacity }} className="relative mx-auto max-w-7xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease, delay: D }}
          className="mb-8 flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-mist"
        >
          <motion.span
            initial={{ width: 0 }}
            animate={{ width: 40 }}
            transition={{ duration: 0.8, ease, delay: D + 0.1 }}
            className="h-px bg-ember"
          />
          {eyebrow}
        </motion.div>

        <h1 className="text-[13vw] font-semibold leading-[0.92] tracking-tightest sm:text-[9vw] lg:text-[7.5rem]">
          {lines.map((line, i) => (
            <span key={i} className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className="block"
                initial={{ y: "110%", rotate: 3 }}
                animate={{ y: "0%", rotate: 0 }}
                transition={{ duration: 1.1, ease, delay: D + 0.1 + i * 0.1 }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        {(intro || children) && (
          <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            {intro && (
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease, delay: D + 0.45 }}
                className="max-w-xl text-lg leading-relaxed text-mist"
              >
                {intro}
              </motion.p>
            )}
            {children && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease, delay: D + 0.6 }}
              >
                {children}
              </motion.div>
            )}
          </div>
        )}
      </motion.div>
    </section>
  );
}
