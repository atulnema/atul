// Compares frames reached going forwards with the same frames reached going backwards. Any difference would show up as flicker in a parallel render
import { chromium } from "playwright-core"; import { pathToFileURL } from "url"; import crypto from "crypto";
const [a = 0.5, b = 89.5, step = 2.45] = process.argv.slice(2).map(Number); const br = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium", args: ["--allow-file-access-from-files", "--enable-unsafe-swiftshader"] });
const p = await br.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 0.25 }); await p.goto(pathToFileURL("index.html").href); await p.evaluate(() => window.__fontsReady);
const T = []; for (let t = a; t <= b; t += step) T.push(+t.toFixed(3));
const shot = async (t) => { await p.evaluate((x) => { window.__timelines.gsc7.time(x); return new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))); }, t); return crypto.createHash("md5").update(await p.screenshot()).digest("hex"); };
const f = {}; for (const t of T) f[t] = await shot(t); const bad = []; for (const t of [...T].reverse()) if ((await shot(t)) !== f[t]) bad.push(t); console.log(T.length, "frames compared, different:", bad.join(" ") || "none"); await br.close();
