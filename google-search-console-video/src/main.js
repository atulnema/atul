import { tl, h, add, sound } from "./components/kit.js";
import { buildBackground, buildHeader, buildGrain } from "./components/frame.js";
import { buildCaptions } from "./subtitles/captions.js";
import s1 from "./scenes/s1_hook.js";
import s2 from "./scenes/s2_regex.js";
import s3 from "./scenes/s3_dates.js";
import s4 from "./scenes/s4_ctr.js";
import s5 from "./scenes/s5_position.js";
import s6 from "./scenes/s6_device.js";
import s7 from "./scenes/s7_inspect.js";
import s8 from "./scenes/s8_sitemap.js";
import s9 from "./scenes/s9_cta.js";

const film = document.getElementById("film");
buildBackground(film);
[s1, s2, s3, s4, s5, s6, s7, s8, s9].forEach((build, i) => { const el = add(film, h("div.scene", { id: `scene${i + 1}`, style: { zIndex: 10 + i } })); build(el); });
buildHeader(film);
buildCaptions(film);
buildGrain(film);
tl.set({}, {}, 90);
window.__timelines = window.__timelines || {};
window.__timelines["gsc7"] = tl;
// Load every face before the first frame, including those only used in later scenes
window.__hf = window.__hf || {}; window.__hf.buildReady = window.__hf.buildReady || {};
window.__hf.buildReady.fonts = window.__fontsReady = Promise.all([...document.fonts].map((f) => f.load()));
window.__sound = sound.sort((a, b) => a.t - b.t);
