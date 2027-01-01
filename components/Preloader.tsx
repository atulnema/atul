"use client";

import { AnimatePresence, animate, motion, useMotionValue, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import { INTRO_DURATION, markIntroDone } from "@/lib/intro";
import { OWL_BODY, OWL_EYES, OWL_VIEWBOX } from "@/lib/brand";
import { Wordmark } from "./Brand";
import { ease } from "./ui";

/**
 * First-visit intro, echoing the brand reveal film: the owl outline draws itself,
 * fills in, then the eyes ignite. Lives in the root layout, so it runs once per visit.
 */
export default function Preloader() {
  const [done, setDone] = useState(false);
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v).toString().padStart(3, "0"));

  useEffect(() => {
    document.documentElement.style.overflow = "hidden";
    const controls = animate(count, 100, {
      duration: INTRO_DURATION - 0.3,
      ease: [0.65, 0, 0.35, 1],
      onComplete: () => {
        markIntroDone();
        setDone(true);
      },
    });
    return () => {
      controls.stop();
      document.documentElement.style.overflow = "";
    };
  }, [count]);

  return (
    <AnimatePresence
      onExitComplete={() => {
        document.documentElement.style.overflow = "";
        // The browser's jump to a #hash happens while scroll is locked and before
        // pinned sections measure themselves, so redo it once the intro is gone.
        const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
        target?.scrollIntoView({ behavior: "instant" });
      }}
    >
      {!done && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden bg-ink p-6 md:p-10"
          exit={{ y: "-100%", borderBottomLeftRadius: "50% 20%", borderBottomRightRadius: "50% 20%" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Light rays, as in the reveal film */}
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-2/3 opacity-60">
            <div className="absolute left-1/2 top-[-20%] h-full w-[60vw] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(79,134,176,0.35),transparent_65%)]" />
          </div>

          <div className="relative flex justify-between text-xs uppercase tracking-[0.25em] text-mist">
            <span>Alphastrix Digital</span>
            <span>Loading growth</span>
          </div>

          <div className="absolute inset-0 flex flex-col items-center justify-center gap-6">
            <svg viewBox={OWL_VIEWBOX} className="h-36 w-auto overflow-visible md:h-48" aria-hidden>
              <motion.path
                d={OWL_BODY}
                fillRule="evenodd"
                stroke="#A9B3B6"
                strokeWidth={6}
                initial={{ pathLength: 0, fill: "rgba(138,150,154,0)" }}
                animate={{ pathLength: 1, fill: "rgba(138,150,154,1)" }}
                transition={{
                  pathLength: { duration: 1.05, ease: [0.65, 0, 0.35, 1] },
                  fill: { duration: 0.4, delay: 0.85 },
                }}
              />
              <motion.path
                d={OWL_EYES}
                fill="#F47615"
                fillRule="evenodd"
                initial={{ opacity: 0, filter: "drop-shadow(0 0 0px rgba(244,118,21,0))" }}
                animate={{ opacity: 1, filter: "drop-shadow(0 0 28px rgba(244,118,21,0.95))" }}
                transition={{ duration: 0.35, delay: 1.1, ease: "easeOut" }}
              />
            </svg>
            <motion.div
              initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.6, ease, delay: 0.9 }}
            >
              <Wordmark className="h-10 w-auto md:h-12" />
            </motion.div>
          </div>

          <div className="relative flex items-end justify-between">
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease }}
                className="font-serif text-3xl italic text-bone md:text-5xl"
              >
                Built to grow.
              </motion.p>
            </div>
            <motion.span className="font-sans text-5xl font-semibold tabular-nums tracking-tightest text-ember md:text-7xl">
              {rounded}
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
