// Pieces of the Search Console interface, rebuilt in HTML for teaching. All figures shown are illustrative.
import { snd, h, s, add, A, S, D } from "./kit.js";
export const SITE = "example.com";
export const icon = (d, size = 36, col = "#5f6368", sw = 2.2) => { const v = s("svg", { viewBox: "0 0 24 24", width: size, height: size, style: "flex:none" }); [].concat(d).forEach((p) => v.append(s("path", { d: p, fill: "none", stroke: col, "stroke-width": sw, "stroke-linecap": "round", "stroke-linejoin": "round" }))); return v; };
export const I = { search: ["M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13", "M15.5 15.5 21 21"], plus: "M12 5v14M5 12h14", down: "M6 9l6 6 6-6", check: "M5 12.5l4.5 4.5L19 7.5", x: "M6 6l12 12M18 6 6 18", info: ["M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18", "M12 11v5M12 7.6v.2"], cal: ["M4 6h16v14H4z", "M4 10h16M8 3v4M16 3v4"], phone: "M8 3h8v18H8zM11 18h2", desk: "M3 5h18v11H3zM9 20h6M12 16v4" };
export function cursor(parent, x, y, t) {
  const c = add(parent, h("div.abs", { style: { left: 0, top: 0, zIndex: 50, width: "64px", height: "64px", transformOrigin: "8px 6px", filter: "drop-shadow(0 6px 8px rgba(0,0,0,.35))" } }));
  const v = s("svg", { viewBox: "0 0 24 24", width: 64, height: 64 }, s("path", { d: "M4 2.5 4 19.2 8.6 15.1 11.6 21.8 14.7 20.4 11.8 13.9 18 13.5Z", fill: "#111", stroke: "#fff", "stroke-width": 1.5, "stroke-linejoin": "round" })); c.append(v);
  let px = x, py = y; A(c, t, 0.25, { x, y, opacity: 0 }, { opacity: 1 }, "none");
  return {
    el: c,
    move(nx, ny, t0, d = 0.45) { A(c, t0, d, null, { x: nx }, "power3.inOut"); A(c, t0, d, null, { y: ny }, "power2.inOut"); px = nx; py = ny; },
    click(t0) { snd("click", t0, -13); A(v, t0 - 0.07, 0.07, { scale: 1, transformOrigin: "10% 10%" }, { scale: 0.8 }, "power2.in"); A(v, t0, 0.2, null, { scale: 1 }, "back.out(2)"); },
    out(t0) { A(c, t0, 0.18, null, { opacity: 0 }, "none"); },
  };
}
/** Press feedback on a button-like element. */
export const press = (el, t) => { A(el, t - 0.06, 0.07, { scale: 1 }, { scale: 0.95 }, "power2.in"); A(el, t + 0.01, 0.24, null, { scale: 1 }, "back.out(2.4)"); };
export const illustrative = (parent, x, y, dark = false, text = "Illustrative data") => add(parent, h("div.abs.ill" + (dark ? ".d" : ""), { text, style: { left: x + "px", top: y + "px" } }));
/** Card enters tilted in perspective, then sits flat. */
export const tiltIn = (card, t, { y = 900, rx = 38, d = 0.85 } = {}) => (snd("card", t + 0.2, -17), 0) || A(card, t, d, { y, rotationX: rx, transformPerspective: 1900, scale: 0.92 }, { y: 0, rotationX: 0, transformPerspective: 1900, scale: 1 }, "expo.out");
