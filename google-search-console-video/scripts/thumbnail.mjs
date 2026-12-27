// Renders the cover image to output/
import { build } from "esbuild"; import { chromium } from "playwright-core"; import fs from "fs"; import { pathToFileURL } from "url";
await build({ entryPoints: ["src/thumbnail.js"], bundle: true, format: "iife", outfile: "dist/thumbnail.js", logLevel: "warning" });
fs.writeFileSync("dist/thumbnail.html", fs.readFileSync("index.html", "utf8").replace(/<audio[^>]*><\/audio>/, "").replace(/href="src/g, 'href="../src').replace("dist/bundle.js", "thumbnail.js"));
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium", args: ["--allow-file-access-from-files", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
const p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); p.on("pageerror", (e) => console.log("PAGE ERROR", e.message)); await p.goto(pathToFileURL("dist/thumbnail.html").href); await p.evaluate(() => window.__ready); await p.waitForTimeout(300);
await p.screenshot({ path: "output/Google_Search_Console_7_Tricks_Thumbnail.png" }); await b.close();
