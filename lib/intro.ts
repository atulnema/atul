// Tracks whether the first-load preloader has finished, so later page visits
// skip the long intro delay and use the shorter page-transition timing instead.

/** Seconds the preloader runs before the first page is revealed. */
export const INTRO_DURATION = 2.1;
/** Seconds the page-transition curtain takes to clear on client navigation. */
export const TRANSITION_DURATION = 0.55;

let introDone = false;
const listeners = new Set<() => void>();

export function markIntroDone() {
  introDone = true;
  listeners.forEach((fn) => fn());
  listeners.clear();
}

/** Runs `fn` once the intro has finished (immediately if it already has). */
export function onIntroDone(fn: () => void) {
  if (introDone) fn();
  else listeners.add(fn);
  return () => listeners.delete(fn);
}

export function isIntroDone() {
  return introDone;
}

/** Delay before a page's hero should start animating, read once on mount. */
export function heroDelay() {
  return introDone ? TRANSITION_DURATION : INTRO_DURATION + 0.35;
}
