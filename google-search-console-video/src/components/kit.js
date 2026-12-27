// Animation kit: every helper writes to one paused GSAP timeline, so any frame can be rendered on its own.
import gsap from "gsap";
export const tl = gsap.timeline({ paused: true, defaults: { lazy: false } });
export { gsap };

const parse = (sel) => { const [tag, ...cls] = sel.split("."); return [tag || "div", cls.join(" ")]; };
/** h("div.card", {style, html, text, ...attrs}, ...children) */
export function h(sel, opt = {}, ...kids) {
  const [tag, cls] = parse(sel); const el = document.createElement(tag); if (cls) el.className = cls;
  for (const [k, v] of Object.entries(opt)) {
    if (k === "style") Object.assign(el.style, v); else if (k === "html") el.innerHTML = v; else if (k === "text") el.textContent = v;
    else el.setAttribute(k, v);
  }
  kids.flat().forEach((c) => c != null && el.append(c)); return el;
}
const NS = "http://www.w3.org/2000/svg";
export function s(tag, attrs = {}, ...kids) {
  const el = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  kids.flat().forEach((c) => c != null && el.append(c)); return el;
}
export const add = (parent, ...kids) => { parent.append(...kids.flat()); return kids[0]; };

const touched = new WeakMap();
/** Tween with an explicit start state. The first tween of a property also sets its state before the tween begins. */
export function A(el, t, d, from, to, ease = "expo.out") {
  const els = el instanceof Element ? [el] : [...el];
  els.forEach((e) => {
    const seen = touched.get(e) || new Set(); const first = !Object.keys(to).some((k) => seen.has(k)); Object.keys(to).forEach((k) => seen.add(k)); touched.set(e, seen);
    if (from) tl.fromTo(e, from, { ...to, duration: d, ease, immediateRender: first, overwrite: false }, t);
    else tl.to(e, { ...to, duration: d, ease, overwrite: false }, t);
  });
  return el;
}
/** Staggered A(): i-th element starts at t + i*gap */
export const AS = (els, t, gap, d, from, to, ease) => [...els].forEach((e, i) => A(e, t + i * gap, d, typeof from === "function" ? from(i) : from, typeof to === "function" ? to(i) : to, ease));
export const S = (el, t, props) => tl.set(el, { ...props, immediateRender: false }, t);
/** Drive a function with eased progress 0..1. Works on any seek because the value is written through a setter. */
export function D(t, d, fn, ease = "none") {
  const o = { _p: 0, get p() { return this._p; }, set p(v) { this._p = v; fn(v); } };
  fn(0); tl.fromTo(o, { p: 0 }, { p: 1, duration: d, ease, immediateRender: false }, t);
}
export const lerp = (a, b, p) => a + (b - a) * p;
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/** Split text into characters or words, each in its own inline-block span. Hindi must only be split by word. */
export function split(el, mode = "chars") {
  const text = el.textContent; el.textContent = ""; const out = [];
  text.split(" ").forEach((w, i, arr) => {
    const ws = h("span.w"); if (mode === "chars") [...w].forEach((c) => { const sp = h("span.c", { text: c }); ws.append(sp); out.push(sp); }); else { ws.textContent = w; if (i < arr.length - 1) ws.style.marginRight = ".28em"; out.push(ws); }
    el.append(ws); if (mode === "chars" && i < arr.length - 1) el.append(" ");
  });
  return out;
}
/** Type text; pass one time per character, or a start and end. */
export function type(el, text, t0, t1, caret = true) {
  const chars = [...text]; const body = h("span"), car = h("span.caret"); el.append(body); if (caret) el.append(car);
  D(t0, t1 - t0, (p) => { const n = Math.round(p * chars.length); if (body._n !== n) { body._n = n; body.textContent = chars.slice(0, n).join(""); } });
  return { body, car };
}
/** Directional motion blur for one move: peaks at the fastest frame. */
let fid = 0; let defs;
export function blurMove(el, t, d, sx, sy = 0, peak = 0.35) {
  if (!defs) { const svg = s("svg", { width: 0, height: 0, style: "position:absolute" }); defs = s("defs"); svg.append(defs); document.getElementById("film").append(svg); }
  const id = "mb" + fid++; const g = s("feGaussianBlur", { stdDeviation: "0 0", edgeMode: "none" });
  defs.append(s("filter", { id, x: "-30%", y: "-30%", width: "160%", height: "160%", "color-interpolation-filters": "sRGB" }, g));
  D(t, d, (p) => {
    const k = p <= 0 || p >= 1 ? 0 : p < peak ? Math.sin((p / peak) * Math.PI / 2) : Math.cos(((p - peak) / (1 - peak)) * Math.PI / 2) ** 2;
    if (k < 0.02) { if (el._mb === id) { el.style.filter = ""; el._mb = null; } return; }
    g.setAttribute("stdDeviation", `${(sx * k).toFixed(2)} ${(sy * k).toFixed(2)}`); el._mb = id; el.style.filter = `url(#${id})`;
  });
}
export const fmt = (n) => Math.round(n).toLocaleString("en-IN");
export function count(el, t, d, a, b, f = fmt, ease = "power3.out") { D(t, d, (p) => { const v = f(lerp(a, b, p)); if (el.textContent !== v) el.textContent = v; }, ease); }
/** Camera shake on an impact, decays to rest. */
export function shake(el, t, amp = 14, d = 0.45, seed = 1) {
  const r = rng(seed), a = r() * 6, b = r() * 6;
  D(t, d, (p) => { const k = p >= 1 || p <= 0 ? 0 : amp * (1 - p) ** 2.2; el.style.translate = k ? `${(Math.sin(p * 34 + a) * k).toFixed(2)}px ${(Math.cos(p * 29 + b) * k).toFixed(2)}px` : ""; });
}
/** Draw an SVG path on. */
export function draw(path, t, d, ease = "power2.inOut") { path.setAttribute("pathLength", "1"); path.style.strokeDasharray = "1 1"; A(path, t, d, { strokeDashoffset: 1.001 }, { strokeDashoffset: 0 }, ease); }

/** Sound cues are declared next to the motion they belong to and exported by scripts/export_cues.mjs */
export const sound = []; export const snd = (name, t, g = -12, opt = {}) => sound.push({ s: name, t: +t.toFixed(3), g, ...opt });
