import { h, s, A, S, D, add, tl, rng } from "./kit.js";
import { SCENES, C } from "../config/theme.js";
import { OWL_BODY, OWL_EYES, OWL_VIEWBOX } from "../config/brand.js";

export function owl(size, eyes = "#F47615") {
  const v = s("svg", { viewBox: OWL_VIEWBOX, width: size * 1335 / 1530, height: size });
  v.append(s("path", { d: OWL_BODY, fill: "#8A969A", "fill-rule": "evenodd" }), s("path", { d: OWL_EYES, fill: eyes, "fill-rule": "evenodd" })); return v;
}
export function buildBackground(film) {
  const bg = add(film, h("div.layer", { style: { zIndex: 0, background: "radial-gradient(120% 70% at 50% 34%, #131d31 0%, #0c1220 46%, #080B12 100%)" } }));
  // One soft light that moves to a new place and colour for each chapter
  const spots = [["#28D7FF", 540, 760], ["#28D7FF", 860, 560], ["#397BFF", 200, 700], ["#865DFF", 820, 900], ["#28D7FF", 540, 420], ["#397BFF", 860, 800], ["#865DFF", 220, 620], ["#28D7FF", 700, 960], ["#397BFF", 540, 760]];
  const ids = Object.keys(SCENES);
  spots.forEach(([col, x, y], i) => {
    const e = add(bg, h("div.abs", { style: { left: x - 800 + "px", top: y - 800 + "px", width: "1600px", height: "1600px", background: `radial-gradient(closest-side, ${col}30, ${col}12 45%, transparent)`, opacity: 0 } }));
    const [a, b] = SCENES[ids[i]]; A(e, i ? a - 0.3 : 0.35, 0.9, { opacity: 0 }, { opacity: 1 }, "power1.inOut"); if (i < 8) A(e, b - 0.3, 0.9, null, { opacity: 0 }, "power1.inOut");
  });
  // Drafting grid with slow parallax
  const grid = add(bg, h("div.abs", { style: { left: "-108px", top: "-216px", width: "1296px", height: "2352px", opacity: 0, backgroundImage: "linear-gradient(#9fc4ff17 1.5px,transparent 1.5px),linear-gradient(90deg,#9fc4ff17 1.5px,transparent 1.5px)", backgroundSize: "108px 108px", maskImage: "radial-gradient(75% 60% at 50% 42%, #000, transparent)" } }));
  A(grid, 0.4, 1.4, { opacity: 0 }, { opacity: 1 }, "power1.out");
  D(0, 90, (p) => { grid.style.transform = `translate3d(0,${(-(p * 1296) % 108).toFixed(2)}px,0)`; });
  const black = add(bg, h("div.layer", { style: { background: "#000" } })); A(black, 0.3, 0.9, { opacity: 1 }, { opacity: 0 }, "power1.out");
}
export function buildHeader(film) {
  const w = add(film, h("div.layer", { style: { zIndex: 5 } })); const bars = [];
  const mark = add(w, h("div.abs", { style: { left: "908px", top: "196px" } }, owl(68)));
  A(mark, 4.9, 0.6, { opacity: 0, y: -20 }, { opacity: 1, y: 0 }); A(mark, 82.0, 0.3, null, { opacity: 0 }, "power2.in");
  for (let i = 0; i < 7; i++) {
    const tr = add(w, h("div.abs", { style: { left: 108 + i * 110 + "px", top: "234px", width: "98px", height: "8px", borderRadius: "4px", background: "rgba(200,215,240,.2)", overflow: "hidden" } }));
    const f = add(tr, h("div.abs", { style: { inset: 0, background: "#fff", borderRadius: "4px", transformOrigin: "0 50%" } }));
    const [a, b] = SCENES["s" + (i + 2)]; A(tr, 6.95 + i * 0.05, 0.5, { opacity: 0, y: -16 }, { opacity: 1, y: 0 }); A(tr, 82 + i * 0.02, 0.25, null, { opacity: 0 }, "power2.in");
    A(f, a, b - a, { scaleX: 0 }, { scaleX: 1 }, "none");
  }
}
export function buildGrain(film) {
  // Fine static-pattern grain, shifted every second frame. Prevents banding in the dark gradients.
  const n = 256, c = document.createElement("canvas"); c.width = c.height = n; const x = c.getContext("2d"), im = x.createImageData(n, n), r = rng(7);
  for (let i = 0; i < n * n; i++) { const v = (r() + r() + r()) / 3 * 255; im.data.set([v, v, v, 255], i * 4); } x.putImageData(im, 0, 0);
  const g = add(film, h("div.abs", { style: { left: "-256px", top: "-256px", width: "1592px", height: "2432px", zIndex: 95, opacity: 0.055, mixBlendMode: "overlay", backgroundImage: `url(${c.toDataURL()})` } }));
  const r2 = rng(11), off = Array.from({ length: 97 }, () => [Math.floor(r2() * 256), Math.floor(r2() * 256)]);
  D(0, 90, (p) => { const o = off[Math.floor(p * 2700) % 97]; g.style.transform = `translate(${o[0]}px,${o[1]}px)`; });
}
