// Scene 2, 7-17 s. Regex filter in the Performance report.
import { snd, h, s, add, A, AS, S, D, type, shake, clamp, lerp, blurMove } from "../components/kit.js";
import { cue } from "../config/cues.js";
import { title, titleOut, keyword, underline } from "../typography/titles.js";
import { icon, I, cursor, press, illustrative, tiltIn } from "../components/gsc.js";

const ROWS = [["best seo agency", 412, "18.2K", "best"], ["what is seo", 96, "22.9K"], ["top seo tools", 388, "15.4K", "top"], ["seo audit price", 251, "9.7K", "price"], ["seo meaning", 74, "19.1K"], ["seo company near me", 306, "7.8K", "near me"], ["on page seo", 120, "8.8K"], ["backlinks", 88, "6.1K"]];
export default function (sc) {
  const t0 = 7, t1 = 17; S(sc, t0 - 0.35, { display: "block" }); S(sc, t1 + 0.3, { display: "none" });
  const dock = cue("s2", "Filter", 0, true) + 0.05;
  const T = title(sc, { n: 1, lines: ["REGEX", "FILTER"], size: 214, color: "#28D7FF", dark: true, cover: "bars", treat: "mask", t: t0 + 0.02, dock });
  const cam = add(sc, h("div.cam"));
  S(cam, 0, { visibility: "hidden" }); S(cam, t0 + 0.3, { visibility: "visible" });
  const card = add(cam, h("div.gsc", { style: { left: "96px", top: "476px", width: "888px", height: "680px" } })); tiltIn(card, dock + 0.02);
  card.append(h("div.hd", {}, h("span", { text: "Performance on Search results" }))); illustrative(card, 680, 36);
  const chips = add(card, h("div.abs", { style: { left: "36px", top: "118px", display: "flex", gap: "16px", alignItems: "center" } }));
  chips.append(h("div.chip", { text: "Search type: Web" }), h("div.chip", { text: "Last 28 days" }));
  const addF = add(chips, h("div.btn", { style: { gap: "8px", padding: "0 18px", height: "58px", borderRadius: "29px" } }, icon(I.plus, 34, "#1a73e8", 2.6), "Add filter"));
  const body = add(card, h("div.abs", { style: { left: 0, right: 0, top: "196px", height: "500px" } }));
  body.append(h("div.tabs", {}, h("div.on", { text: "QUERIES" }), h("div", { text: "PAGES" }), h("div", { text: "COUNTRIES" }), h("div", { text: "DEVICES" })));
  const th = add(body, h("div.row", { style: { top: "74px", height: "56px", fontSize: "24px", color: "#5f6368" } }, h("div.q", { text: "Top queries" }), h("div.n", { text: "Clicks", style: { color: "#4285F4", fontWeight: 700 } }), h("div.n", { text: "Impressions", style: { color: "#5E35B1", fontWeight: 700 } })));

  const tMul = cue("s2", "एक"), tBest = cue("s2", "Best"), tTop = cue("s2", "Top"), tPr = cue("s2", "Price"), tNear = cue("s2", "Near"), tW = cue("s2", "वाले"), tOne = cue("s2", "एक", 1), tAn = cue("s2", "Analyse");
  const apply = tW + 0.12;
  let slot = 0; const H = 68;
  ROWS.forEach(([q, c, im, hit], i) => {
    const r = add(body, h("div.row", { style: { top: "130px", height: H + "px" } })); const qd = add(r, h("div.q"));
    if (hit) { const [a, b] = q.split(hit); const mk = h("span", { style: { position: "relative", display: "inline-block", whiteSpace: "pre" } }); const m = add(mk, h("span.abs", { style: { left: "-5px", right: "-5px", top: "-2px", bottom: "-2px", background: "#9BEBFF", borderRadius: "7px", transformOrigin: "0 50%" } })); mk.append(h("span", { text: hit, style: { position: "relative", fontWeight: 700 } })); qd.append(a, mk, b); A(m, apply + 0.42 + slot * 0.13, 0.32, { scaleX: 0 }, { scaleX: 1 }, "expo.out"); } else qd.textContent = q;
    r.append(h("div.n", { text: c }), h("div.n", { text: im }));
    A(r, dock + 0.25 + i * 0.045, 0.45, { y: i * H + 60, opacity: 0 }, { y: i * H, opacity: 1 }, "expo.out");
    if (hit) { A(r, apply + 0.12, 0.5, null, { y: slot * H }, "expo.inOut"); slot++; } else A(r, apply, 0.2, null, { opacity: 0, x: 70 }, "power2.in");
  });
  // room for the applied filter chip
  const qc = add(card, h("div.chip", { style: { position: "absolute", left: "36px", top: "190px", background: "#c9f4ff", color: "#06485c" } }, h("span", { text: "Query:\u00a0" }), h("span.mono", { text: "(best|top|price|near me)", style: { fontSize: "26px" } })));
  A(body, apply, 0.45, { y: 0 }, { y: 70 }, "expo.inOut"); A(qc, apply + 0.05, 0.4, { scale: 0.6, opacity: 0, transformOrigin: "0 50%" }, { scale: 1, opacity: 1 }, "back.out(1.6)");

  // menu, then the regex dialog
  const cur = cursor(card, 700, 560, dock + 0.45); const click1 = tMul + 0.28; cur.move(620, 142, click1 - 0.5); cur.click(click1); press(addF, click1);
  const menu = add(card, h("div.abs", { style: { left: "520px", top: "186px", width: "300px", padding: "12px 0", background: "#fff", borderRadius: "12px", boxShadow: "0 14px 44px rgba(0,0,0,.3)", fontSize: "30px", transformOrigin: "20% 0" } }));
  const items = ["Query", "Page", "Country", "Device"].map((x, i) => add(menu, h("div", { text: x, style: { height: "64px", lineHeight: "64px", padding: "0 32px", background: "#fff" } })));
  A(menu, click1 + 0.04, 0.26, { scaleY: 0, opacity: 0 }, { scaleY: 1, opacity: 1 }, "expo.out"); const click2 = click1 + 0.62; cur.move(610, 218, click1 + 0.16, 0.36); A(items[0], click1 + 0.4, 0.08, { backgroundColor: "#fff" }, { backgroundColor: "#e8f0fe" }, "none"); cur.click(click2); A(menu, click2 + 0.06, 0.14, null, { opacity: 0 }, "none");
  const dim = add(card, h("div.abs", { style: { inset: 0, background: "rgba(32,33,36,.55)" } })); A(dim, click2 + 0.05, 0.22, { opacity: 0 }, { opacity: 1 }, "none"); A(dim, apply, 0.2, null, { opacity: 0 }, "none");
  const dl = add(card, h("div.abs", { style: { left: "54px", top: "112px", width: "780px", height: "470px", background: "#fff", borderRadius: "18px", padding: "34px 42px", boxShadow: "0 30px 80px rgba(0,0,0,.4)", fontSize: "30px", color: "#202124" } }));
  dl.append(h("div", { text: "Query", style: { fontSize: "38px", fontWeight: 500 } }));
  const sel = (t, x, y, w) => add(dl, h("div.abs", { style: { left: x + "px", top: y + "px", width: w + "px", height: "72px", border: "2px solid #9aa0a6", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 18px 0 24px" } }, t, icon(I.down, 32)));
  sel("Custom (regex)", 42, 100, 336); sel("Matches regex", 402, 100, 336);
  const field = add(dl, h("div.abs", { style: { left: "42px", top: "206px", width: "696px", height: "104px", background: "#f1f6fe", borderRadius: "10px 10px 0 0", borderBottom: "5px solid #1a73e8", padding: "28px 22px" } }));
  const code = add(field, h("span.mono", { style: { fontSize: "44px", fontWeight: 700, letterSpacing: "-.02em", whiteSpace: "pre" } }));
  add(dl, h("div.abs.btn", { text: "CANCEL", style: { right: "210px", bottom: "34px", height: "60px" } })); const ap = add(dl, h("div.abs.btn", { text: "APPLY", style: { right: "42px", bottom: "34px", height: "64px", padding: "0 34px", borderRadius: "8px", background: "#1a73e8", color: "#fff" } }));
  A(dl, click2 + 0.08, 0.4, { scale: 0.82, opacity: 0, y: 40 }, { scale: 1, opacity: 1, y: 0 }, "expo.out"); A(dl, apply + 0.02, 0.18, null, { scale: 0.94, opacity: 0 }, "power2.in");
  [tBest - 0.12, tTop - 0.1, tPr - 0.1, tNear - 0.1].forEach((t, j) => { for (let i = 0; i < [4, 3, 4, 5][j]; i++) snd("key" + (1 + (i + j) % 3), t + 0.03 + i * 0.07, -22); }); snd("latch", apply + 0.25, -20); for (let i = 0; i < 4; i++) snd("tick2", apply + 0.5 + i * 0.13, -23);
  // each alternative is typed as it is spoken
  const segs = [["(best", tBest - 0.12, 0.24], ["|top", tTop - 0.1, 0.2], ["|price", tPr - 0.1, 0.26], ["|near me)", tNear - 0.1, 0.36]];
  const spans = segs.map(([tx]) => add(code, h("span", { style: { color: "#202124" } }))); const car = add(code, h("span.caret", { style: { height: "50px", background: "#1a73e8" } }));
  segs.forEach(([tx, a, d], i) => { D(a, d, (p) => { const v = tx.slice(0, Math.round(p * tx.length)); if (spans[i].textContent !== v) spans[i].textContent = v; }); });
  cur.move(560, 400, click2 + 0.14, 0.4); cur.move(770, 545, apply - 0.62, 0.52); cur.click(apply); press(ap, apply); cur.out(apply + 0.3);

  // magnifier: a real lens over the field, reading the pattern back large
  const big = add(cam, h("div.abs", { style: { left: "96px", top: "1176px", width: "888px", height: "176px" } }));
  const lens = add(big, h("div.abs", { style: { left: 0, top: 0, width: "888px", height: "150px", borderRadius: "75px", background: "#0b1322", border: "7px solid #28D7FF", boxShadow: "0 24px 60px rgba(0,0,0,.5), inset 0 0 40px rgba(40,215,255,.16)", overflow: "hidden" } }));
  const hand = add(big, h("div.abs", { style: { left: "826px", top: "128px", width: "120px", height: "26px", borderRadius: "13px", background: "#28D7FF", transform: "rotate(45deg)", transformOrigin: "0 50%" } }));
  const rd = add(lens, h("div.abs.mono", { style: { left: "42px", top: "35px", fontSize: "56px", fontWeight: 700, letterSpacing: "-.035em", whiteSpace: "pre" } })); const cols = ["#28D7FF", "#42DCA5", "#FFB84D", "#B9A2FF"];
  segs.forEach(([tx, a, d], i) => { const sp = add(rd, h("span")); const pre = add(sp, h("span", { style: { color: "#7f8ca3" } })), wd = add(sp, h("span", { style: { color: cols[i] } })), post = add(sp, h("span", { style: { color: "#7f8ca3" } })); const core = tx.replace(/[(|)]/g, ""), pf = tx[0], ps = tx.endsWith(")") ? ")" : ""; D(a + 0.03, d, (p) => { const n = Math.round(p * tx.length); pre.textContent = n > 0 ? pf : ""; wd.textContent = core.slice(0, Math.max(0, n - 1)); post.textContent = n === tx.length ? ps : ""; }); });
  snd("whoosh_tile3", tBest - 0.38, -17); A(big, tBest - 0.5, 0.5, { x: 1000, rotation: 7 }, { x: 0, rotation: 0 }, "expo.out"); blurMove(big, tBest - 0.5, 0.36, 26, 0, 0.12); A(big, tOne - 0.22, 0.26, null, { x: -1100 }, "power3.in");
  // keywords
  keyword(cam, "ONE FILTER", { t: tOne - 0.04, y: 1172, size: 100, mode: "slam" }); keyword(cam, "MULTIPLE KEYWORDS", { t: Math.max(tOne + 0.5, tAn - 0.4), y: 1280, size: 79, color: "#28D7FF", mode: "whip" });

  // exit: data lines sweep the frame
  A(cam, t1 - 0.3, 0.42, { x: 0 }, { x: -220 }, "power3.in"); titleOut(T, t1 - 0.25);
}
