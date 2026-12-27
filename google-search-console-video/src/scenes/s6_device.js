// Scene 6, 49-60 s. The same report split by device.
import { snd, h, s, add, A, AS, S, D, blurMove, lerp, clamp, count } from "../components/kit.js";
import { cue } from "../config/cues.js";
import { title, titleOut, keyword } from "../typography/titles.js";
import { illustrative } from "../components/gsc.js";
import { C } from "../config/theme.js";

const MOB = [38, 52, 46, 61, 72, 66, 84, 92], DES = [44, 40, 47, 42, 50, 45, 41, 48];
const g0 = (x) => x - 0.1;
export default function (sc) {
  const t0 = 49, t1 = 60; S(sc, t0 - 0.4, { display: "block" }); S(sc, t1 + 0.5, { display: "none" });
  const tM = cue("s6", "Mobile"), tD = cue("s6", "Desktop"), tPf = cue("s6", "Performance"), tAl = cue("s6", "अलग-अलग"), tI = cue("s6", "इससे"), tO = cue("s6", "Organic"), tDv = cue("s6", "Device", 1), tB = cue("s6", "बेहतर");
  const dock = Math.min(cue("s6", "Analysis", 0, true) + 0.02, tM - 0.2);
  const T = title(sc, { n: 5, lines: ["DEVICE", "ANALYSIS"], size: 186, color: C.blue, cover: "turn", treat: "hinge", t: t0 + 0.02, dock, ly: 880 });
  const cam = add(sc, h("div.cam", { style: { perspective: "1700px", perspectiveOrigin: "50% 45%" } }));
  S(cam, 0, { visibility: "hidden" }); S(cam, t0 + 0.3, { visibility: "visible" });

  const chart = (w, hh, data, col, t) => { const c = h("div", { style: { position: "relative", height: hh + "px", display: "flex", alignItems: "flex-end", gap: w > 400 ? "18px" : "10px", borderBottom: "3px solid #d5dbe5" } }); data.forEach((d, i) => { const b = add(c, h("div", { style: { flex: 1, height: d + "%", background: col, borderRadius: "8px 8px 0 0", transformOrigin: "50% 100%" } })); A(b, t + i * 0.055, 0.5, { scaleY: 0 }, { scaleY: 1 }, "expo.out"); }); return c; };
  const met = (label, col) => { const e = h("div", { style: { flex: 1, background: col, color: "#fff", borderRadius: "16px", padding: "14px 18px" } }, h("div", { text: label, style: { fontSize: "25px", fontWeight: 500 } })); const n = add(e, h("div", { style: { fontSize: "52px", fontWeight: 700, letterSpacing: "-.03em", fontVariantNumeric: "tabular-nums" } })); return { e, n }; };
  const G = "#4285F4", TE = "#00897B";

  // phone
  const ph = add(cam, h("div.abs", { style: { left: "96px", top: "480px", width: "356px", height: "690px", borderRadius: "54px", background: "#0a0d14", padding: "16px", boxShadow: "0 0 0 3px #3a465c, 0 60px 100px rgba(0,0,0,.6)" } }));
  const ps = add(ph, h("div", { style: { width: "324px", height: "658px", borderRadius: "40px", background: "#fff", color: "#202124", fontFamily: "Roboto", padding: "26px 22px", overflow: "hidden" } }));
  ps.append(h("div", { style: { width: "96px", height: "24px", borderRadius: "12px", background: "#0a0d14", margin: "-10px auto 16px" } }), h("div", { text: "Performance", style: { fontSize: "32px", fontWeight: 500 } }), h("div.chip", { text: "Device: Mobile", style: { fontSize: "24px", height: "46px", padding: "0 18px", margin: "12px 0 16px" } }));
  const m1 = met("Clicks", G), m2 = met("CTR", TE); ps.append(h("div", { style: { display: "flex", flexDirection: "column", gap: "12px", marginBottom: "18px" } }, m1.e, m2.e)); ps.append(chart(280, 214, MOB, G, tPf - 0.1));
  // desktop
  const mo = add(cam, h("div.abs", { style: { left: "478px", top: "640px", width: "506px", height: "530px", transformStyle: "preserve-3d" } }));
  const scr = add(mo, h("div.abs", { style: { left: 0, top: 0, width: "506px", height: "440px", borderRadius: "24px", background: "#0a0d14", padding: "14px", boxShadow: "0 0 0 3px #3a465c, 0 60px 100px rgba(0,0,0,.6)" } }));
  mo.append(h("div.abs", { style: { left: "208px", top: "442px", width: "90px", height: "60px", background: "#2b364a" } }), h("div.abs", { style: { left: "138px", top: "498px", width: "230px", height: "20px", borderRadius: "10px", background: "#3a465c" } }));
  const ds = add(scr, h("div", { style: { width: "478px", height: "412px", borderRadius: "14px", background: "#fff", color: "#202124", fontFamily: "Roboto", padding: "18px 22px", overflow: "hidden" } }));
  ds.append(h("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" } }, h("div", { text: "Performance", style: { fontSize: "30px", fontWeight: 500 } }), h("div.chip", { text: "Device: Desktop", style: { fontSize: "23px", height: "44px", padding: "0 16px" } })));
  const d1 = met("Clicks", G), d2 = met("CTR", TE); ds.append(h("div", { style: { display: "flex", gap: "12px", marginBottom: "16px" } }, d1.e, d2.e)); ds.append(chart(434, 178, DES, G, tPf + 0.15));
  count(m1.n, tPf - 0.1, 0.9, 0, 8640); count(m2.n, tPf, 0.9, 0, 4.1, (v) => v.toFixed(1) + "%"); count(d1.n, tPf + 0.15, 0.9, 0, 3840); count(d2.n, tPf + 0.25, 0.9, 0, 2.6, (v) => v.toFixed(1) + "%");

  A(ph, tM - 0.3, 0.85, { x: -760, rotationY: 78, rotationZ: -6 }, { x: 0, rotationY: 14, rotationZ: 0 }, "expo.out"); A(mo, tD - 0.3, 0.85, { x: 900, rotationY: -74 }, { x: 0, rotationY: -14 }, "expo.out");
  A(ph, tAl - 0.05, 0.5, null, { rotationY: 0 }, "power3.inOut"); A(mo, tAl - 0.05, 0.5, null, { rotationY: 0 }, "power3.inOut");
  snd("whoosh_tile4", tM - 0.15, -12, { pan: -0.5 }); snd("whoosh_tile1", tD - 0.15, -13, { pan: 0.5 }); for (let i = 0; i < 8; i++) snd("tick", tPf - 0.05 + i * 0.055, -25 + i * 0.3); snd("suck", g0(tI) + 0.35, -15); snd("marker", tO + 0.05, -19); snd("ok2", tB + 0.15, -20);
  keyword(cam, "MOBILE", { t: tM - 0.02, x: 100, y: 1216, size: 92, mode: "whip" }); keyword(cam, "DESKTOP", { t: tD - 0.02, x: 508, y: 1216, size: 92, mode: "rise", color: C.cyan });
  const il = add(cam, h("div.ill.d.abs", { text: "Illustrative data", style: { left: "738px", top: "560px", fontSize: "26px" } })); A(il, tPf, 0.3, { opacity: 0 }, { opacity: 1 }, "none");

  // responsive change: both screens melt into one comparison chart
  const g = tI - 0.1; [ph, mo].forEach((e, i) => A(e, g, 0.42, null, { x: i ? -190 : 150, y: 40, scale: 0.5, opacity: 0 }, "power3.in")); A(il, g, 0.15, null, { opacity: 0 }, "none");
  cam.querySelectorAll(":scope > .kw").forEach((k) => A(k, g, 0.2, null, { opacity: 0 }, "none"));
  const pn = add(cam, h("div.gsc", { style: { left: "96px", top: "476px", width: "888px", height: "690px", padding: "34px 40px" } })); A(pn, g + 0.26, 0.7, { scale: 0.5, opacity: 0, rotationY: -50 }, { scale: 1, opacity: 1, rotationY: 0 }, "expo.out");
  pn.append(h("div", { text: "Clicks by device", style: { fontSize: "36px", fontWeight: 500 } }));
  illustrative(pn, 672, 42);
  const rowOf = (lab, val, w, col, y, t, ctr) => { pn.append(h("div.abs", { text: lab, style: { left: "40px", top: y + "px", fontSize: "38px", fontWeight: 500 } }), h("div.abs", { text: "CTR " + ctr, style: { right: "40px", top: y + 4 + "px", fontSize: "32px", color: TE, fontWeight: 700 } })); const tr = add(pn, h("div.abs", { style: { left: "40px", top: y + 58 + "px", width: "808px", height: "120px", borderRadius: "18px", background: "#eef2f8", overflow: "hidden" } })); const b = add(tr, h("div.abs", { style: { left: 0, top: 0, width: w + "px", height: "120px", borderRadius: "18px", background: col } })); D(t, 0.9, (p) => { b.style.clipPath = `inset(0 ${(1 - p) * 100}% 0 0 round 18px)`; }, "expo.out"); const n = add(tr, h("div.abs", { style: { left: "28px", top: "24px", fontSize: "62px", fontWeight: 700, color: "#fff", letterSpacing: "-.03em", fontVariantNumeric: "tabular-nums" } })); count(n, t, 0.9, 0, val); return tr; };
  const a = rowOf("Mobile", 8640, 760, G, 118, tO - 0.1, "4.1%"), b = rowOf("Desktop", 3840, 338, "#7d8ca6", 352, tO + 0.15, "2.6%");
  const split = add(pn, h("div.abs", { style: { left: "40px", top: "590px", width: "808px", fontSize: "31px", color: "#3c4043" }, text: "Compare each device before you decide what to fix." })); A(split, tDv, 0.35, { opacity: 0 }, { opacity: 1 }, "none");
  const win = add(pn, h("div.abs", { style: { left: "28px", top: "104px", width: "832px", height: "206px", borderRadius: "26px", border: `7px solid ${C.ok}` } })); D(tB - 0.1, 0.4, (p) => { win.style.clipPath = `inset(-8px ${100 - p * 101}% -8px -8px)`; }, "power3.out");
  const tag = add(pn, h("div.abs", { text: "Stronger here", style: { left: "184px", top: "112px", height: "54px", lineHeight: "54px", padding: "0 24px", borderRadius: "27px", background: C.ok, color: "#063524", fontWeight: 700, fontSize: "29px" } })); A(tag, tB + 0.12, 0.35, { scale: 0 }, { scale: 1 }, "back.out(1.8)");
  keyword(cam, "WHICH DEVICE WINS?", { t: tDv - 0.05, x: 100, y: 1222, size: 82, mode: "drop" });
  titleOut(T, t1 - 0.2); A(cam, t1 - 0.32, 0.4, { x: 0, rotationY: 0, transformPerspective: 1600, transformOrigin: "0 50%" }, { x: -200, rotationY: 62, transformPerspective: 1600, transformOrigin: "0 50%" }, "power3.in");
}
