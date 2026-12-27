// Scene 1, 0-7 s. A search line becomes a search box, four metrics rush in, collide, and become the 3D 7.
import { snd, h, s, add, A, AS, S, D, type, split, blurMove, shake, clamp, lerp, count } from "../components/kit.js";
import { cue } from "../config/cues.js";
import { icon, I } from "../components/gsc.js";
import { makeSeven } from "../visualisations/seven3d.js";
import { owl } from "../components/frame.js";

const METRICS = [["CLICKS", "#4285F4", 12480, (v) => Math.round(v).toLocaleString("en-IN")], ["IMPRESSIONS", "#5E35B1", 386200, (v) => (v / 1000).toFixed(0) + "K"], ["CTR", "#00897B", 3.2, (v) => v.toFixed(1) + "%"], ["AVERAGE POSITION", "#E8710A", 14.6, (v) => v.toFixed(1)]];
export default function (sc) {
  S(sc, 0, { display: "block" }); S(sc, 7.2, { display: "none" });
  const cam = add(sc, h("div.cam", { style: { perspective: "1500px", perspectiveOrigin: "50% 42%" } }));
  const tG = cue("s1", "Google"), tC = cue("s1", "Clicks"), tI = cue("s1", "Impressions"), tQ = cue("s1", "तो"), tP = cue("s1", "Power");

  // search line -> box
  const wrap = add(cam, h("div.abs", { style: { left: "108px", top: "700px", width: "864px", height: "132px" } }));
  const bar = add(wrap, h("div.abs", { style: { left: 0, top: 0, width: "864px", height: "132px", borderRadius: "66px", background: "#fff", boxShadow: "0 0 0 3px #28D7FF, 0 30px 80px rgba(0,0,0,.6)" } }));
  const line = add(wrap, h("div.abs", { style: { left: 0, top: "63px", width: "864px", height: "5px", borderRadius: "3px", background: "#28D7FF", boxShadow: "0 0 26px #28D7FF" } }));
  A(line, 0.08, 0.42, { scaleX: 0 }, { scaleX: 1 }, "power3.inOut"); S(line, 0.62, { opacity: 0 });
  A(bar, 0.46, 0.4, { clipPath: "inset(64px -4px 64px -4px round 4px)" }, { clipPath: "inset(-60px -60px -120px -60px round 66px)" }, "expo.out"); S(bar, 0, { visibility: "hidden" }); S(bar, 0.46, { visibility: "visible" });
  const inner = add(bar, h("div", { style: { display: "flex", alignItems: "center", height: "132px", padding: "0 44px", gap: "26px", color: "#202124", fontFamily: "Roboto", fontSize: "50px" } }, icon(I.search, 54, "#1a73e8", 2.4)));
  const q = add(inner, h("div", { style: { whiteSpace: "nowrap" } })); type(q, "google search console", Math.max(0.6, tG - 0.12), Math.max(1.35, tG + 0.8));
  A(wrap, tC - 0.36, 0.5, { y: 0, scale: 1 }, { y: -390, scale: 0.86 }, "power3.inOut");

  snd("line_draw", 0.5, -22); snd("box_open", 0.5, -17); for (let i = 0; i < 9; i++) snd("key" + (1 + (i * 2) % 3), Math.max(0.6, tG - 0.12) + 0.04 + i * 0.09 + (i % 3) * 0.008, -25 + (i % 2) * 1.5);
  // four metric tiles fly in from depth
  const grid = add(cam, h("div.abs", { style: { left: "108px", top: "500px", width: "864px", height: "700px", transformStyle: "preserve-3d" } }));
  A(grid, tC - 0.3, tQ - tC + 0.3, { rotationX: 16, rotationY: -13 }, { rotationX: 4, rotationY: 5 }, "power1.out");
  const at = [tC - 0.12, tI - 0.12, tI + 0.32, tI + 0.62], from = [[-700, -500], [760, -420], [-640, 620], [700, 560]];
  METRICS.forEach(([name, col, val, f], i) => { snd("whoosh_tile" + (i + 1), at[i] + 0.12, -13, { pan: i % 2 ? 0.45 : -0.45 }); snd("pop", at[i] + 0.3, -19);
    const x = (i % 2) * 442, y = Math.floor(i / 2) * 352;
    const c = add(grid, h("div.abs", { style: { left: x + "px", top: y + "px", width: "422px", height: "330px", borderRadius: "28px", background: col, padding: "38px 34px", boxShadow: "0 50px 80px rgba(0,0,0,.45)" } }));
    c.append(h("div", { text: name, style: { fontSize: name.length > 12 ? "31px" : "38px", fontWeight: 800, letterSpacing: ".01em", whiteSpace: "nowrap" } }));
    const n = add(c, h("div", { style: { fontSize: "104px", fontWeight: 800, letterSpacing: "-.05em", marginTop: "12px", fontVariantNumeric: "tabular-nums" } })); count(n, at[i], 0.8, 0, val, f);
    const sp = s("svg", { width: 354, height: 62, viewBox: "0 0 354 62", style: "position:absolute;left:34px;bottom:30px" }), pts = ["0,52 60,40 118,46 176,26 236,32 296,12 354,6", "0,56 70,48 130,30 190,34 250,18 300,20 354,4", "0,12 60,20 120,14 180,30 240,26 300,40 354,36", "0,44 60,48 118,30 180,36 240,18 300,24 354,12"][i];
    const pl = s("polyline", { points: pts, fill: "none", stroke: "rgba(255,255,255,.85)", "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round", pathLength: 1, "stroke-dasharray": "1 1" }); sp.append(pl); c.append(sp); A(pl, at[i] + 0.15, 0.7, { strokeDashoffset: 1 }, { strokeDashoffset: 0 }, "power2.out");
    A(c, at[i], 0.55, { x: from[i][0], y: from[i][1], z: -2600, rotationZ: (i % 2 ? 1 : -1) * 24, opacity: 0 }, { x: 0, y: 0, z: 0, rotationZ: 0, opacity: 1 }, "expo.out");
    // pulled back a touch, then all four collide in the centre
    A(c, tQ - 0.16, 0.18, null, { x: (i % 2 ? 1 : -1) * 34, y: (i > 1 ? 1 : -1) * 30 }, "power2.out");
    A(c, tQ + 0.02, 0.3, null, { x: (i % 2 ? -1 : 1) * 221, y: (i > 1 ? -1 : 1) * 176, scale: 0.1, rotationZ: (i % 2 ? 1 : -1) * 90 }, "power4.in"); S(c, tQ + 0.32, { opacity: 0 });
  });
  const ill = add(cam, h("div.ill.d.abs", { text: "Illustrative data", style: { left: "108px", top: "1204px", fontSize: "26px" } })); A(ill, tC + 0.2, 0.3, { opacity: 0 }, { opacity: 1 }, "none"); A(ill, tQ - 0.05, 0.1, null, { opacity: 0 }, "none");
  A(wrap, tQ + 0.02, 0.3, null, { y: 100, scale: 0.05 }, "power4.in"); S(wrap, tQ + 0.32, { opacity: 0 });

  // impact
  const hit = Math.round((tQ + 0.32) * 4) / 4, cy = 632;
  [0, 1].forEach((i) => { const ring = add(cam, h("div.abs", { style: { left: "140px", top: cy - 400 + "px", width: "800px", height: "800px", borderRadius: "50%", border: `${i ? 5 : 12}px solid ${i ? "#fff" : "#28D7FF"}` } })); A(ring, hit + i * 0.05, 0.7, { scale: 0, opacity: 1 }, { scale: 2.1 - i * 0.5, opacity: 0 }, "expo.out"); });
  const flash = add(sc, h("div.layer", { style: { background: "#dff7ff" } })); A(flash, hit - 0.02, 0.04, { opacity: 0 }, { opacity: 0.85 }, "none"); A(flash, hit + 0.02, 0.26, null, { opacity: 0 }, "power2.out");
  shake(cam, hit, 22, 0.6, 3); window.__hitAt = hit; snd("suck", hit - 0.03, -11); snd("boom", hit + 0.02, -5, { dur: 2.6 }); snd("sub", hit + 0.05, -9); snd("whoosh_tile1", tP + 0.06, -14); snd("hit_short", Math.min(tP + 0.5, 6.0) + 0.22, -8);

  // the 3D 7: 0 -> 150% -> settle, slow turn, then through the camera
  const cv = add(cam, h("canvas", { width: 1080, height: 1100, style: { position: "absolute", left: 0, top: cy - 550 + "px", width: "1080px", height: "1100px" } })); const draw = makeSeven(cv);
  const outAt = 6.62; S(cv, 0, { visibility: "hidden" }); S(cv, hit, { visibility: "visible" });
  D(hit, 7.2 - hit, (p) => {
    const t = p * (7.2 - hit), up = clamp(t / 0.22), dn = clamp((t - 0.22) / 0.5), e = 1 - (1 - dn) ** 3; let sc2 = t < 0.22 ? 1.5 * (1 - (1 - up) ** 3) : lerp(1.5, 1, e);
    const ex = clamp((t + hit - outAt) / (7.1 - outAt)) ** 3; if (p > 0) draw({ scale: sc2 * 0.98, ry: lerp(-1.5, -0.42, 1 - (1 - clamp(t / 0.9)) ** 4) + t * 0.13, rx: lerp(0.5, 0.1, clamp(t / 0.8)), z: ex * 11.2, x: ex * -0.9, y: ex * -1.2 });
  });

  // headline
  const hd = add(cam, h("div.layer")); A(hd, outAt, 0.36, { scale: 1, opacity: 1, transformOrigin: "540px 700px" }, { scale: 2.6, opacity: 0 }, "power3.in");
  const w1 = add(hd, h("div.kw", { text: "POWERFUL", style: { left: 0, width: "1080px", textAlign: "center", top: "1010px", fontSize: "164px" } }));
  A(w1, tP - 0.06, 0.4, { x: -760, opacity: 0 }, { x: 0, opacity: 1 }, "expo.out"); blurMove(w1, tP - 0.08, 0.36, 60, 0, 0.12);
  const w2 = add(hd, h("div.kw", { text: "SEO TRICKS", style: { left: 0, width: "1080px", textAlign: "center", top: "1186px", fontSize: "150px", color: "#28D7FF", transformOrigin: "50% 50%" } }));
  const t2 = Math.min(tP + 0.5, 6.0); A(w2, t2, 0.22, { scale: 2.6, opacity: 0 }, { scale: 1, opacity: 1 }, "power4.in"); blurMove(w2, t2, 0.25, 14, 14, 0.8); shake(cam, t2 + 0.22, 13, 0.4, 9);
  return { hit, t2 };
}
