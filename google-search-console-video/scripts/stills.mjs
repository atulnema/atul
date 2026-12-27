// node scripts/stills.mjs out_dir 1.0 2.5 ...   Seeks the paused timeline in headless Chromium and saves PNG stills (half size unless FULL=1)
import { chromium } from "playwright-core"; import http from "http"; import fs from "fs"; import path from "path";
const [out, ...ts] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const mime = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".wav": "audio/wav", ".png": "image/png" };
const srv = http.createServer((q, r) => { const f = path.join(process.cwd(), decodeURI(q.url.split("?")[0])); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404).end(); return; } r.writeHead(200, { "content-type": mime[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(r); }).listen(0);
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium", args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: process.env.FULL ? 1 : 0.5 });
p.on("pageerror", (e) => console.log("PAGE ERROR", e.message)); p.on("console", (m) => m.type() === "error" && !/404/.test(m.text()) && console.log("console:", m.text()));
await p.goto(`http://localhost:${srv.address().port}/index.html`); await p.evaluate(() => window.__fontsReady);
for (const t of ts) { await p.evaluate((x) => { window.__timelines.gsc7.time(x); return new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))); }, +t); await p.screenshot({ path: `${out}/${(+t).toFixed(2).padStart(5, "0")}.png` }); }
await b.close(); srv.close();
