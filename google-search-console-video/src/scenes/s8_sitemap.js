// Scene 8, 71-82 s. XML sitemap, submitted against indexed, then the seven-card system.
import { snd, h, s, add, A, AS, S, D, blurMove, lerp, clamp, rng, count } from "../components/kit.js";
import { cue, voEnd } from "../config/cues.js";
import { title, titleOut, keyword } from "../typography/titles.js";
import { cursor, press } from "../components/gsc.js";
import { makeCards } from "../components/cards7.js";
import { C } from "../config/theme.js";

const ez = (p) => 1 - (1 - clamp(p)) ** 3, io = (p) => { p = clamp(p); return p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2; };
export default function (sc) {
  const t0 = 71, t1 = 82; S(sc, t0 - 0.55, { display: "block" }); S(sc, t1 + 0.05, { display: "none" });
  const tX = cue("s8", "XML"), tS = cue("s8", "Submit"), tSu = cue("s8", "Submitted"), tI = cue("s8", "Indexed"), tD = cue("s8", "Difference"), tTr = cue("s8", "Track");
  const dock = cue("s8", "Monitoring", 0, true) + 0.04;
  const T = title(sc, { n: 7, lines: ["SITEMAP", "MONITORING"], size: 146, color: C.cyan, dark: true, cover: "tiles", treat: "rebuild", t: t0 + 0.02, dock, ly: 890 });
  const cam = add(sc, h("div.cam", { style: { perspective: "1800px", perspectiveOrigin: "50% 40%" } }));
  S(cam, 0, { visibility: "hidden" }); S(cam, t0 + 0.3, { visibility: "visible" });

  // XML document as a slab with depth
  const doc = add(cam, h("div.abs", { style: { left: "210px", top: "500px", width: "660px", height: "640px", transformStyle: "preserve-3d" } }));
  for (let i = 9; i >= 0; i--) doc.append(h("div.abs", { style: { inset: 0, borderRadius: "30px", background: i ? "#7f93b3" : "#fff", transform: `translateZ(${-i * 5}px)` } })); const face = add(doc.lastChild, h("div.abs", { style: { inset: 0, borderRadius: "30px", overflow: "hidden", color: "#202124" } }));
  face.append(h("div", { text: "sitemap.xml", style: { height: "82px", lineHeight: "82px", padding: "0 34px", background: "#0f8fb3", color: "#fff", fontWeight: 800, fontSize: "38px" } }));
  const code = add(face, h("div.mono", { style: { padding: "24px 34px", fontSize: "27px", lineHeight: "48px", whiteSpace: "pre", letterSpacing: "-.03em" } }));
  ['<span style="color:#8a94a6">&lt;urlset&gt;</span>', ...["/", "/services", "/pricing", "/blog/seo-audit"].flatMap((u) => [`  <span style="color:#8a94a6">&lt;loc&gt;</span><span style="color:#0b57d0">example.com${u}</span>`]), '  <span style="color:#8a94a6">…</span>', '<span style="color:#8a94a6">&lt;/urlset&gt;</span>'].forEach((l, i) => { const e = add(code, h("div", { html: l })); A(e, dock + 0.3 + i * 0.05, 0.3, { opacity: 0, x: -40 }, { opacity: 1, x: 0 }, "expo.out"); });
  A(doc, dock, 0.9, { rotationY: -120, rotationX: 25, y: 300, scale: 0.6 }, { rotationY: -22, rotationX: 9, y: 0, scale: 1 }, "expo.out"); const sub = tS + 0.12; A(doc, dock + 0.95, Math.max(0.3, sub - dock - 1.2), null, { rotationY: -13 }, "sine.inOut");
  // submit field
  const fld = add(cam, h("div.gsc", { style: { left: "96px", top: "1176px", width: "888px", height: "124px", borderRadius: "22px" } })); fld.append(h("div.abs", { html: '<span style="color:#80868b">example.com/</span>sitemap.xml', style: { left: "34px", top: "38px", fontSize: "38px" } })); const sb = add(fld, h("div.abs.btn", { text: "SUBMIT", style: { right: "24px", top: "24px", width: "200px", height: "76px", borderRadius: "12px", background: "#1a73e8", color: "#fff", fontWeight: 700, fontSize: "31px" } }));
  A(fld, tX - 0.1, 0.5, { y: 160, opacity: 0 }, { y: 0, opacity: 1 }, "expo.out"); const cur = cursor(fld, 560, 180, tX + 0.1); cur.move(800, 62, sub - 0.42, 0.36); cur.click(sub); press(sb, sub); cur.out(sub + 0.2);
  A(fld, sub + 0.3, 0.3, null, { y: 170, opacity: 0 }, "power3.in"); A(doc, sub + 0.18, 0.5, null, { scale: 0.2, y: -260, rotationY: 40, rotationX: 0, opacity: 0 }, "power3.in");

  // 120 URL dots run the pipeline: discover, crawl, index
  const N = 120, IDX = 96, cv = add(cam, h("canvas", { width: 1080, height: 900, style: { position: "absolute", left: 0, top: "470px" } })), g = cv.getContext("2d"), r = rng(9);
  const cell = (i, x0, y0, cols, st) => [x0 + (i % cols) * st, y0 + Math.floor(i / cols) * st]; const order = Array.from({ length: N }, (_, i) => i).sort((a, b) => ((a * 37) % N) - ((b * 37) % N)); const rank = []; order.forEach((d, k) => (rank[d] = k)); const jit = Array.from({ length: N }, () => [r() - 0.5, r() - 0.5, r()]);
  const st0 = sub + 0.3, st1 = tSu - 0.05, st2 = tI - 0.1, st3 = tD - 0.08;
  D(st0, t1 - st0, (p) => {
    const t = st0 + p * (t1 - st0); g.clearRect(0, 0, 1080, 900); if (p <= 0) return;
    for (let i = 0; i < N; i++) {
      const [jx, jy, jz] = jit[i], k = rank[i], isI = k < IDX;
      // A: burst out of the document into the "submitted" grid; B: copy travels to the "indexed" grid
      const a = ez((t - st0 - jz * 0.22) / 0.65), [gx, gy] = cell(i, 126, 268, 20, 43.4); const x = lerp(540 + jx * 60, gx, a) + Math.sin(a * Math.PI) * jx * 500, y = lerp(200 + jy * 40, gy, a) + Math.sin(a * Math.PI) * jy * 420;
      if (a <= 0) continue; const miss = clamp((t - st3 - (k - IDX) * 0.012) / 0.25);
      g.fillStyle = C.blue; g.globalAlpha = 1; g.beginPath(); g.roundRect(x - 16, y - 16, 32, 32, 8); g.fill();
      if (isI) { const b = io((t - st2 - (k / IDX) * 0.5) / 0.55); if (b > 0) { const [hx, hy] = cell(k, 122, 652, 24, 36); g.fillStyle = C.ok; const s2 = lerp(32, 28, b); const xx = lerp(gx, hx, b), yy = lerp(gy, hy, b); g.beginPath(); g.roundRect(xx - s2 / 2, yy - s2 / 2, s2, s2, 7); g.fill(); } }
      else if (miss > 0) { g.fillStyle = C.warn; const q = 32 + 10 * Math.sin(miss * Math.PI); g.globalAlpha = miss; g.beginPath(); g.roundRect(x - q / 2, y - q / 2, q, q, 9); g.fill(); g.globalAlpha = 1; }
    }
  });
  const lab = (tx, y, col, t, n) => { const e = add(cam, h("div.abs", { style: { left: "108px", top: y + "px", width: "864px", display: "flex", justifyContent: "space-between", alignItems: "flex-end" } }, h("div", { text: tx, style: { fontWeight: 800, fontSize: "50px", letterSpacing: "-.035em", color: col, wordSpacing: ".12em" } }))); const c = add(e, h("div", { style: { fontWeight: 800, fontSize: "84px", letterSpacing: "-.05em", lineHeight: 0.95, fontVariantNumeric: "tabular-nums" } })); count(c, t, 0.7, 0, n); A(e, t, 0.4, { opacity: 0, x: -80 }, { opacity: 1, x: 0 }, "expo.out"); return e; };
  snd("card", dock + 0.25, -16); snd("whoosh_tile1", sub + 0.32, -14); snd("data", sub + 0.55, -22); for (let i = 0; i < 9; i++) snd("tick", st0 + 0.12 + i * 0.05, -26, { pan: (i % 3 - 1) * 0.5 }); snd("glitch2", st2 + 0.35, -26); snd("ok", st2 + 0.95, -22); snd("warn", tD + 0.1, -16);
  // pipeline
  const pipe = add(cam, h("div.abs", { style: { left: "108px", top: "482px", width: "864px", height: "86px" } })); const steps = ["DISCOVER", "CRAWL", "INDEX"].map((x, i) => { const e = add(pipe, h("div.abs", { text: x, style: { left: i * 300 + "px", top: 0, width: "264px", height: "80px", lineHeight: "80px", textAlign: "center", borderRadius: "40px", background: "#17263c", color: "#8fa3c2", fontWeight: 800, fontSize: "36px", letterSpacing: "-.01em" } })); if (i) { const ln = add(pipe, h("div.abs", { style: { left: i * 300 - 34 + "px", top: "37px", width: "32px", height: "6px", borderRadius: "3px", background: "#50698f" } })); } return e; });
  A(pipe, sub + 0.35, 0.45, { y: -90, opacity: 0 }, { y: 0, opacity: 1 }, "expo.out"); [sub + 0.6, (st1 + st2) / 2, st2 + 0.25].forEach((t, i) => A(steps[i], t, 0.16, { backgroundColor: "#17263c", color: "#8fa3c2" }, { backgroundColor: [C.blue, C.violet, C.ok][i], color: i === 2 ? "#063524" : "#ffffff" }, "none"));
  const l1 = lab("SUBMITTED URLS", 602, "#fff", st1, N), l2 = lab("INDEXED PAGES", 1002, C.ok, st2 + 0.1, IDX);
  const dif = add(cam, h("div.abs", { style: { left: "96px", top: "1160px", width: "888px", height: "190px" } }));
  const chip = add(dif, h("div.abs", { style: { left: 0, top: "114px", width: "888px", height: "86px", borderRadius: "24px", background: C.warn, color: "#2a1a00", fontWeight: 800, fontSize: "44px", letterSpacing: "-.035em", lineHeight: "86px", padding: "0 32px", wordSpacing: ".1em", whiteSpace: "nowrap" }, text: "24 NOT INDEXED YET: CHECK WHY" })); A(chip, tD, 0.4, { scaleX: 0, transformOrigin: "0 50%" }, { scaleX: 1 }, "expo.out");
  const ill = add(cam, h("div.ill.d.abs", { text: "Illustrative data", style: { left: "560px", top: "640px", fontSize: "24px" } })); A(ill, st1 + 0.2, 0.3, { opacity: 0 }, { opacity: 1 }, "none");

  // everything clears for the seven-card system
  const tc = Math.min(80.35, Math.max(voEnd("s8") + 0.05, 79.6)); [pipe, l1, l2, dif, ill, cv].forEach((e, i) => A(e, tc - 0.1, 0.25, null, { opacity: 0, y: -60 }, "power2.in")); titleOut(T, tc - 0.05); A(T.num, tc - 0.05, 0.2, null, { opacity: 0 }, "power2.in"); A(T.panel, tc - 0.05, 0.2, { opacity: 1 }, { opacity: 0 }, "power2.in");
  const cl = add(cam, h("div.layer")), cards = makeCards(cl); cards.forEach((c, i) => A(c, tc + 0.05 + i * 0.075, 0.42, { x: (i % 2 ? 1 : -1) * 700, y: (i - 3) * 160, rotation: (i % 2 ? 1 : -1) * 18, opacity: 0 }, { x: 0, y: 0, rotation: 0, opacity: 1 }, "expo.out"));
  for (let i = 0; i < 7; i++) snd(i === 6 ? "hit_punch" : "pop", tc + 0.17 + i * 0.075, i === 6 ? -12 : -17, { pan: i === 6 ? 0 : i % 2 ? 0.35 : -0.35 });
  const k = add(cam, h("div.abs", { style: { left: "96px", top: "312px", fontWeight: 800, fontSize: "108px", letterSpacing: "-.045em", lineHeight: 1, wordSpacing: ".1em", whiteSpace: "nowrap" }, text: "ALL 7 TRICKS" })); A(k, tc + 0.1, 0.45, { clipPath: "inset(0 100% -10% 0)" }, { clipPath: "inset(0 -5% -10% 0)" }, "expo.out");
}
