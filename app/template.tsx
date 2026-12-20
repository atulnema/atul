"use client";

import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav } from "@/lib/site";
import { TRANSITION_DURATION, isIntroDone } from "@/lib/intro";

const curtainEase = [0.76, 0, 0.24, 1] as const;

/**
 * Re-mounts on every navigation. On client-side page changes a curtain with the
 * page name sweeps up and away; on the very first load the preloader handles the reveal instead.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [animateIn] = useState(() => isIntroDone());
  const section = "/" + (pathname.split("/")[1] ?? "");
  const label = nav.find((n) => n.href === section)?.label ?? "Alphastrix";

  return (
    <>
      {animateIn && (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[95] flex items-center justify-center bg-ink-900"
          initial={{ y: "0%" }}
          animate={{ y: "-100%", borderBottomLeftRadius: "50% 12%", borderBottomRightRadius: "50% 12%" }}
          transition={{ duration: TRANSITION_DURATION + 0.35, ease: curtainEase, delay: 0.15 }}
        >
          <motion.span
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.45, ease: curtainEase, delay: 0.1 }}
            className="flex items-center gap-4 text-5xl font-semibold tracking-tightest md:text-7xl"
          >
            <span className="h-3 w-3 rounded-full bg-ember" />
            {label}
          </motion.span>
          <motion.span
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.5, ease: curtainEase }}
            className="absolute inset-x-0 bottom-0 h-1 origin-left bg-gradient-to-r from-ember to-steel"
          />
        </motion.div>
      )}
      <motion.div
        initial={animateIn ? { opacity: 0, y: 40 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: animateIn ? 0.3 : 0 }}
      >
        {children}
      </motion.div>
    </>
  );
}
