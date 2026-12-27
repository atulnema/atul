// Scene 3, 17-27 s. Compare the last 28 days with the previous 28.
import { snd, h, s, add, A, AS, S, D, blurMove, lerp, clamp, draw, split } from "../components/kit.js";
import { cue } from "../config/cues.js";
import { title, titleOut, keyword } from "../typography/titles.js";
import { illustrative } from "../components/gsc.js";
import { C } from "../config/theme.js";

export default function (sc) {
  const t0 = 17, t1 = 27; S(sc, t0 - 0.35, { display: "block" }); S(sc, t1 + 0.45, { display: "none" });
  const dock = cue("s3", "Comparison", 0, true) + 0.05;
  const T = title(sc, { n: 2, lines: ["DATE", "COMPARISON"], size: 144, color: C.blue, cover: "halves", treat: "collide", t: t0 + 0.02, dock, ly: 900 });
  const tL = cue("s3", "Last"), tPv = cue("s3", "Previous"), tC = cue("s3", "Compare"), tF = cue("s3", "पता"), tUp = cue("s3", "बढ़"), tDn = cue("s3", "कौन-सी") - 0.1, tK = cue("s3", "Keywords");
  const cam = add(sc, h("div.cam"));
  S(cam, 0, { visibility: "hidden" }); S(cam, t0 + 0.3, { visibility: "visible" });

  // two date cards: 28 cells each
  const mk = (x, label, sub, dark) => {
    const c = add(cam, h("div.gsc", { style: { left: x + "px", top: "476px", width: "424px", height: "470px", background: dark ? "#fff" : "#dfe5ef", padding: "32px 34px" } }));
    c.append(h("div", { text: label, style: { fontFamily: "Manrope", fontWeight: 800, fontSize: "39px", letterSpacing: "-.04em", whiteSpace: "nowrap" } }), h("div", { text: sub, style: { fontSize: "27px", color: "#5f6368", marginTop: "8px" } }));
    const cells = Array.from({ length: 28 }, (_, i) => add(c, h("div.abs", { style: { left: 34 + (i % 7) * 51 + "px", top: 148 + Math.floor(i / 7) * 74 + "px", width: "45px", height: "64px", borderRadius: "10px", background: dark ? C.blue : "#8d9ab3" } })));
    return { c, cells };
  };
  const L = mk(96, "LAST 28 DAYS", "Current period", true), P = mk(560, "PREVIOUS 28 DAYS", "Previous period", false); P.c.firstChild.style.fontSize = "36px";
  A(L.c, tL - 0.3, 0.6, { x: -700, rotationY: 40, transformPerspective: 1500 }, { x: 0, rotationY: 0, transformPerspective: 1500 }, "expo.out"); blurMove(L.c, tL - 0.3, 0.36, 26, 0, 0.12);
  A(P.c, tPv - 0.3, 0.6, { x: 700, rotationY: -40, transformPerspective: 1500 }, { x: 0, rotationY: 0, transformPerspective: 1500 }, "expo.out"); blurMove(P.c, tPv - 0.3, 0.36, 26, 0, 0.12);
  snd("whoosh_tile1", tL - 0.2, -15, { pan: -0.5 }); snd("whoosh_tile4", tPv - 0.2, -14, { pan: 0.5 }); for (let i = 0; i < 7; i++) { snd("tick", tL + 0.02 + i * 0.07, -27, { pan: -0.4 }); snd("tick", tPv + 0.02 + i * 0.07, -28, { pan: 0.4 }); } snd("pop2", tC + 0.02, -15); snd("card", tF + 0.2, -18); snd("up", tUp + 0.3, -20); snd("ok", tUp + 0.55, -23); snd("down", tDn + 0.2, -19); snd("warn", tDn + 0.55, -20);
  AS(L.cells, tL, 0.018, 0.25, { scale: 0 }, { scale: 1 }, "back.out(1.8)"); AS(P.cells, tPv, 0.018, 0.25, { scale: 0 }, { scale: 1 }, "back.out(1.8)");
  // comparison link
  const lkv = s("svg", { width: 1080, height: 130, style: "position:absolute;left:0;top:936px;overflow:visible" }), lk = s("path", { d: "M308 24V56Q308 76 328 76H752Q772 76 772 56V24", fill: "none", stroke: C.cyan, "stroke-width": 8, "stroke-linecap": "round", style: `filter:drop-shadow(0 0 12px ${C.cyan})` }); lkv.append(lk); cam.append(lkv); draw(lk, tC - 0.15, 0.45);
  const vs = add(cam, h("div.abs", { text: "VS", style: { left: "468px", top: "640px", width: "144px", height: "144px", borderRadius: "50%", background: C.cyan, color: "#06121C", fontWeight: 800, fontSize: "62px", letterSpacing: "-.05em", textAlign: "center", lineHeight: "144px", boxShadow: "0 20px 50px rgba(0,0,0,.45)" } })); A(vs, tC - 0.05, 0.35, { scale: 0, rotation: -60 }, { scale: 1, rotation: 0 }, "back.out(2)");
  // the cards fold up into the legend of the chart
  const fold = tF - 0.12; A(lkv, fold, 0.12, { opacity: 1 }, { opacity: 0 }, "none"); A(vs, fold, 0.2, null, { scale: 0 }, "power2.in");
  [[L.c, 0], [P.c, 1]].forEach(([c, i]) => A(c, fold, 0.42, null, { y: -150, scaleX: 0.9, scaleY: 0.12, opacity: 0 }, "power3.in"));

  const ch = add(cam, h("div.gsc", { style: { left: "96px", top: "476px", width: "888px", height: "676px" } })); A(ch, fold + 0.16, 0.6, { clipPath: "inset(0 0 100% 0 round 26px)", y: -40 }, { clipPath: "inset(0 0 0% 0 round 26px)", y: 0 }, "expo.out");
  const leg = (x, col, dash, t) => { const v = s("svg", { width: 56, height: 10, style: `position:absolute;left:${x}px;top:46px` }, s("line", { x1: 3, x2: 53, y1: 5, y2: 5, stroke: col, "stroke-width": 6, "stroke-dasharray": dash ? "10 9" : "", "stroke-linecap": "round" })); ch.append(v, h("div.abs", { text: t, style: { left: x + 70 + "px", top: "32px", fontSize: "29px", color: "#3c4043" } })); };
  leg(36, "#1a73e8", false, "Last 28 days"); leg(312, "#8ab0ee", true, "Previous 28 days"); illustrative(ch, 682, 36);
  // two query panels, one rising, one falling
  const W = 816; const wave = (a, b, seed, amp) => Array.from({ length: 28 }, (_, i) => { const p = i / 27; return [p * W, lerp(a, b, p) + Math.sin(i * 1.7 + seed) * amp + Math.sin(i * 0.63 + seed * 2) * amp * 0.8]; });
  const path = (pts) => "M" + pts.map(([x, y]) => x.toFixed(1) + " " + y.toFixed(1)).join("L");
  const pan = (y, q, col, tint, sign, val, cur, prev, t) => {
    const g = add(ch, h("div.abs", { style: { left: "36px", top: y + "px", width: W + "px", height: "268px" } }));
    g.append(h("div.abs", { text: q, style: { left: 0, top: 0, fontSize: "34px", fontWeight: 500, whiteSpace: "nowrap" } }));
    const v = s("svg", { width: W, height: 200, viewBox: `0 0 ${W} 200`, style: "position:absolute;left:0;top:60px;overflow:visible" }); [20, 95, 170].forEach((yy) => v.append(s("line", { x1: 0, x2: W, y1: yy, y2: yy, stroke: "#e8ebf0", "stroke-width": 2 })));
    const pv = s("path", { d: path(prev), fill: "none", stroke: "#9dbcf0", "stroke-width": 5, "stroke-dasharray": "12 11" }), cp = s("clipPath", { id: "cl" + y }), cr = s("rect", { x: 0, y: -40, width: 0, height: 300 }); cp.append(cr); pv.setAttribute("clip-path", `url(#cl${y})`); v.append(cp, pv);
    const area = s("path", { d: path(cur) + `L${W} 200L0 200Z`, fill: tint, opacity: 0.5, "clip-path": `url(#cm${y})` }), cq = s("clipPath", { id: "cm" + y }), cz = s("rect", { x: 0, y: -40, width: 0, height: 300 }); cq.append(cz); v.append(cq, area);
    const ln = s("path", { d: path(cur), fill: "none", stroke: col, "stroke-width": 9, "stroke-linejoin": "round", "stroke-linecap": "round" }); v.append(ln); const dot = s("circle", { r: 13, fill: col, stroke: "#fff", "stroke-width": 5 }); v.append(dot); g.append(v);
    D(fold + 0.42, 0.6, (p) => cr.setAttribute("width", p * W), "power2.out");
    D(t - 0.1, 0.85, (p) => { cz.setAttribute("width", p * W); const f = p * 27, i = Math.min(26, Math.floor(f)), k = f - i; dot.setAttribute("cx", lerp(cur[i][0], cur[i + 1][0], k)); dot.setAttribute("cy", lerp(cur[i][1], cur[i + 1][1], k)); dot.setAttribute("opacity", p > 0.01 ? 1 : 0); ln.setAttribute("clip-path", `url(#cm${y})`); }, "power2.inOut");
    const tag = add(g, h("div.abs", { style: { right: 0, top: "-6px", height: "56px", padding: "0 22px", borderRadius: "28px", background: tint, color: col, fontWeight: 700, fontSize: "32px", lineHeight: "56px" }, text: `${sign} ${val}` })); A(tag, t + 0.45, 0.35, { scale: 0 }, { scale: 1 }, "back.out(1.9)");
  };
  pan(112, "seo services", "#1e8e5a", "#cdf3e1", "↑", "clicks up", wave(150, 26, 1, 9), wave(140, 120, 4, 8), tUp);
  pan(396, "free seo checker", "#c26a00", "#ffe6bf", "↓", "clicks down", wave(34, 160, 3, 9), wave(60, 52, 7, 8), tDn);
  A(ch, tDn + 1.2, 0.01, null, { opacity: 1 }, "none");

  // COMPARE -> DISCOVER -> OPTIMISE on one line slot
  const o1 = tF - 0.06, o2 = tDn + 0.55;
  keyword(cam, "COMPARE", { t: tC - 0.1, y: 1184, size: 150, mode: "track", out: o1 - 0.12 });
  keyword(cam, "DISCOVER", { t: o1 + 0.12, y: 1184, size: 150, mode: "rise", color: C.cyan, out: o2 - 0.14 });
  keyword(cam, "OPTIMISE", { t: o2, y: 1184, size: 150, mode: "slam" });
  // exit: vertical split screen, the two halves part
  titleOut(T, t1 - 0.2); A(cam, t1 - 0.28, 0.36, { y: 0 }, { y: 420 }, "power3.in");
}
