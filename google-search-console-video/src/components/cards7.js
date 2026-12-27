// The seven-card system: used at the end of scene 8 and the start of scene 9, same geometry in both
import { h, s } from "./kit.js";
import { C } from "../config/theme.js";
import { icon } from "./gsc.js";
export const TRICKS = [["01", "Regex Filter", C.cyan, 1, ["M4 5h16l-6 7.5V19l-4 2v-8.5z"]], ["02", "Date Comparison", C.blue, 0, ["M4 6h16v14H4z", "M4 10.5h16M8 3.5v4M16 3.5v4"]], ["03", "Low CTR", C.violet, 0, ["M4 6l6 6 3.5-3.5L20 16", "M20 11v5h-5"]], ["04", "Position 8–20", C.cyan, 1, ["M5 20v-5h4.5v5M9.8 20v-9h4.5v9M14.6 20V5H19v15"]], ["05", "Device Analysis", C.blue, 0, ["M3 5h13v9H3z", "M7 18h5M9.5 14v4", "M17.5 9H21v11h-4.500z"]], ["06", "URL Inspection", C.violet, 0, ["M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13", "M15.5 15.5 21 21"]], ["07", "Sitemap Monitoring", C.cyan, 1, ["M9.500 3h5v5h-5zM3 16h5v5H3zM16 16h5v5h-5z", "M12 8v4M5.500 16v-4h13v4"]]];
export const POS = TRICKS.map((_, i) => (i < 6 ? { x: 96 + (i % 2) * 452, y: 476 + Math.floor(i / 2) * 208, w: 436, h: 192 } : { x: 96, y: 1100, w: 888, h: 192 }));
export function makeCards(parent) {
  return TRICKS.map(([n, name, col, dark, ic], i) => {
    const p = POS[i], ink = dark ? "#06121C" : "#fff"; const c = h("div.abs", { style: { left: p.x + "px", top: p.y + "px", width: p.w + "px", height: p.h + "px", borderRadius: "28px", background: col, color: ink, boxShadow: "0 24px 50px rgba(0,0,0,.4)" } });
    c.append(h("div.abs", { text: n, style: { left: "30px", top: "22px", fontWeight: 800, fontSize: "64px", letterSpacing: "-.05em", lineHeight: 1 } }), h("div.abs", { text: name, style: { left: "30px", bottom: "26px", fontWeight: 800, fontSize: i === 6 ? "52px" : "42px", letterSpacing: "-.035em", lineHeight: 1.1, whiteSpace: "nowrap" } })); const ii = icon(ic, 72, ink, 1.9); ii.style.cssText += "position:absolute;right:28px;top:24px"; c.append(ii); parent.append(c); return c;
  });
}
