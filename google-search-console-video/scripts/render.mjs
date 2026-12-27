// Renders the picture with HyperFrames, then muxes the finished mix. node scripts/render.mjs [start end]  (seconds, for a test clip)
import { spawnSync } from "child_process"; import fs from "fs";
const [a, b] = process.argv.slice(2); const clip = a !== undefined; const env = { ...process.env, HYPERFRAMES_NO_TELEMETRY: "1", DO_NOT_TRACK: "1" };
const run = (c, x) => { const t = Date.now(); const r = spawnSync(c, x, { stdio: "inherit", env }); if (r.status) process.exit(r.status); console.log(`${c} ${x[0]}: ${((Date.now() - t) / 1000).toFixed(0)} s`); };
fs.mkdirSync("output/work", { recursive: true });
const raw = clip ? `output/work/clip_${a}_${b}.mp4` : "output/work/picture.mp4";
run("npx", ["hyperframes", "render", ".", "-o", raw, "-f", "60", "--crf", process.env.CRF || "11", "--sdr", "--keyframe-interval", "1", "--workers", process.env.WORKERS || "auto", ...(clip ? ["--start", a, "--end", b] : [])]);
const out = clip ? raw.replace(".mp4", "_av.mp4") : "output/Google_Search_Console_7_Tricks_Master.mp4";
run("ffmpeg", ["-y", "-v", "error", "-i", raw, ...(clip ? ["-ss", a, "-t", String(b - a)] : []), "-i", "assets/audio/master_mix.wav", "-map", "0:v:0", "-map", "1:a:0", "-c:v", "copy",
  "-bsf:v", "h264_metadata=colour_primaries=1:transfer_characteristics=1:matrix_coefficients=1:video_full_range_flag=0", "-c:a", "aac", "-b:a", "320k", "-ar", "48000", "-ac", "2", ...(clip ? [] : ["-t", "90"]),
  "-metadata", "title=Google Search Console: 7 Powerful SEO Tricks", "-metadata:s:a:0", "language=hin", "-movflags", "+faststart", out]);
console.log(out);
