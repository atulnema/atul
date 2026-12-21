"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { SectionLabel } from "./ui";

const defaultText =
  "Most agencies sell activity. We sell outcomes. Every campaign, page and post we ship is measured against one question: did it grow your business? If it did not, we fix it.";
const defaultHighlights = ["outcomes.", "grow", "fix"];

function Word({
  children,
  progress,
  range,
  highlights,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  highlights: string[];
}) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  const highlight = highlights.some((w) => children.startsWith(w));
  return (
    <motion.span style={{ opacity }} className={`mr-[0.25em] inline-block ${highlight ? "font-serif italic text-ember" : ""}`}>
      {children}
    </motion.span>
  );
}

export default function Manifesto({
  label = "Our belief",
  text = defaultText,
  highlights = defaultHighlights,
}: {
  label?: string;
  text?: string;
  highlights?: string[];
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");

  return (
    <section className="mx-auto max-w-7xl px-5 py-32 md:px-8 md:py-44">
      <SectionLabel>{label}</SectionLabel>
      <p ref={ref} className="max-w-5xl text-3xl font-medium leading-[1.15] tracking-tight md:text-6xl">
        {words.map((w, i) => (
          <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} highlights={highlights}>
            {w}
          </Word>
        ))}
      </p>
    </section>
  );
}
