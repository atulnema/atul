// Chapter titles. A full-bleed colour panel carries the title, then folds into the number tile of the header.
import { snd, h, add, A, AS, S, D, split, blurMove, shake, rng, lerp } from "../components/kit.js";

const INK = "#06121C";
const covers = {
  bars(w, t, col) { for (let i = 0; i < 8; i++) { const b = add(w, h("div.abs", { style: { left: "-10px", width: "1100px", top: i * 240 + "px", height: "241px", background: col, transformOrigin: i % 2 ? "100% 50%" : "0 50%" } })); A(b, t + i * 0.018, 0.3, { scaleX: 0 }, { scaleX: 1 }, "power3.inOut"); } return 0.44; },
  halves(w, t, col) { [["0px", -1100], ["540px", 1100]].forEach(([l, x]) => { const b = add(w, h("div.abs", { style: { left: l, width: "541px", top: 0, height: "1920px", background: col } })); A(b, t, 0.34, { x }, { x: 0 }, "power4.in"); }); return 0.35; },
  drop(w, t, col) { const b = add(w, h("div.layer", { style: { background: col } })); A(b, t, 0.36, { yPercent: -101 }, { yPercent: 0 }, "power3.in"); return 0.37; },
  rise(w, t, col) { for (let i = 0; i < 5; i++) { const b = add(w, h("div.abs", { style: { left: i * 216 + "px", width: "217px", top: 0, height: "1921px", background: col } })); A(b, t + i * 0.03, 0.32, { yPercent: 101 }, { yPercent: 0 }, "power3.inOut"); } return 0.46; },
  turn(w, t, col) { const b = add(w, h("div.layer", { style: { background: col } })); D(t, 0.36, (p) => { const k = 50 * (1 - p); b.style.clipPath = p <= 0 ? "inset(0 50% 0 50%)" : `polygon(${k}% ${-20 * (1 - p)}%, ${100 - k}% ${25 * (1 - p)}%, ${100 - k}% ${100 - 25 * (1 - p)}%, ${k}% ${100 + 20 * (1 - p)}%)`; }, "power3.inOut"); return 0.37; },
  iris(w, t, col) { const b = add(w, h("div.layer", { style: { background: col } })); D(t, 0.38, (p) => { b.style.clipPath = `circle(${p * 1160}px at 540px 860px)`; }, "power3.in"); return 0.39; },
  tiles(w, t, col) { const r = rng(5); for (let y = 0; y < 10; y++) for (let x = 0; x < 6; x++) { const b = add(w, h("div.abs", { style: { left: x * 180 + "px", top: y * 192 + "px", width: "181px", height: "193px", background: col } })); A(b, t + (y * 0.016 + r() * 0.12), 0.2, { scale: 0 }, { scale: 1 }, "power2.out"); } return 0.5; },
};

const treats = {
  // characters pushed up through a slot from alternating sides
  mask(ls, t) { ls.forEach((l, j) => { const m = h("span.mask", { style: { padding: ".08em 0", margin: "-.08em 0" } }); const cs = split(l); m.append(...l.childNodes); l.append(m); cs.forEach((c, i) => A(c, t + j * 0.12 + i * 0.03, 0.5, { yPercent: i % 2 ? 115 : -115 }, { yPercent: 0 }, "power4.out")); }); },
  // two words collide and snap together
  collide(ls, t) { ls.forEach((l, j) => { A(l, t, 0.3, { x: j ? 1100 : -1100 }, { x: j ? -16 : 16 }, "power3.in"); A(l, t + 0.3, 0.4, null, { x: 0 }, "back.out(3)"); blurMove(l, t, 0.34, 34, 0, 0.8); }); },
  // LOW sinks under its baseline, the second word opens its tracking
  sink(ls, t) { const cs = split(ls[0]); cs.forEach((c, i) => { A(c, t + i * 0.035, 0.34, { y: -1300 }, { y: 0 }, "power3.in"); if (i < 3) A(c, t + 0.42 + i * 0.05, 0.42, null, { y: 26 }, "back.out(2.5)"); }); A(ls[1], t + 0.3, 0.7, { letterSpacing: "-0.42em", opacity: 0 }, { letterSpacing: "-0.045em", opacity: 1 }, "expo.out"); },
  // number reels spin to a stop
  reel(ls, t) { A(ls[0], t, 0.5, { clipPath: "inset(100% 0 0 0)", y: 60 }, { clipPath: "inset(-10% 0 -10% 0)", y: 0 }, "expo.out"); const txt = ls[1].textContent; ls[1].textContent = ""; [...txt].forEach((ch, i) => { if (!/\d/.test(ch)) { const d = add(ls[1], h("span.c", { text: ch })); A(d, t + 0.35, 0.35, { scaleX: 0 }, { scaleX: 1 }, "expo.out"); return; } const col = h("span.c", { style: { position: "relative" } }), n = 10 + i * 3; for (let k = n; k >= 0; k--) col.append(h("span", { text: String((+ch + k) % 10), style: { display: "block", height: "1em" } })); add(ls[1], h("span.c", { style: { height: "1em", overflow: "hidden", verticalAlign: "top" } }, col)); A(col, t + 0.1, 0.6 + i * 0.1, { y: "0em" }, { y: `-${n}em` }, "power3.out"); }); },
  // each line swings in on its own hinge
  hinge(ls, t) { ls.forEach((l, j) => { l.style.transformOrigin = j ? "100% 50%" : "0 50%"; A(l, t + j * 0.1, 0.62, { rotationY: j ? -100 : 100, transformPerspective: 1100, opacity: 0 }, { rotationY: 0, transformPerspective: 1100, opacity: 1 }, "power4.out"); }); },
  // a scanner bar uncovers the title, slices slip sideways as it passes
  scan(ls, t, box, ink) { const bar = add(box, h("div.abs", { style: { left: "80px", top: "870px", width: "8px", height: "330px", background: ink, visibility: "hidden" } })); S(bar, t, { visibility: "visible" }); A(bar, t, 0.62, { x: 0 }, { x: 910 }, "power2.inOut"); S(bar, t + 0.62, { opacity: 0 }); ls.forEach((l) => { const w = 900; D(t, 0.62, (p) => { l.style.clipPath = `inset(-10% calc(100% - ${p * w}px) -10% -2%)`; l.style.transform = p > 0 && p < 1 ? `skewX(${-10 * Math.sin(p * Math.PI)}deg)` : ""; }, "power2.inOut"); }); },
  // letters fly in from scattered fragments and rebuild the word
  rebuild(ls, t) { const r = rng(21); ls.forEach((l, j) => split(l).forEach((c, i) => A(c, t + r() * 0.12 + j * 0.05, 0.62, { x: (r() - 0.5) * 900, y: (r() - 0.5) * 1100, rotation: (r() - 0.5) * 260, scale: 0.3 + r() * 1.4, opacity: 0 }, { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1 }, "expo.out"))); },
};

/** title(scene, { n, lines, size, color, dark, cover, treat, t, dock }) */
export function title(scene, o) {
  const { n, lines, size = 132, color, dark, cover, treat, t, dock } = o; const ink = dark ? INK : "#fff";
  const box = add(scene, h("div.layer", { style: { zIndex: 30 } })), cov = add(box, h("div.layer"));
  const lead = covers[cover](cov, t - 0.3, color); snd("w_" + cover, t - 0.05, -9); snd({ mask: "tick", collide: "hit_punch", sink: "hit_short", reel: "reel", hinge: "flip", scan: "scan", rebuild: "glitch" }[treat], t + { mask: 0.2, collide: 0.4, sink: 0.45, reel: 0.7, hinge: 0.2, scan: 0.62, rebuild: 0.45 }[treat], { mask: -22, collide: -11, sink: -11, reel: -21, hinge: -17, scan: -23, rebuild: -24 }[treat]); snd("hit_air", t + 0.03, -13); snd("dock", dock + 0.26, -15); snd("latch", dock + 0.54, -23);
  const panel = add(box, h("div.layer", { style: { background: color, visibility: "hidden" } })); S(panel, t - 0.3 + lead, { visibility: "visible" }); S(cov, t - 0.3 + lead + 0.05, { display: "none" });
  const inset = (p) => `inset(${292 * p}px ${822 * p}px ${1496 * p}px ${108 * p}px round ${28 * p}px)`;
  D(dock, 0.58, (p) => { panel.style.clipPath = inset(p); }, "expo.inOut");
  // number
  const num = add(box, h("div.num", { text: String(n).padStart(2, "0"), style: { fontSize: "470px", color: ink, left: 0, top: 0 } }));
  A(num, t, 0.5, { x: 84, y: 600, scale: 1, clipPath: "inset(0 0 100% 0)" }, { y: 372, clipPath: "inset(0 -10% -5% -10%)" }, "expo.out");
  A(num, dock, 0.58, null, { x: 128, y: 316, scale: 0.18 }, "expo.inOut");
  // lines
  const grp = add(box, h("div.abs", { style: { left: 0, top: 0, width: "1000px", height: "300px", transformOrigin: "0 0", visibility: "hidden" } })); S(grp, t, { visibility: "visible" }); // never seen before the panel has covered the last scene
  const wrap = add(grp, h("div.abs", { style: { left: "0px", top: "0px" } }));
  const ls = lines.map((x, i) => add(wrap, h("div.tl", { text: x, style: { left: 0, top: i * size * 1.03 + "px", fontSize: size + "px", color: ink } })));
  treats[treat](ls, t + 0.1, box, ink);
  if (treat === "sink") [...ls[0].querySelectorAll(".c")].slice(0, 3).forEach((c) => A(c, dock + 0.06, 0.4, null, { y: 0 }, "power3.inOut")); // level again once it is a header
  const k = 62 / size;
  A(grp, dock, 0.58, { x: 100, y: o.ly || 880, scale: 1 }, { x: 288, y: 293, scale: k }, "expo.inOut");
  if (dark) ls.forEach((l) => A(l, dock + 0.24, 0.12, { color: ink }, { color: "#ffffff" }, "none"));
  return { box, panel, num, grp, lines: ls };
}
/** Header leaves with its scene. */
export const titleOut = (T, t) => { A(T.grp, t, 0.22, null, { opacity: 0 }, "power2.in"); };

/** Kinetic keyword: one of several entrances, always lands and holds still. */
export function keyword(parent, text, { t, x = 108, y = 1170, size = 100, color = "#fff", mode = "slam", out, lead = 0 }) {
  const el = add(parent, h("div.kw", { text, style: { left: x + "px", top: y + "px", fontSize: size + "px", color, transformOrigin: "0 60%" } }));
  t -= lead; const q = { slam: ["hit_punch", 0.24, -12], whip: ["swish", 0.08, -17], rise: ["up", 0.15, -25], drop: ["thud", 0.3, -20], track: ["marker", 0.12, -20], flip: ["flip", 0.15, -18], wipe: ["marker", 0.12, -19] }[mode]; snd(q[0] === "swish" ? "whoosh_tile2" : q[0], t + q[1], q[2]);
  if (mode === "slam") { A(el, t, 0.26, { scale: 2.1, opacity: 0 }, { scale: 1, opacity: 1 }, "power4.in"); blurMove(el, t, 0.3, 10, 10, 0.7); }
  if (mode === "whip") { A(el, t, 0.42, { x: 1000 }, { x: 0 }, "expo.out"); A(el, t, 0.03, { opacity: 0 }, { opacity: 1 }, "none"); blurMove(el, t, 0.32, 44, 0, 0.15); }
  if (mode === "rise") { const cs = split(el); const m = el; m.style.clipPath = "inset(-6% -5% -12% -5%)"; AS(cs, t, 0.022, 0.46, { yPercent: 130 }, { yPercent: 0 }, "expo.out"); }
  if (mode === "drop") { const cs = split(el); AS(cs, t, 0.024, 0.4, { y: -180, opacity: 0, rotation: -14 }, { y: 0, opacity: 1, rotation: 0 }, "back.out(1.6)"); }
  if (mode === "track") A(el, t, 0.6, { letterSpacing: ".5em", opacity: 0 }, { letterSpacing: "-.04em", opacity: 1 }, "expo.out");
  if (mode === "flip") { const ws = split(el, "words"); AS(ws, t, 0.09, 0.5, { rotationX: -100, transformPerspective: 700, transformOrigin: "50% 100%", opacity: 0 }, { rotationX: 0, transformPerspective: 700, transformOrigin: "50% 100%", opacity: 1 }, "power4.out"); }
  if (mode === "wipe") D(t, 0.45, (p) => { el.style.clipPath = `inset(-10% ${100 - p * 104}% -14% -2%)`; }, "power4.out");
  if (out) { A(el, out, 0.18, null, { opacity: 0, y: -26 }, "power2.in"); }
  return el;
}
/** Marker sweep behind a word. */
export function underline(parent, { t, x, y, w, color, h: hh = 12 }) { const u = add(parent, h("div.abs", { style: { left: x + "px", top: y + "px", width: w + "px", height: hh + "px", borderRadius: hh / 2 + "px", background: color, transformOrigin: "0 50%" } })); A(u, t, 0.4, { scaleX: 0 }, { scaleX: 1 }, "expo.out"); return u; }
