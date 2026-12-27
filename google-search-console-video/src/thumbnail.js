// Cover image. Same 3D seven, type and palette as the film
import { h, s } from "./components/kit.js";
import { makeSeven } from "./visualisations/seven3d.js";
import { C } from "./config/theme.js";
import { OWL_BODY, OWL_EYES, OWL_VIEWBOX } from "./config/brand.js";
const film = document.getElementById("film"), add = (e) => (film.append(e), e), abs = (st, o = {}) => add(h("div.abs", { ...o, style: st }));
abs({ inset: 0, background: "radial-gradient(75% 48% at 62% 36%, #16407a 0%, #0d1b38 45%, #080B12 100%)" });
// a performance chart runs behind the number and out of the frame
const v = s("svg", { width: 1080, height: 1920, style: "position:absolute;left:0;top:0" }); const grid = s("g", { stroke: "#A9B5C8", "stroke-opacity": 0.12, "stroke-width": 2 }); for (let y = 420; y <= 1180; y += 152) grid.append(s("path", { d: `M0 ${y}H1080` })); v.append(grid);
v.append(s("path", { d: "M-20 1090C90 1070 150 960 250 985S400 1080 500 960S650 700 760 760S930 610 1100 470V1300H-20Z", fill: "#28D7FF", "fill-opacity": 0.1 }), s("path", { d: "M-20 1090C90 1070 150 960 250 985S400 1080 500 960S650 700 760 760S930 610 1100 470", fill: "none", stroke: "#28D7FF", "stroke-width": 12, "stroke-linecap": "round" }), s("path", { d: "M-20 1150C120 1120 200 1130 300 1080S520 1010 620 1020S850 900 1100 860", fill: "none", stroke: "#865DFF", "stroke-width": 10, "stroke-linecap": "round" })); film.append(v);
const cv = add(h("canvas", { style: { position: "absolute", left: "0px", top: "250px", width: "1080px", height: "1100px", filter: "drop-shadow(0 50px 60px rgba(0,0,0,.55))" } })); cv.width = 1080; cv.height = 1100;
makeSeven(cv)({ scale: 0.98, ry: -0.42, rx: 0.1, x: 0.25, y: -0.12 });
abs({ left: "92px", top: "232px", fontWeight: 800, fontSize: "82px", letterSpacing: "-.045em", lineHeight: 1, color: "#fff", whiteSpace: "nowrap", wordSpacing: ".06em" }, { text: "Google Search Console" });
abs({ left: 0, top: "1060px", width: "1080px", height: "860px", background: "linear-gradient(180deg, transparent 0%, rgba(8,11,18,.9) 17%, #080B12 50%)" });
abs({ left: "88px", top: "1178px", fontWeight: 800, fontSize: "128px", letterSpacing: "-.045em", lineHeight: 1, color: C.cyan, whiteSpace: "nowrap" }, { text: "POWERFUL" });
abs({ left: "86px", top: "1300px", fontWeight: 800, fontSize: "162px", letterSpacing: "-.05em", lineHeight: 1, color: "#fff", whiteSpace: "nowrap", wordSpacing: ".04em" }, { text: "SEO TRICKS" });
abs({ left: "92px", top: "1494px", fontFamily: "Mukta, sans-serif", fontWeight: 700, fontSize: "56px", lineHeight: 1.3, color: "#fff", whiteSpace: "nowrap" }, { text: "जो हर SEO Expert को पता होने चाहिए" });
const o = s("svg", { viewBox: OWL_VIEWBOX, width: 74, height: 85, style: "position:absolute;left:92px;top:1622px" }); o.append(s("path", { d: OWL_BODY, fill: "#A9B5C8", "fill-rule": "evenodd" }), s("path", { d: OWL_EYES, fill: "#F47615", "fill-rule": "evenodd" })); film.append(o);
abs({ left: "186px", top: "1642px", fontWeight: 700, fontSize: "42px", letterSpacing: "-.03em", lineHeight: 1, color: "#A9B5C8" }, { text: "Alphastrix Digital" });
window.__ready = Promise.all([...document.fonts].map((f) => f.load()));
