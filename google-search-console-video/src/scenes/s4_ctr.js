// Scene 4, 27-38 s. High impressions, low CTR, better snippet.
import { snd, h, s, add, A, AS, S, D, blurMove, lerp, clamp, shake, type, count } from "../components/kit.js";
import { cue, voEnd } from "../config/cues.js";
import { title, titleOut, keyword } from "../typography/titles.js";
import { illustrative, cursor } from "../components/gsc.js";
import { C } from "../config/theme.js";

export default function (sc) {
  const t0 = 27, t1 = 38; S(sc, t0 - 0.4, { display: "block" }); S(sc, t1 + 0.45, { display: "none" });
  const tHi = cue("s4", "High"), tLo = cue("s4", "Low"), dock = Math.min(tHi - 0.05, t0 + 1.25), tPg = cue("s4", "ऐसे"), tG = cue("s4", "Google"), tBut = cue("s4", "लेकिन", 1), tNo = cue("s4", "नहीं"), tNow = cue("s4", "अब"), tT = cue("s4", "Title"), tM = cue("s4", "Meta"), tB = cue("s4", "बेहतर");
  const T = title(sc, { n: 3, lines: ["LOW CTR", "OPPORTUNITY"], size: 136, color: C.violet, cover: "drop", treat: "sink", t: t0 + 0.02, dock, ly: 900 });
  const cam = add(sc, h("div.cam"));
  S(cam, 0, { visibility: "hidden" }); S(cam, t0 + 0.3, { visibility: "visible" });

  for (let i = 0; i < 9; i++) snd("tick", tHi + 0.02 + i * 0.085 + i * i * 0.004, -25 + i * 0.4); snd("down", tLo + 0.25, -14); snd("hit_short", tLo + 0.6, -9); snd("whoosh_tile3", tPg, -13); snd("marker", tG + 0.05, -20); snd("whoosh_tile4", tNow + 0.2, -15); for (let i = 0; i < 8; i++) { snd("key" + (1 + i % 3), tT + 0.05 + i * 0.075, -24); snd("key" + (1 + (i + 1) % 3), tM + 0.05 + i * 0.09, -25); }
  // giant opposing numbers with one chart between them
  const a = add(cam, h("div.layer")); const PUR = "#B9A2FF", TEA = "#3FE0C5";
  const n1 = add(a, h("div.kw", { text: "0", style: { left: "96px", top: "506px", fontSize: "230px", letterSpacing: "-.065em", color: "#fff", fontVariantNumeric: "tabular-nums" } })); count(n1, tHi - 0.1, 1.3, 0, 48200, (v) => Math.round(v / 100 * 1) * 100 > 999 ? (Math.round(v / 100) * 100).toLocaleString("en-US") : String(Math.round(v)), "power2.out"); A(n1, dock + 0.36, 0.35, { opacity: 0, y: 70 }, { opacity: 1, y: 0 }, "expo.out");
  keyword(a, "HIGH IMPRESSIONS", { t: tHi, x: 104, y: 738, size: 70, mode: "wipe", color: PUR });
  const v = s("svg", { width: 888, height: 300, viewBox: "0 0 888 300", style: "position:absolute;left:96px;top:836px;overflow:visible" }); a.append(v);
  [10, 150, 290].forEach((y) => v.append(s("line", { x1: 0, x2: 888, y1: y, y2: y, stroke: "#ffffff1c", "stroke-width": 2 })));
  const mk = (f, col, wd) => { const pts = Array.from({ length: 41 }, (_, i) => [i * 22.2, f(i / 40)]); const cl = s("clipPath", { id: "c4" + col.slice(1) }), r = s("rect", { x: -20, y: -60, height: 420, width: 0 }); cl.append(r); const d = "M" + pts.map((p) => p.map((q) => q.toFixed(1)).join(" ")).join("L"); v.append(cl, s("path", { d: d + "L888 300L0 300Z", fill: col, opacity: 0.13, "clip-path": `url(#c4${col.slice(1)})` }), s("path", { d, fill: "none", stroke: col, "stroke-width": wd, "stroke-linecap": "round", "stroke-linejoin": "round", "clip-path": `url(#c4${col.slice(1)})` })); return r; };
  const r1 = mk((p) => 260 - 240 * (p ** 1.5) + Math.sin(p * 22) * 9, PUR, 10), r2 = mk((p) => p < 0.3 ? 120 + Math.sin(p * 40) * 8 : 120 + 158 * clamp((p - 0.3) / 0.22) ** 0.6 + Math.sin(p * 30) * 5 * (p < 0.5 ? 1 : 0.7), TEA, 10);
  D(tHi, 1.1, (p) => r1.setAttribute("width", 920 * p), "power2.inOut"); D(tLo - 0.25, 0.9, (p) => r2.setAttribute("width", 920 * p), "power2.in");
  const n2 = add(a, h("div.kw", { text: "0.9%", style: { left: "560px", top: "1168px", width: "424px", textAlign: "right", fontSize: "176px", letterSpacing: "-.06em", color: TEA, transformOrigin: "100% 100%" } })); A(n2, tLo + 0.28, 0.32, { y: -420, opacity: 0 }, { y: 0, opacity: 1 }, "power4.in"); shake(cam, tLo + 0.6, 16, 0.4, 4);
  keyword(a, "LOW CTR", { t: tLo, x: 104, y: 1214, size: 104, mode: "drop" });
  add(a, h("div.ill.d.abs", { text: "Illustrative data", style: { right: "96px", top: "796px", fontSize: "24px" } }));
  A(a, tPg - 0.18, 0.42, { scale: 1, opacity: 1, transformOrigin: "540px 1080px" }, { scale: 3.2, opacity: 0 }, "power3.in");

  // search results: the page is shown, the click goes elsewhere
  const b = add(cam, h("div.gsc", { style: { left: "96px", top: "476px", width: "888px", height: "800px", transformOrigin: "50% 42%" } }));
  A(b, tPg + 0.02, 0.7, { scale: 0.45, opacity: 0 }, { scale: 1, opacity: 1 }, "expo.out");
  const sb = add(b, h("div.abs", { style: { left: "36px", top: "30px", width: "816px", height: "82px", borderRadius: "41px", border: "2px solid #d5dae2", padding: "0 34px", lineHeight: "78px", fontSize: "33px" }, text: "seo audit checklist" })); illustrative(sb, 606, 27, false, "Example result");
  const res = (y, site, ti, de, faint) => { const r = add(b, h("div.abs", { style: { left: "24px", top: y + "px", width: "840px", padding: "16px 20px", borderRadius: "18px" } })); r.append(h("div", { text: site, style: { fontSize: "26px", color: "#4d5156", marginBottom: "6px" } })); const tt = add(r, h("div", { text: ti, style: { fontSize: "40px", color: "#1a0dab", lineHeight: 1.22, position: "relative" } })), dd = add(r, h("div", { text: de, style: { fontSize: "29px", color: "#4d5156", lineHeight: 1.36, marginTop: "8px", position: "relative" } })); return { r, tt, dd }; };
  const R1 = res(130, "sample-one.example", "Free SEO Audit Checklist (PDF)", "47 checks you can finish in one afternoon."), R2 = res(334, "example.com › blog", "Home | Blog | Page 12", "Welcome to our website. Read more about our services and our company here…"), R3 = res(586, "sample-two.example", "Technical SEO Audit: 9 Steps", "A step by step guide with a free template.");
  const seen = add(b, h("div.abs", { style: { left: "24px", top: "334px", width: "840px", height: "236px", borderRadius: "18px", border: `6px solid ${C.violet}` } })); D(tG - 0.05, 0.4, (p) => { seen.style.clipPath = `inset(-6px ${100 - p * 101}% -6px -6px)`; }, "power3.out");
  // the pointer passes the result without clicking
  const cur = cursor(b, 640, 740, tG + 0.1); cur.move(520, 410, tBut - 0.1, 0.5); cur.move(300, 178, tNo - 0.05, 0.5); cur.click(tNo + 0.52); cur.out(tNow - 0.05);
  A(R1.tt, tNo + 0.52, 0.12, { color: "#1a0dab" }, { color: "#681da8" }, "none");

  // zoom to the snippet, rewrite it
  const z = tNow - 0.05; A(b, z, 0.5, null, { opacity: 0, scale: 1.5 }, "power3.in");
  const card = (y, lab, col) => { const c = add(cam, h("div.gsc", { style: { left: "96px", top: y + "px", width: "888px", height: "330px" } })); c.append(h("div.abs", { text: lab, style: { left: "32px", top: "26px", height: "50px", lineHeight: "50px", padding: "0 22px", borderRadius: "25px", background: col, color: "#fff", fontFamily: "Manrope", fontWeight: 800, fontSize: "26px", letterSpacing: ".02em" } }), h("div.abs", { text: "example.com › blog", style: { left: "36px", top: "92px", fontSize: "26px", color: "#4d5156" } })); return c; };
  const B1 = card(476, "BEFORE", "#7b8494"), B2 = card(826, "AFTER", "#6a45e8");
  const line = (c, y, sz, col, tx) => add(c, h("div.abs", { style: { left: "36px", top: y + "px", width: "816px", fontSize: sz + "px", lineHeight: 1.3, color: col }, text: tx || "" }));
  line(B1, 130, 44, "#1a0dab", "Home | Blog | Page 12"); line(B1, 196, 30, "#4d5156", "Welcome to our website. Read more about our services and our company here…");
  A(B1, z + 0.22, 0.6, { y: 260, scale: 0.8, opacity: 0 }, { y: 0, scale: 1, opacity: 1 }, "expo.out"); A(B2, tT - 0.35, 0.55, { y: -350, opacity: 0 }, { y: 0, opacity: 1 }, "expo.out"); B2.style.zIndex = -1; A(B1, tT, 0.4, null, { opacity: 0.55 }, "power1.out");
  const hl = (y, hh, t, d) => { const m = add(B2, h("div.abs", { style: { left: "24px", top: y + "px", width: "840px", height: hh + "px", background: "#ece6ff", borderRadius: "12px", transformOrigin: "0 50%" } })); A(m, t, d, { scaleX: 0 }, { scaleX: 1 }, "expo.out"); };
  hl(126, 68, tT - 0.05, 0.4); hl(198, 98, tM - 0.05, 0.4);
  const te = line(B2, 130, 44, "#1a0dab"), de = line(B2, 202, 30, "#3c4043"); type(te, "SEO Audit Checklist: 12 Steps", tT + 0.02, tM - 0.05, false); type(de, "Follow 12 clear steps to find and fix the SEO issues on your site.", tM + 0.02, tM + 0.85, false);
  keyword(cam, "BETTER SNIPPET", { t: tB - 0.1, y: 1206, size: 101, mode: "flip" });
  titleOut(T, t1 - 0.2); A(cam, t1 - 0.3, 0.42, { y: 0 }, { y: 0 }, "none");
}
