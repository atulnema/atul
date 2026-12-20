"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";
import { Arrow } from "./ui";

/** Closing call to action shown above the footer on every page except Contact. */
export default function CTABand() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const xA = useTransform(scrollYProgress, [0, 1], ["5%", "-25%"]);
  const xB = useTransform(scrollYProgress, [0, 1], ["-25%", "5%"]);
  const scale = useTransform(scrollYProgress, [0.1, 0.5], [0.7, 1]);

  const row = "Let's grow together ✦ Start a project ✦ ";

  return (
    <section ref={ref} className="relative overflow-hidden py-28 md:py-40">
      <div aria-hidden className="space-y-2 select-none">
        <motion.p style={{ x: xA }} className="whitespace-nowrap text-[13vw] font-semibold leading-none tracking-tightest text-bone/[0.06]">
          {row.repeat(3)}
        </motion.p>
        <motion.p style={{ x: xB }} className="text-outline whitespace-nowrap font-serif text-[13vw] italic leading-none">
          {row.repeat(3)}
        </motion.p>
      </div>

      <div className="absolute inset-0 grid place-items-center">
        <motion.div style={{ scale }}>
          <Link
            href="/contact"
            data-cursor="Let's go"
            className="group relative grid h-48 w-48 place-items-center rounded-full bg-ember text-ink md:h-64 md:w-64"
          >
            <span className="absolute inset-0 animate-[spin_14s_linear_infinite]">
              <svg viewBox="0 0 200 200" className="h-full w-full">
                <defs>
                  <path id="cta-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
                </defs>
                <text className="fill-ink text-[13px] font-medium uppercase tracking-[0.32em]">
                  <textPath href="#cta-circle">Book a free strategy call · Book a free strategy call ·</textPath>
                </text>
              </svg>
            </span>
            <Arrow className="h-10 w-10 -rotate-45 transition-transform duration-500 group-hover:rotate-0 md:h-14 md:w-14" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
