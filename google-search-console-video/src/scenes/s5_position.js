// Scene 5, 38-49 s. Climb the ranking ladder to positions 8-20 and strengthen one page.
import { snd, h, s, add, A, AS, S, D, blurMove, lerp, clamp, rng, draw } from "../components/kit.js";
import { cue } from "../config/cues.js";
import { title, titleOut, keyword } from "../typography/titles.js";
import { icon, I } from "../components/gsc.js";
import { C } from "../config/theme.js";

export default function (sc) {
  const t0 = 38, t1 = 49; S(sc, t0 - 0.5, { display: "block" }); S(sc, t1 + 0.45, { display: "none" });
  const tP = cue("s5", "Position"), t8 = cue("s5", "8"), t20 = cue("s5", "20"), tKh = cue("s5", "खोजिए"), tQ = cue("s5", "Quick-Win"), tCo = cue("s5", "Content"), tIn = cue("s5", "Internal"), tBe = cue("s5", "बेहतर"), tKo = cue("s5", "कोशिश");
  const dock = t20 + 0.12;
  const T = title(sc, { n: 4, lines: ["POSITION", "8–20"], size: 178, color: C.cyan, dark: true, cover: "rise", treat: "reel", t: t0 + 0.02, dock, ly: 880 });
  const cam = add(sc, h("div.cam", { style: { clipPath: "inset(456px 0 0 0)" } }));
  S(cam, 0, { visibility: "hidden" }); S(cam, t0 + 0.3, { visibility: "visible" });

  // ladder: rung n sits at y(n); the camera travels up it
  const G = 112, y = (n) => (n - 1) * G; const world = add(cam, h("div.abs", { style: { left: "96px", top: 0, width: "888px", height: 20 * G + "px" } }));
  const zone = add(world, h("div.abs", { style: { left: "-14px", top: y(8) - 9 + "px", width: "916px", height: 13 * G + 6 + "px", borderRadius: "30px", background: "rgba(40,215,255,.13)", border: `5px solid ${C.cyan}` } }));
  const r = rng(4);
  for (let n = 1; n <= 20; n++) {
    const inz = n >= 8, rung = add(world, h("div.abs", { style: { left: 0, top: y(n) + "px", width: "888px", height: G - 14 + "px", borderRadius: "20px", background: inz ? "#16283d" : "#121b2b", display: "flex", alignItems: "center", padding: "0 30px" } }));
    rung.append(h("div", { text: String(n).padStart(2, "0"), style: { width: "120px", fontWeight: 800, fontSize: "58px", letterSpacing: "-.05em", color: inz ? C.cyan : "#5d6b84", fontVariantNumeric: "tabular-nums" } }));
    const bars = add(rung, h("div", { style: { flex: 1 } })); bars.append(h("div", { style: { width: 260 + r() * 300 + "px", height: "20px", borderRadius: "10px", background: inz ? "#48617f" : "#2b3850" } }), h("div", { style: { width: 180 + r() * 260 + "px", height: "14px", borderRadius: "7px", background: inz ? "#2f435c" : "#202b3e", marginTop: "13px" } }));
  }
  // camera keyframes: bottom of page two, up to the zone
  const view = (n, off = 500) => off - y(n); A(world, dock - 0.05, 0.95, { y: view(20, 1000) }, { y: view(1, 486) }, "power2.inOut"); blurMove(world, dock - 0.05, 0.9, 0, 18, 0.5); A(world, dock + 0.98, 0.5, null, { y: view(8, 486) }, "power3.inOut");
  A(zone, dock + 1.2, 0.5, { opacity: 0, scaleY: 0.5, transformOrigin: "50% 0" }, { opacity: 1, scaleY: 1 }, "expo.out");

  snd("whoosh_tile1", dock + 0.42, -13); snd("pop", dock + 1.45, -17);
  // the keyword card, highlighted at 14, moves up as work is done
  const kc = add(world, h("div.abs", { style: { left: "150px", top: "0px", width: "730px", height: "118px", borderRadius: "24px", background: "#fff", color: "#101827", display: "flex", alignItems: "center", gap: "22px", padding: "0 30px", boxShadow: `0 0 0 6px ${C.cyan}, 0 26px 60px rgba(0,0,0,.5)` } }, icon(I.search, 48, "#1a73e8", 2.6), h("div", { text: "seo audit checklist", style: { fontFamily: "Roboto", fontWeight: 500, fontSize: "46px", whiteSpace: "nowrap" } })));
  const tCard = Math.max(tKh - 0.1, dock + 1.35); snd("whoosh_tile2", tCard + 0.1, -16); A(kc, tCard, 0.5, { x: 900, y: y(13) - 11 }, { x: 0 }, "expo.out"); blurMove(kc, tCard, 0.34, 30, 0, 0.12);
  const lab = add(world, h("div.abs", { text: "Example keyword", style: { left: "156px", top: "0px", fontWeight: 700, fontSize: "26px", color: C.sub } })); A(lab, tCard + 0.2, 0.3, { y: y(13) + 118, opacity: 0 }, { opacity: 1 }, "none"); A(lab, tCo - 0.45, 0.15, null, { opacity: 0 }, "none");
  keyword(cam, "FIND OPPORTUNITIES", { t: tQ - 0.1, x: 104, y: 1236, size: 80, mode: "rise", out: tCo - 0.3 });
  // scrim keeps the keyword line readable above the ladder
  const scr = h("div.abs", { style: { left: 0, top: "1130px", width: "1080px", height: "800px", background: "linear-gradient(rgba(9,13,22,0), #0a0e17 13%)" } }); cam.insertBefore(scr, cam.children[1]);

  // focus: ladder steps back, the page and its links come forward
  const f = tCo - 0.4; A(world, f, 0.55, null, { opacity: 0.0, scale: 0.86, transformOrigin: "444px 900px" }, "power3.in");
  const st = add(cam, h("div.layer"));
  const node = (x, yy, w, hh, big) => { const n = add(st, h("div.abs", { style: { left: x + "px", top: yy + "px", width: w + "px", height: hh + "px", borderRadius: big ? "26px" : "18px", background: big ? "#fff" : "#1b2b44", boxShadow: "0 30px 60px rgba(0,0,0,.45)", overflow: "hidden" } })); return n; };
  const v = s("svg", { width: 1080, height: 1920, style: "position:absolute;left:0;top:0;overflow:visible" }); st.append(v);
  const pg = node(300, 560, 480, 560, true); A(pg, f + 0.28, 0.6, { scale: 0.4, opacity: 0, y: 160 }, { scale: 1, opacity: 1, y: 0 }, "expo.out");
  pg.append(h("div.abs", { style: { left: 0, top: 0, width: "480px", height: "64px", background: "#e9eef6" } }), h("div.abs", { text: "seo audit checklist", style: { left: "32px", top: "15px", fontFamily: "Roboto", fontSize: "27px", color: "#4b5870" } }));
  // content improvement: thin copy gains a heading, sections and an image
  const blk = [[32, 96, 330, 34, "#101827"], [32, 156, 416, 16, "#b9c3d3"], [32, 184, 380, 16, "#b9c3d3"], [32, 226, 416, 120, "#cdeffc"], [32, 372, 230, 26, "#397BFF"], [32, 416, 416, 16, "#b9c3d3"], [32, 444, 400, 16, "#b9c3d3"], [32, 472, 300, 16, "#b9c3d3"], [32, 508, 190, 26, "#397BFF"]];
  blk.forEach(([x, yy, w, hh, c], i) => { const b = add(pg, h("div.abs", { style: { left: x + "px", top: yy + "px", width: w + "px", height: hh + "px", borderRadius: Math.min(12, hh / 2) + "px", background: c, transformOrigin: "0 50%" } })); if (i > 2) A(b, tCo + (i - 3) * 0.1, 0.4, { scaleX: 0 }, { scaleX: 1 }, "expo.out"); });
  for (let i = 0; i < 6; i++) snd("pop2", tCo + i * 0.1 + 0.05, -23); for (let i = 0; i < 6; i++) snd("tick2", tIn + 0.02 + i * 0.09, -20, { pan: i < 3 ? -0.4 : 0.4 }); snd("data", tIn + 0.75, -24);
  // internal links: related pages connect to it
  const rel = [[96, 520, "Blog"], [96, 760, "Services"], [96, 1000, "Guide"], [824, 520, "Tools"], [824, 760, "FAQ"], [824, 1000, "Case study"]];
  rel.forEach(([x, yy, tx], i) => {
    const n = node(x, yy, 160, 128, false); n.append(h("div", { style: { width: "100px", height: "12px", borderRadius: "6px", background: "#4d678c", margin: "26px 0 0 22px" } }), h("div", { text: tx, style: { margin: "18px 0 0 22px", fontWeight: 700, fontSize: "27px", whiteSpace: "nowrap" } }));
    if (tx.length > 8) n.lastChild.style.fontSize = "23px";
    const t = tIn - 0.15 + i * 0.09; A(n, t, 0.42, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1 }, "back.out(1.5)");
    const L = x < 500, x0 = L ? x + 160 : x, x1 = L ? 300 : 780, y0 = yy + 64, y1 = 840 + (yy - 760) * 0.55; const p = s("path", { d: `M${x0} ${y0}C${(x0 + x1) / 2 + (L ? 14 : -14)} ${y0} ${(x0 + x1) / 2 - (L ? 14 : -14)} ${y1} ${x1} ${y1}`, fill: "none", stroke: C.cyan, "stroke-width": 7, "stroke-linecap": "round" }); v.append(p); draw(p, t + 0.22, 0.4);
    const dot = s("circle", { r: 9, fill: "#fff" }); v.append(dot); let len = 0; const dd = 0.55; D(t + 0.6, dd, (q) => { dot.setAttribute("opacity", q > 0 && q < 1 ? 1 : 0); if (q > 0) { len = len || p.getTotalLength(); const pt = p.getPointAtLength(len * q); dot.setAttribute("cx", pt.x); dot.setAttribute("cy", pt.y); } }, "power1.in");
  });
  const kwY = 1206; keyword(cam, "IMPROVE CONTENT", { t: tCo - 0.02, x: 104, y: kwY, size: 95, mode: "wipe", out: tIn - 0.12 }); keyword(cam, "BUILD INTERNAL LINKS", { t: tIn + 0.04, x: 104, y: kwY + 6, size: 78, mode: "whip", color: C.cyan, out: tBe - 0.1 });

  // back on the ladder: aim higher, no promise of where it lands
  const bk = tBe - 0.12; A(st, bk, 0.4, { scale: 1, opacity: 1, transformOrigin: "540px 840px" }, { scale: 0.3, opacity: 0 }, "power3.in");
  A(world, bk + 0.2, 0.55, null, { opacity: 1, scale: 1 }, "expo.out"); A(zone, bk, 0.3, null, { opacity: 0.55 }, "none");
  const goal = add(world, h("div.abs", { style: { left: "150px", top: y(10) - 11 + "px", width: "730px", height: "118px", borderRadius: "24px", border: `5px dashed ${C.warn}`, background: "#221d14", color: C.warn, fontWeight: 800, fontSize: "44px", letterSpacing: "-.03em", lineHeight: "106px", paddingLeft: "34px" }, text: "Goal, not a guarantee" })); A(goal, bk + 0.35, 0.4, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1 }, "back.out(1.6)");
  A(kc, tKo - 0.15, 0.7, null, { y: y(11) - 1 }, "power3.inOut");
  snd("warn", bk + 0.5, -22); snd("dock", tKo + 0.2, -15);
  // exit: the camera keeps rising
  titleOut(T, t1 - 0.2); A(cam, t1 - 0.35, 0.4, { y: 0 }, { y: 900 }, "power3.in");
}
