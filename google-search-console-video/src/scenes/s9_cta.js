// Scene 9, 82-90 s. Cards converge into an analytics symbol, the statement lands, the official logo closes.
import { snd, h, s, add, A, AS, S, D, blurMove, shake, split, draw, clamp, lerp } from "../components/kit.js";
import { cue } from "../config/cues.js";
import { underline } from "../typography/titles.js";
import { makeCards, POS } from "../components/cards7.js";
import { C } from "../config/theme.js";
import { OWL_BODY, OWL_EYES, OWL_VIEWBOX, WORDMARK_VIEWBOX, WORD_ALPHASTRIX, WORD_DIGITAL, WORD_DIGITAL_OFFSET } from "../config/brand.js";

export default function (sc) {
  S(sc, 82.0, { display: "block" });
  const cam = add(sc, h("div.cam"));
  const tData = cue("s9", "Data"), tAise = cue("s9", "ऐसे"), tBr = cue("s9", "Alphastrix"), tFo = cue("s9", "Follow");
  const cards = makeCards(add(cam, h("div.layer")));
  const kk = add(cam, h("div.abs", { style: { left: "96px", top: "312px", fontWeight: 800, fontSize: "108px", letterSpacing: "-.045em", lineHeight: 1, wordSpacing: ".1em", whiteSpace: "nowrap" }, text: "ALL 7 TRICKS" })); A(kk, 82.02, 0.2, { opacity: 1 }, { opacity: 0 }, "power2.in");
  // seven cards become seven bars of one chart
  const hs = [110, 160, 145, 215, 260, 320, 400], bx = 190, bw = 84, gap = 104, base = 820;
  cards.forEach((c, i) => { [...c.children].forEach((k) => A(k, 82.02, 0.14, { opacity: 1 }, { opacity: 0 }, "none")); const p = POS[i]; A(c, 82.06 + i * 0.03, 0.5, { x: 0, y: 0, width: p.w, height: p.h, borderRadius: "28px" }, { x: bx + i * gap - p.x, y: base - hs[i] - p.y, width: bw, height: hs[i], borderRadius: "16px" }, "power3.inOut"); });
  // lens ring completes the symbol
  const v = s("svg", { width: 1080, height: 1920, style: "position:absolute;left:0;top:0;overflow:visible" }), ln = s("path", { d: "M170 700C300 690 380 640 480 590S700 480 880 330", fill: "none", stroke: "#fff", "stroke-width": 14, "stroke-linecap": "round" }), hd = s("path", { d: "M790 318 884 326 868 420", fill: "none", stroke: "#fff", "stroke-width": 14, "stroke-linecap": "round", "stroke-linejoin": "round" }); v.append(ln, hd); cam.append(v); draw(ln, 82.5, 0.5); draw(hd, 82.86, 0.2);

  const top = add(cam, h("div.layer")); const big = (t, y, sz, col) => add(top, h("div.kw", { text: t, style: { left: "104px", top: y + "px", fontSize: sz + "px", color: col || "#fff", transformOrigin: "0 50%" } }));
  // "SEO is not just rank tracking" is struck, then answered
  const a1 = big("SEO IS NOT JUST", 912, 104), a2 = big("RANK TRACKING.", 1024, 104, C.sub); AS(split(a1, "words"), 82.5, 0.07, 0.4, { y: 90, opacity: 0 }, { y: 0, opacity: 1 }, "expo.out"); A(a2, 82.82, 0.4, { x: -1100 }, { x: 0 }, "expo.out"); blurMove(a2, 82.82, 0.3, 36, 0, 0.12);
  const st = add(top, h("div.abs", { style: { left: "96px", top: "1078px", width: "800px", height: "12px", borderRadius: "6px", background: C.warn, transformOrigin: "0 50%" } })); const tSt = Math.min(tData - 0.55, 83.75); A(st, tSt, 0.3, { scaleX: 0 }, { scaleX: 1 }, "power3.inOut");
  const sw = Math.max(tData - 0.1, tSt + 0.4); [a1, a2, st].forEach((e) => A(e, sw - 0.14, 0.16, null, { opacity: 0, y: -40 }, "power2.in"));
  const b1 = big("IT IS", 890, 76, C.sub), b2 = big("DATA-DRIVEN", 966, 138, C.cyan), b3 = big("DECISION MAKING.", 1112, 98);
  A(b1, sw, 0.3, { opacity: 0, x: -60 }, { opacity: 1, x: 0 }, "expo.out"); A(b2, sw + 0.02, 0.24, { scale: 1.9, opacity: 0 }, { scale: 1, opacity: 1 }, "power4.in"); blurMove(b2, sw + 0.02, 0.28, 12, 12, 0.7); shake(cam, sw + 0.26, 12, 0.4, 6); AS(split(b3), sw + 0.28, 0.018, 0.4, { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1 }, "expo.out");
  A(cards, tData + 0.2, 0.01, null, { opacity: 1 }, "none");

  snd("w_turn", 82.3, -12); for (let i = 0; i < 7; i++) snd("tick2", 82.42 + i * 0.035, -22); snd("up", 82.95, -20); snd("whoosh_tile2", 82.9, -17); snd("strike", tSt + 0.15, -13); snd("hit_short", sw + 0.25, -8);
  // logo
  const lo = Math.ceil(Math.max(sw + 1.35, Math.min(tAise + 0.1, 86.35)) * 4 - 0.4) / 4; // on the beat
  [v, top].forEach((e) => A(e, lo - 0.12, 0.25, { opacity: 1 }, { opacity: 0 }, "power2.in"));
  cards.forEach((c, i) => A(c, lo - 0.2 + i * 0.012, 0.36, null, { x: 540 - 42 - POS[i].x, y: 640 - POS[i].y, height: 12, width: 84, opacity: 0 }, "power4.in"));
  const ink = add(cam, h("div.layer", { style: { background: "radial-gradient(90% 55% at 50% 40%, #0d2a3d 0%, #061723 60%, #050f18 100%)" } })); D(lo, 0.55, (p) => { ink.style.clipPath = `circle(${p * 1240}px at 540px 640px)`; }, "power2.inOut");
  snd("suck", lo - 0.02, -12); snd("w_logo", lo + 0.2, -13); snd("sub", lo + 0.1, -12); window.__logoAt = lo;
  const sz = 520, ow = sz * 1335 / 1530, L = add(cam, h("div.abs", { style: { left: 540 - ow / 2 + "px", top: "372px", width: ow + "px", height: sz + "px" } }));
  const sv = s("svg", { viewBox: OWL_VIEWBOX, width: ow, height: sz, style: "position:absolute;left:0;top:0;overflow:visible" }); const ol = s("path", { d: OWL_BODY, fill: "none", stroke: "#8A969A", "stroke-width": 7, "stroke-linejoin": "round" }), body = s("path", { d: OWL_BODY, fill: "#8A969A", "fill-rule": "evenodd" }), eyes = s("path", { d: OWL_EYES, fill: "#F47615", "fill-rule": "evenodd" }); sv.append(ol, body, eyes); L.append(sv);
  draw(ol, lo + 0.02, 0.75, "power2.out"); A(body, lo + 0.55, 0.35, { opacity: 0 }, { opacity: 1 }, "power1.inOut"); const ey = lo + 0.85; snd("shimmer", ey + 0.1, -19); snd("sting", ey + 0.12, -14); A(eyes, ey, 0.08, { opacity: 0 }, { opacity: 1 }, "none");
  const gl = add(L, h("div.abs", { style: { left: "-60px", top: "110px", width: ow + 120 + "px", height: "240px", background: "radial-gradient(closest-side, rgba(244,118,21,.55), transparent)", mixBlendMode: "screen" } })); A(gl, ey, 0.1, { opacity: 0 }, { opacity: 1 }, "none"); A(gl, ey + 0.1, 0.9, null, { opacity: 0.22 }, "power2.out");
  const wm = add(cam, h("div.abs", { style: { left: "150px", top: "936px", width: "780px", height: 780 * 480 / 2085 + "px", overflow: "hidden" } })); const ws = s("svg", { viewBox: WORDMARK_VIEWBOX, width: 780, height: 780 * 480 / 2085, style: "overflow:visible" }); const w1 = s("path", { d: WORD_ALPHASTRIX, fill: "#E4E8E6", "fill-rule": "evenodd" }), w2 = s("path", { d: WORD_DIGITAL, fill: "#8A969A", "fill-rule": "evenodd", transform: `translate(${WORD_DIGITAL_OFFSET.x} ${WORD_DIGITAL_OFFSET.y})` }); const g1 = s("g", {}, w1), g2 = s("g", {}, w2); ws.append(g1, g2); wm.append(ws);
  const tw = Math.max(ey - 0.1, Math.min(tBr - 0.05, lo + 1.3)); D(tw, 0.6, (p) => { g1.style.clipPath = `inset(-5% ${100 - 101 * p}% -5% -1%)`; }, "power3.inOut"); A(g2, tw + 0.35, 0.45, { opacity: 0, y: 60 }, { opacity: 1, y: 0 }, "expo.out");
  // light sweep across the wordmark
  const swp = add(wm, h("div.abs", { style: { left: "-420px", top: "-10px", width: "150px", height: "200px", background: "linear-gradient(90deg,transparent,rgba(255,255,255,.38),transparent)", transform: "skewX(-18deg)", mixBlendMode: "overlay" } })); A(swp, tw + 0.75, 0.8, { x: 0 }, { x: 1420 }, "power1.inOut");
  const tf = Math.min(tw + 0.75, 88.2); snd("pop", tf + 0.1, -16); const f = add(cam, h("div.abs", { style: { left: 0, width: "1080px", top: "1196px", textAlign: "center" } })), fi = add(f, h("div", { style: { display: "inline-block", padding: "24px 42px", borderRadius: "22px", background: "#F47615", color: "#fff", fontWeight: 800, fontSize: "44px", letterSpacing: "-.02em", whiteSpace: "nowrap", wordSpacing: ".08em" }, text: "FOLLOW FOR PRACTICAL SEO TIPS" })); A(fi, tf, 0.5, { clipPath: "inset(0 50% 0 50% round 22px)", opacity: 1 }, { clipPath: "inset(0 0% 0 0% round 22px)" }, "expo.out");
}
