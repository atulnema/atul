// Word times come from the aligned Hindi voiceover (scripts/voice/align.py writes words.json)
import words from "./words.json";
/** Start time of a spoken word in a scene. cue("s2","Best"), or cue("s2","Filter",1) for the second one. end=true gives its end. */
export function cue(id, word, nth = 0, end = false) {
  const clean = (x) => x.replace(/[।,?!]/g, ""); const m = words[id].filter((x) => clean(x.w) === word);
  if (!m[nth]) throw new Error(`cue not found: ${id} ${word} ${nth}`);
  return end ? m[nth].t1 : m[nth].t0;
}
export const voEnd = (id) => words[id].at(-1).t1;
export { words };
