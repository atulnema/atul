// Scene 7, 60-71 s. URL Inspection: inspect, find the issue, fix, test live, request.
import { snd, h, s, add, A, AS, S, D, blurMove, lerp, clamp, type, split } from "../components/kit.js";
import { cue } from "../config/cues.js";
import { title, titleOut, keyword } from "../typography/titles.js";
import { icon, I, cursor, press } from "../components/gsc.js";
import { C } from "../config/theme.js";

export default function (sc) {
  const t0 = 60, t1 = 71; S(sc, t0 - 0.4, { display: "block" }); S(sc, t1 + 0.5, { display: "none" });
  const tA = cue("s7", "अगर"), tPg = cue("s7", "Page"), tNo = cue("s7", "नहीं"), tIns = cue("s7", "Inspect"), tL = cue("s7", "Live"), tTe = cue("s7", "Technical"), tFx = cue("s7", "ठीक"), tR = cue("s7", "Request"), tEnd = cue("s7", "कीजिए", 1);
  const dock = cue("s7", "Inspection", 0, true) + 0.04;
  const T = title(sc, { n: 6, lines: ["URL", "INSPECTION"], size: 158, color: C.violet, cover: "iris", treat: "scan", t: t0 + 0.02, dock, ly: 880 });
  const cam = add(sc, h("div.cam"));
  S(cam, 0, { visibility: "hidden" }); S(cam, t0 + 0.3, { visibility: "visible" });

  // inspection bar
  const bar = add(cam, h("div.gsc", { style: { left: "96px", top: "476px", width: "888px", height: "112px", borderRadius: "20px", display: "flex", alignItems: "center", gap: "20px", padding: "0 32px" } }, icon(I.search, 46, "#5f6368", 2.4)));
  const slot = add(bar, h("div", { style: { position: "relative", flex: 1, height: "50px", fontSize: "35px", lineHeight: "50px", whiteSpace: "nowrap" } })); const ph = add(slot, h("div.abs", { text: "Inspect any URL in “example.com”", style: { left: 0, top: 0, color: "#80868b", fontSize: "33px" } }));
  A(bar, dock + 0.02, 0.6, { y: -160, opacity: 0, scale: 0.9 }, { y: 0, opacity: 1, scale: 1 }, "expo.out");
  // the URL flies in as an object and lands in the bar
  const url = add(cam, h("div.abs.mono", { text: "example.com/services", style: { left: "184px", top: "507px", fontSize: "36px", fontWeight: 700, whiteSpace: "nowrap", color: "#1a73e8", background: "#e8f0fe", borderRadius: "12px", padding: "0 14px", lineHeight: "50px", zIndex: 5, transformOrigin: "0 50%" } }));
  const land = tPg + 0.1; A(url, tA - 0.1, land - tA + 0.1, { x: 60, y: 760, scale: 1.55, rotation: -6, opacity: 0 }, { x: 0, y: 0, scale: 1, rotation: 0 }, "power3.inOut"); A(url, tA - 0.1, 0.2, { opacity: 0 }, { opacity: 1 }, "none"); S(ph, land - 0.12, { opacity: 0 }); A(url, land + 0.02, 0.3, { backgroundColor: "#e8f0fe" }, { backgroundColor: "rgba(232,240,254,0)" }, "none");

  // result card
  const card = add(cam, h("div.gsc", { style: { left: "96px", top: "612px", width: "888px", height: "560px" } })); A(card, tNo - 0.45, 0.65, { y: 500, opacity: 0, rotationX: 40, transformPerspective: 1800 }, { y: 0, opacity: 1, rotationX: 0, transformPerspective: 1800 }, "expo.out");
  const head = (txt, sub, ok) => { const e = add(card, h("div.abs", { style: { left: 0, top: 0, width: "888px", height: "150px", background: "#fff", display: "flex", alignItems: "center", gap: "26px", padding: "0 36px" } })); e.append(h("div", { style: { width: "76px", height: "76px", borderRadius: "50%", background: ok ? "#188038" : "#5f6368", display: "flex", alignItems: "center", justifyContent: "center", flex: "none" } }, icon(ok ? I.check : I.info, 50, "#fff", 2.6)), h("div", {}, h("div", { text: txt, style: { fontSize: "43px", whiteSpace: "nowrap" } }), h("div", { text: sub, style: { fontSize: "26px", color: "#5f6368", marginTop: "6px", whiteSpace: "nowrap" } }))); return e; };
  head("URL is not on Google", "Page is not indexed: Excluded by ‘noindex’ tag", false); const h2 = head("URL is available to Google", "Live test result, example page", true);
  const rows = [["CRAWLABILITY", "Crawl allowed?", "Yes", true], ["INDEXING ALLOWED", "Indexing allowed?", "No: ‘noindex’ detected", false], ["CANONICAL STATUS", "User-declared canonical", "Matches this URL", true]].map(([k, l, val, ok], i) => {
    const r = add(card, h("div.abs", { style: { left: 0, top: 150 + i * 102 + "px", width: "888px", height: "102px", borderTop: "1.5px solid #e4e7ec", background: "#fff", padding: "0 36px" } }));
    const b = add(r, h("div.abs", { style: { left: "36px", top: "25px", width: "52px", height: "52px", borderRadius: "50%", background: ok ? "#e6f4ea" : "#fdecd3", display: "flex", alignItems: "center", justifyContent: "center" } }, icon(ok ? I.check : I.x, 36, ok ? "#188038" : "#c26a00", 3)));
    r.append(h("div.abs", { text: k, style: { left: "112px", top: "18px", fontFamily: "Manrope", fontWeight: 800, fontSize: "29px", letterSpacing: "-.01em" } }), h("div.abs", { text: l, style: { left: "112px", top: "56px", fontSize: "25px", color: "#5f6368" } }));
    const vv = add(r, h("div.abs", { text: val, style: { right: "36px", top: "33px", fontSize: "29px", fontWeight: 500, color: ok ? "#188038" : "#b35f00", whiteSpace: "nowrap" } }));
    const t = tIns + 0.1 + i * 0.26; A(b, t, 0.35, { scale: 0, rotation: -90 }, { scale: 1, rotation: 0 }, "back.out(1.9)"); A(vv, t + 0.05, 0.3, { opacity: 0, x: 40 }, { opacity: 1, x: 0 }, "expo.out"); return { r, b, vv, t };
  });
  snd("whoosh_tile3", tA + 0.25, -16); snd("pop2", land, -16); snd("card", tNo - 0.2, -17); snd("warn", tNo + 0.1, -19); snd("scan", tIns + 0.75, -21); rows.forEach((x, i) => snd(i === 1 ? "warn" : "ok", x.t + 0.08, i === 1 ? -17 : -24)); snd("strike", tTe + 0.3, -18); snd("ok", tFx + 0.2, -19); snd("ok2", tR + 0.52, -16);
  // scan sweep over the page result
  const beam = add(card, h("div.abs", { style: { left: 0, top: 0, width: "888px", height: "190px", background: `linear-gradient(rgba(134,93,255,0), rgba(134,93,255,.30) 92%, ${C.violet} 97%, ${C.violet})`, zIndex: 4 } })); A(beam, tIns - 0.12, 0.95, { y: -200 }, { y: 460 }, "power1.inOut"); S(beam, tIns + 0.84, { opacity: 0 }); S(beam, 0, { opacity: 0 }); S(beam, tIns - 0.12, { opacity: 1 });

  // footer buttons
  const ft = add(card, h("div.abs", { style: { left: 0, bottom: 0, width: "888px", height: "104px", borderTop: "1.5px solid #e4e7ec", background: "#fff" } }));
  const bt = (t, x, w) => add(ft, h("div.abs.btn", { text: t, style: { left: x + "px", top: "18px", width: w + "px", height: "68px", borderRadius: "12px", background: "#eef4fe", fontSize: "28px", fontWeight: 700, letterSpacing: ".01em" } })); const b1 = bt("REQUEST INDEXING", 36, 396), b2 = bt("TEST LIVE URL", 456, 396);
  const cur = cursor(card, 760, 330, tIns + 0.55); const cl = tL + 0.05; cur.move(660, 512, cl - 0.5, 0.42); cur.click(cl); press(b2, cl); A(b2, cl, 0.12, { backgroundColor: "#eef4fe", color: "#1a73e8" }, { backgroundColor: "#1a73e8", color: "#ffffff" }, "none");
  keyword(cam, "TEST LIVE URL", { t: tL - 0.03, x: 100, y: 1212, size: 116, mode: "track", out: tTe - 0.14 });
  // running live test
  const pr = add(card, h("div.abs", { style: { left: 0, top: "144px", width: "888px", height: "9px", background: "#d6e4fb", zIndex: 3 } }, h("div", { style: { width: "888px", height: "9px", background: "#1a73e8", transformOrigin: "0 50%" } }))); A(pr, cl + 0.05, 0.1, { opacity: 0 }, { opacity: 1 }, "none"); A(pr.firstChild, cl + 0.08, Math.max(0.5, tFx - cl - 0.1), { scaleX: 0 }, { scaleX: 1 }, "power1.inOut"); S(pr, tFx + 0.1, { opacity: 0 });
  // the fix: noindex is struck out and the row turns green
  const w = rows[1]; const hi = add(w.r, h("div.abs", { style: { inset: "4px 8px", borderRadius: "14px", border: `5px solid ${C.warn}` } })); A(hi, tTe - 0.05, 0.3, { opacity: 0, scale: 1.08 }, { opacity: 1, scale: 1 }, "expo.out");
  const strike = add(w.r, h("div.abs", { style: { right: "30px", top: "49px", width: "318px", height: "5px", background: "#b35f00", transformOrigin: "0 50%" } })); A(strike, tTe + 0.2, 0.25, { scaleX: 0 }, { scaleX: 1 }, "power3.inOut");
  const fx = tFx + 0.02; [w.vv, strike].forEach((e) => A(e, fx, 0.15, null, { opacity: 0 }, "none")); A(w.b, fx, 0.15, null, { scale: 0 }, "power2.in"); A(hi, fx, 0.2, null, { borderColor: C.ok }, "none"); A(hi, fx + 0.5, 0.25, null, { opacity: 0 }, "none");
  const ok = add(w.r, h("div.abs", { style: { left: "36px", top: "25px", width: "52px", height: "52px", borderRadius: "50%", background: "#e6f4ea", display: "flex", alignItems: "center", justifyContent: "center" } }, icon(I.check, 36, "#188038", 3))), yes = add(w.r, h("div.abs", { text: "Yes", style: { right: "36px", top: "33px", fontSize: "29px", fontWeight: 500, color: "#188038" } })); A(ok, fx + 0.1, 0.35, { scale: 0 }, { scale: 1 }, "back.out(2)"); A(yes, fx + 0.1, 0.3, { opacity: 0 }, { opacity: 1 }, "none");
  D(fx + 0.12, 0.45, (p) => { h2.style.clipPath = `inset(0 ${100 - 100 * p}% 0 0)`; }, "power3.inOut");
  keyword(cam, "FIX ISSUES FIRST", { t: tTe + 0.02, x: 100, y: 1218, size: 100, mode: "drop", color: C.warn, out: tR - 0.2 });
  // request indexing
  const rc = tR + 0.12; cur.move(230, 512, rc - 0.5, 0.42); cur.click(rc); press(b1, rc); A(b1, rc, 0.12, { backgroundColor: "#eef4fe", color: "#1a73e8" }, { backgroundColor: "#1a73e8", color: "#ffffff" }, "none"); A(b2, tR - 0.3, 0.2, null, { backgroundColor: "#eef4fe", color: "#1a73e8" }, "none"); cur.out(rc + 0.35);
  const ring = add(ft, h("div.abs", { style: { left: "26px", top: "8px", width: "416px", height: "88px", borderRadius: "20px", border: `6px solid ${C.violet}` } })); A(ring, tR - 0.12, 0.35, { scale: 1.25, opacity: 0 }, { scale: 1, opacity: 1 }, "expo.out");
  const ts = add(card, h("div.abs", { style: { left: "60px", top: "188px", width: "768px", height: "196px", borderRadius: "20px", background: "#202124", color: "#fff", padding: "34px 40px", zIndex: 6, boxShadow: "0 30px 60px rgba(0,0,0,.4)" } }, h("div", { text: "Indexing requested", style: { fontSize: "44px", fontWeight: 500 } }), h("div", { text: "This is a request, not a guarantee.", style: { fontSize: "32px", color: "#c7ccd4", marginTop: "12px" } }))); A(ts, rc + 0.32, 0.5, { y: 90, opacity: 0, scale: 0.92 }, { y: 0, opacity: 1, scale: 1 }, "expo.out");
  keyword(cam, "REQUEST INDEXING", { t: tR, x: 100, y: 1220, size: 91, mode: "slam" });
  titleOut(T, t1 - 0.2); A(cam, t1 - 0.3, 0.4, { scale: 1, transformOrigin: "540px 860px" }, { scale: 0.7, opacity: 0 }, "power3.in");
}
