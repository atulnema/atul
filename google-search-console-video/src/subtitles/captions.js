import { h, add, S, A, tl } from "../components/kit.js";
import { words } from "../config/cues.js";
import { SCENES } from "../config/theme.js";
// Technical terms that turn cyan when spoken
export const TERMS = new Set("Google Search Console Regex Filter Date Comparison Low CTR High Impressions Position 8 20 URL Inspection Request Indexing Sitemap Monitoring Device Analysis Internal Linking Alphastrix Digital".split(" "));
const bare = (w) => w.replace(/[।,?!]/g, "");
// Pairs that must stay in one caption
const KEEP = [["Google", "Search"], ["Search", "Console"], ["Regex", "Filter"], ["Near", "Me"], ["28", "Days"], ["Last", "28"], ["Previous", "28"], ["Low", "CTR"], ["High", "Impressions"], ["Meta", "Description"], ["Position", "8"], ["8", "से"], ["से", "20"], ["URL", "Inspection"], ["Request", "Indexing"], ["Sitemap", "Monitoring"], ["Alphastrix", "Digital"], ["Internal", "Linking"], ["Live", "Test"], ["Indexed", "Pages"], ["Submitted", "URLs"], ["XML", "Sitemap"], ["Device", "Analysis"], ["Organic", "Traffic"], ["Important", "Page"], ["कर", "रहे"], ["रहे", "हैं"], ["रही", "है"], ["रहा", "है"], ["कर", "सकते"], ["सकते", "हैं"], ["हो", "सकते"], ["करते", "हैं"], ["मिस", "कर"], ["ठीक", "करने"], ["Issues", "ठीक"], ["Technical", "Issues"], ["SEO", "Tips"], ["Quick-Win", "SEO"], ["SEO", "Opportunities"]];
// Postpositions and auxiliaries never start a caption; conjunctions prefer to
const POST = new Set("से को में की के का है हैं पर ही तो रहा रही रहे सकते कीजिए करना लेना नहीं वाले कि तथा बाद बीच लिए".split(" ")), LEAD = new Set("और लेकिन बल्कि जिन्हें".split(" "));
const glue = (a, b) => (POST.has(bare(b)) && !/[।,?]$/.test(a)) || KEEP.some(([x, y]) => x === bare(a) && y === bare(b)) && !/[।,?]$/.test(a);
export function phrases(ws, max = 25) {
  const out = []; let cur = [];
  ws.forEach((w, i) => {
    cur.push(w); const len = cur.map((x) => x.w).join(" ").length, nx = ws[i + 1];
    if (!nx) { out.push(cur); return; }
    if (glue(w.w, nx.w) && len + nx.w.length < 38) return;
    if (/[।?,]$/.test(w.w) && len > 6 || len + nx.w.length + 1 > max || LEAD.has(bare(nx.w)) && len > 9) { out.push(cur); cur = []; }
  });
  // merge a stray short tail into the caption before it
  return out.reduce((a, p) => { const prev = a.at(-1); if (prev && p.map((x) => x.w).join(" ").length < 9 && !/[।?]$/.test(prev.at(-1).w)) prev.push(...p); else a.push([...p]); return a; }, []);
}
export function captionList() {
  const all = Object.entries(words).flatMap(([id, ws]) => phrases(ws).map((p) => ({ id, ws: p, t0: p[0].t0 - 0.06, t1: p.at(-1).t1 + 0.3 })));
  all.forEach((c, i) => { const n = all[i + 1]; if (n) c.t1 = Math.min(Math.max(c.t1, n.t0 - 0.35 < c.t1 ? n.t0 : c.t1), n.t0); c.t1 = Math.min(c.t1, 89.95); }); return all;
}
export function buildCaptions(film) {
  const L = add(film, h("div.layer", { style: { zIndex: 70 } }));
  captionList().forEach((c) => {
    const box = add(L, h("div.cap")), inn = add(box, h("div.in"));
    c.ws.forEach((w, i) => { const sp = h("span.cw", { text: w.w.replace("।", "") }); /* after Latin letters the danda reads as a capital I */ inn.append(sp, i < c.ws.length - 1 ? " " : ""); S(sp, w.t0 - 0.02, { color: TERMS.has(bare(w.w)) ? "#28D7FF" : "#ffffff" }); });
    S(box, Math.max(0, c.t0), { visibility: "visible" }); S(box, c.t1, { visibility: "hidden" });
    A(inn, Math.max(0, c.t0), 0.16, { scale: 0.94, opacity: 0.2 }, { scale: 1, opacity: 1 }, "power3.out");
  });
}
