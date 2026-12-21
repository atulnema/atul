"use client";

import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ease } from "./ui";

/**
 * The brand reveal film. The frame grows from an inset card to full-bleed as you scroll.
 * It plays muted while on screen (browsers block autoplay with sound); the sound button
 * restarts it from the top with audio.
 */
export default function BrandFilm() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(sectionRef, { margin: "-20% 0px -20% 0px" });
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end end"] });
  const scale = useTransform(scrollYProgress, [0, 0.65], [0.62, 1]);
  const radius = useTransform(scrollYProgress, [0, 0.65], [40, 0]);
  // Function form on purpose: Framer hands plain opacity ranges to the browser's native
  // ScrollTimeline, which maps this sticky section's range differently from the JS value.
  const captionOpacity = useTransform(scrollYProgress, (v) => Math.min(1, Math.max(0, (v - 0.45) / 0.3)));
  const captionY = useTransform(scrollYProgress, [0.45, 0.75], [40, 0]);

  // Play while visible, pause when scrolled away.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (inView && (!reduce || !muted)) {
      v.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    } else {
      v.pause();
      setPlaying(false);
    }
  }, [inView, reduce, muted]);

  function toggleSound() {
    const v = videoRef.current;
    if (!v) return;
    if (muted) {
      v.currentTime = 0;
      v.muted = false;
      setMuted(false);
      v.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      v.muted = true;
      setMuted(true);
    }
  }

  return (
    <section ref={sectionRef} aria-label="Brand film" className="relative h-[180vh]">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        <motion.div
          style={{ scale, borderRadius: radius }}
          className="relative h-full w-full overflow-hidden bg-ink-900 will-change-transform"
        >
          <video
            ref={videoRef}
            src="/brand/alphastrix-reveal.mp4"
            poster="/brand/alphastrix-reveal-poster.jpg"
            muted
            loop
            playsInline
            preload="metadata"
            className="absolute inset-0 h-full w-full object-cover"
            aria-label="Alphastrix Digital logo reveal: the owl's eyes ignite in orange light"
          />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />

          <motion.div
            style={{ opacity: captionOpacity, y: captionY }}
            className="absolute inset-x-0 bottom-0 flex flex-col gap-6 p-6 md:flex-row md:items-end md:justify-between md:p-12"
          >
            <div>
              <p className="mb-3 flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-mist">
                <span className="h-1.5 w-1.5 rounded-full bg-ember" /> Brand film · 0:10
              </p>
              <h2 className="text-4xl font-semibold leading-[0.95] tracking-tightest md:text-7xl">
                We see what
                <br />
                <span className="font-serif font-normal italic text-ember">others miss.</span>
              </h2>
            </div>

            <button
              onClick={toggleSound}
              data-cursor={muted ? "Sound on" : "Mute"}
              aria-pressed={!muted}
              aria-label={muted ? "Play the film with sound" : "Mute the film"}
              className="group inline-flex items-center gap-4 self-start rounded-full border border-bone/20 bg-ink/50 py-2 pl-2 pr-6 backdrop-blur-md transition-colors hover:border-ember md:self-auto"
            >
              <span className="grid h-12 w-12 place-items-center rounded-full bg-ember text-ink">
                {muted ? (
                  <svg viewBox="0 0 16 16" className="ml-0.5 h-4 w-4" fill="currentColor" aria-hidden>
                    <path d="M4 2.5v11l9-5.5-9-5.5Z" />
                  </svg>
                ) : (
                  <span className="flex h-4 items-end gap-[3px]" aria-hidden>
                    {[0, 1, 2, 3].map((i) => (
                      <motion.span
                        key={i}
                        className="w-[3px] rounded-full bg-ink"
                        animate={playing ? { height: ["30%", "100%", "45%", "80%", "30%"] } : { height: "30%" }}
                        transition={playing ? { duration: 0.9, repeat: Infinity, delay: i * 0.12, ease: "easeInOut" } : { duration: 0.3 }}
                      />
                    ))}
                  </span>
                )}
              </span>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={muted ? "on" : "off"}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease }}
                  className="text-sm font-medium"
                >
                  {muted ? "Play with sound" : "Mute"}
                </motion.span>
              </AnimatePresence>
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
