// Prints the caption lines so breaks can be proof-read
import { build } from "esbuild";
await build({ stdin: { contents: 'export {captionList} from "./src/subtitles/captions.js"', resolveDir: process.cwd() }, bundle: true, format: "esm", platform: "node", outfile: "dist/caps.mjs", logLevel: "error" });
globalThis.document = { fonts: [] };
const { captionList } = await import(process.cwd() + "/dist/caps.mjs"); for (const c of captionList()) console.log(c.id, c.t0.toFixed(2), c.t1.toFixed(2), c.ws.map((w) => w.w).join(" "));
