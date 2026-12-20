"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { onIntroDone } from "@/lib/intro";

let instance: Lenis | null = null;

/** Pause or resume smooth scrolling, e.g. while a modal is open. */
export function setScrollLocked(locked: boolean) {
  if (instance) {
    if (locked) instance.stop();
    else instance.start();
  } else {
    document.documentElement.style.overflow = locked ? "hidden" : "";
  }
}

export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, anchors: { offset: -110 } });
    instance = lenis;
    lenis.stop(); // stay put while the preloader runs
    const off = onIntroDone(() => lenis.start());

    let raf = requestAnimationFrame(function loop(t) {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    });

    return () => {
      off();
      cancelAnimationFrame(raf);
      lenis.destroy();
      instance = null;
    };
  }, []);

  // Each new page starts at the top, or at the #section the link pointed to.
  useEffect(() => {
    const lenis = instance;
    if (!lenis) return;
    const hash = window.location.hash;
    if (!hash) {
      lenis.scrollTo(0, { immediate: true, force: true });
      return;
    }
    const id = setTimeout(() => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) lenis.scrollTo(el, { offset: -20, force: true, duration: 1.4 });
    }, 700);
    return () => clearTimeout(id);
  }, [pathname]);

  return null;
}
