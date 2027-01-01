/* Alfastrix shared stage runtime.
 * Contract every custom template must meet (the renderer depends on it):
 *   1. Build ONE paused GSAP timeline that drives every visual change. No CSS transitions, no timers, no Math.random without a seed.
 *   2. Call Stage.register(timeline) once the timeline is fully built.
 * The renderer then seeks the timeline frame by frame, so output is deterministic.
 */
(function () {
  const params = new URLSearchParams(location.search);
  const Stage = {
    params,
    W: 1080, H: 1920,
    SAFE: { top: 220, bottom: 1500, left: 100, right: 980 },

    /** Resolves when every declared font face has loaded. */
    async fontsReady(families) {
      const loads = (families || []).map((f) => document.fonts.load(f));
      await Promise.all(loads);
      await document.fonts.ready;
    },

    /** Shrinks an element's font-size until it fits maxWidth (single line). Returns the final size. */
    fitText(el, maxWidth, maxSize, minSize) {
      let size = maxSize;
      el.style.whiteSpace = 'nowrap';
      el.style.fontSize = size + 'px';
      while (el.scrollWidth > maxWidth && size > minSize) {
        size -= 2;
        el.style.fontSize = size + 'px';
      }
      return size;
    },

    /** Seeded PRNG so any "random" layout is identical on every render. */
    rng(seed) {
      let s = seed >>> 0 || 1;
      return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
    },

    register(timeline, meta) {
      timeline.pause(0);
      window.__STAGE = { timeline, duration: timeline.duration(), meta: meta || {} };
      if (params.has('proof') || (window.SPEC && window.SPEC.__proof)) {
        const tag = document.getElementById('proof-tag');
        if (tag) tag.style.display = 'block';
      }
      if (params.has('guides')) {
        const g = document.getElementById('safe-guide');
        if (g) g.style.display = 'block';
      }
      if (params.has('t')) timeline.seek(parseFloat(params.get('t')));
      else if (params.has('play')) timeline.play(0);
      document.documentElement.dataset.stageReady = '1';
    },

    fail(message) {
      window.__STAGE_ERROR = message;
      document.documentElement.dataset.stageError = message;
      throw new Error(message);
    },
  };
  window.Stage = Stage;
})();
