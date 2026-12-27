// Bundles src/ into dist/bundle.js for index.html
import { build } from "esbuild";
await build({ entryPoints: ["src/main.js"], bundle: true, format: "iife", minify: true, outfile: "dist/bundle.js", loader: { ".css": "text" }, logLevel: "warning" });
console.log("built dist/bundle.js");
