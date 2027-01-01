#!/usr/bin/env node
/**
 * Alfastrix custom-format renderer (test phase).
 *
 *   node render.mjs <render-spec.json> --proof            proof MP4 + contact sheet + report (allowed at any gate)
 *   node render.mjs <render-spec.json> --final            final MP4 (refused unless gates 1-3 are approved and a passing proof exists)
 *   node render.mjs <render-spec.json> --stills 1,4.5,9   PNG stills from the live template, no video
 *
 * Pipeline: template.html + spec -> work folder -> headless Chromium (Playwright) seeks the GSAP timeline
 * frame by frame -> PNG frames piped to ffmpeg (H.264, yuv420p) -> ffprobe verification -> contact sheet.
 * It never touches the upstream claude-animation-skills repository.
 */
import { spawn, spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_ROOT = path.resolve(HERE, '..');
const REGISTRY = path.join(STUDIO_ROOT, 'format-library', 'formats.registry.json');
const TEMPLATES = path.join(STUDIO_ROOT, 'templates');
const SAFE = { top: 220, bottom: 1500, side: 100 };
const REQUIRED_FOR_FINAL = ['gate1_brief', 'gate2_concept', 'gate3_script_storyboard'];

const die = (msg) => { console.error(`\n[render] ${msg}\n`); process.exit(1); };
const log = (msg) => console.log(`[render] ${msg}`);

function loadPlaywright() {
  const require = createRequire(import.meta.url);
  try { return require('playwright'); } catch {}
  try { return require('/opt/node-tools/node_modules/playwright'); } catch {}
  die('Playwright is not available. On the render machine run: npm i -g playwright && npx playwright install chromium');
}

function parseArgs(argv) {
  const a = { spec: null, mode: null, stills: null };
  for (let i = 0; i < argv.length; i++) {
    const v = argv[i];
    if (v === '--proof') a.mode = 'proof';
    else if (v === '--final') a.mode = 'final';
    else if (v === '--stills') { a.mode = 'stills'; a.stills = (argv[++i] || '').split(',').map(Number).filter((n) => !Number.isNaN(n)); }
    else if (!a.spec) a.spec = v;
  }
  if (!a.spec || !a.mode) die('usage: node render.mjs <render-spec.json> --proof | --final | --stills 1,4.5');
  return a;
}

function readJSON(p, label) {
  try { return JSON.parse(fs.readFileSync(p, 'utf8')); } catch (e) { die(`could not read ${label} at ${p}: ${e.message}`); }
}

function checkPlaceholders(spec) {
  const hits = [];
  const walk = (v, where) => {
    if (typeof v === 'string' && /REPLACE_ME/.test(v)) hits.push(where);
    else if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${where}[${i}]`));
    else if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => walk(x, `${where}.${k}`));
  };
  walk(spec, 'spec');
  if (hits.length) die(`spec still contains placeholders: ${hits.join(', ')}`);
}

function checkGates(projectDir, mode, outBase) {
  const file = path.join(projectDir, 'approvals.json');
  const approvals = fs.existsSync(file) ? readJSON(file, 'approvals.json') : null;
  if (mode !== 'final') return approvals;
  if (!approvals) die('final render refused: approvals.json not found. Create the project with new_project.py.');
  const missing = REQUIRED_FOR_FINAL.filter((g) => !(approvals[g] && approvals[g].approved === true));
  if (missing.length) die(`final render refused: these gates are not approved yet: ${missing.join(', ')}`);
  const proofReport = `${outBase}.proof.report.json`;
  if (!fs.existsSync(proofReport)) die('final render refused: no proof render found. Run --proof and inspect the contact sheet first.');
  const pr = readJSON(proofReport, 'proof report');
  if (!pr.verification || !pr.verification.pass) die('final render refused: the latest proof did not pass verification.');
  return approvals;
}

function copyInto(src, dst) {
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.copyFileSync(src, dst);
}

function prepareWork(templateDir, spec, workDir, projectDir) {
  fs.rmSync(workDir, { recursive: true, force: true });
  fs.mkdirSync(workDir, { recursive: true });
  const nm = path.join(HERE, 'node_modules');
  if (!fs.existsSync(path.join(nm, 'gsap'))) die(`GSAP not installed: run  (cd "${HERE}" && npm install)`);
  const html = fs.readFileSync(path.join(templateDir, 'template.html'), 'utf8');
  const data = JSON.stringify(spec).replace(/<\//g, '<\\/');
  fs.mkdirSync(path.join(workDir, 'scene'), { recursive: true });
  fs.writeFileSync(path.join(workDir, 'scene', 'index.html'), html.replace('__SPEC__', data));
  for (const f of ['brand.css', 'stage.js']) copyInto(path.join(HERE, 'runtime', f), path.join(workDir, 'runtime', f));
  copyInto(path.join(nm, 'gsap', 'dist', 'gsap.min.js'), path.join(workDir, 'vendor', 'gsap.min.js'));
  const fonts = [
    ['@fontsource/manrope', ['manrope-latin-500-normal.woff2', 'manrope-latin-700-normal.woff2', 'manrope-latin-800-normal.woff2']],
    ['@fontsource/inter', ['inter-latin-400-normal.woff2', 'inter-latin-500-normal.woff2', 'inter-latin-600-normal.woff2']],
    ['@fontsource/jetbrains-mono', ['jetbrains-mono-latin-500-normal.woff2']],
  ];
  for (const [pkg, files] of fonts) for (const f of files) copyInto(path.join(nm, pkg, 'files', f), path.join(workDir, 'fonts', f));
  // Template-local assets (svg, images) travel with the scene
  for (const f of fs.readdirSync(templateDir)) {
    if (!['template.html', 'README.md'].includes(f) && !f.endsWith('.json')) {
      const s = path.join(templateDir, f);
      if (fs.statSync(s).isFile()) copyInto(s, path.join(workDir, 'scene', f));
    }
  }
  // Project assets (real logo, screenshots) are referenced in specs as "assets/<file>"
  const assets = path.join(projectDir, 'assets');
  if (fs.existsSync(assets)) for (const f of fs.readdirSync(assets)) {
    const s = path.join(assets, f);
    if (fs.statSync(s).isFile() && !f.endsWith('.md')) copyInto(s, path.join(workDir, 'scene', 'assets', f));
  }
  return path.join(workDir, 'scene', 'index.html');
}

async function openStage(entry, query) {
  const { chromium } = loadPlaywright();
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(pathToFileURL(entry).href + query);
  try {
    await page.waitForFunction(() => window.__STAGE || window.__STAGE_ERROR, null, { timeout: 30000 });
  } catch {
    await browser.close();
    die(`template never registered a timeline.\n${errors.join('\n')}`);
  }
  const err = await page.evaluate(() => window.__STAGE_ERROR || null);
  if (err) { await browser.close(); die(`template error: ${err}`); }
  const duration = await page.evaluate(() => window.__STAGE.duration);
  return { browser, page, duration, errors };
}

const seek = (page, t) => page.evaluate((tt) => { window.__STAGE.timeline.seek(tt, false); }, t);

function ffprobe(file) {
  const r = spawnSync('ffprobe', ['-v', 'error', '-count_frames', '-select_streams', 'v:0', '-show_entries',
    'stream=width,height,r_frame_rate,nb_read_frames,codec_name,pix_fmt:format=duration', '-of', 'json', file], { encoding: 'utf8' });
  if (r.status !== 0) die(`ffprobe failed: ${r.stderr}`);
  const j = JSON.parse(r.stdout);
  const s = j.streams[0];
  const [n, d] = s.r_frame_rate.split('/').map(Number);
  return { width: s.width, height: s.height, fps: n / d, frames: Number(s.nb_read_frames), codec: s.codec_name, pix_fmt: s.pix_fmt, duration: Number(j.format.duration) };
}

function contactSheet(video, out, duration, n = 8) {
  const tmp = fs.mkdtempSync(path.join(path.dirname(out), '.sheet-'));
  const tw = 270, th = 480, k = tw / 1080;
  const box = `drawbox=x=${Math.round(SAFE.side * k)}:y=${Math.round(SAFE.top * k)}:w=${Math.round((1080 - 2 * SAFE.side) * k)}:h=${Math.round((SAFE.bottom - SAFE.top) * k)}:color=red@0.85:t=2`;
  const times = [];
  for (let i = 0; i < n; i++) {
    const t = Math.min(duration - 0.05, ((i + 0.5) * duration) / n);
    times.push(Number(t.toFixed(2)));
    const r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-ss', t.toFixed(3), '-i', video, '-frames:v', '1', '-vf', `scale=${tw}:${th},${box}`, path.join(tmp, `f${String(i).padStart(2, '0')}.png`)]);
    if (r.status !== 0) die(`contact sheet frame failed: ${r.stderr}`);
  }
  const cols = 4, rows = Math.ceil(n / cols);
  const r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-framerate', '1', '-i', path.join(tmp, 'f%02d.png'), '-vf', `tile=${cols}x${rows}:padding=6:color=white`, '-frames:v', '1', '-q:v', '3', out]);
  fs.rmSync(tmp, { recursive: true, force: true });
  if (r.status !== 0) die(`contact sheet tile failed: ${r.stderr}`);
  return times;
}

async function renderVideo(entry, query, out, fps) {
  const { browser, page, duration, errors } = await openStage(entry, query);
  const frames = Math.round(duration * fps);
  log(`timeline ${duration.toFixed(2)} s -> ${frames} frames at ${fps} fps`);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'png', '-i', '-',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', '-r', String(fps), '-movflags', '+faststart', out],
    { stdio: ['pipe', 'inherit', 'inherit'] });
  const done = new Promise((res, rej) => ff.on('close', (c) => (c === 0 ? res() : rej(new Error(`ffmpeg exited ${c}`)))));
  const started = Date.now();
  for (let i = 0; i < frames; i++) {
    await seek(page, i / fps);
    const buf = await page.screenshot({ type: 'png' });
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
    if (i % 60 === 0) process.stdout.write(`\r[render] frame ${i}/${frames}`);
  }
  ff.stdin.end();
  await done;
  await browser.close();
  process.stdout.write(`\r[render] frame ${frames}/${frames} in ${((Date.now() - started) / 1000).toFixed(1)} s\n`);
  return { duration, frames, errors };
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const specPath = path.resolve(args.spec);
  const projectDir = path.dirname(specPath);
  const spec = readJSON(specPath, 'render spec');
  checkPlaceholders(spec);

  const registry = readJSON(REGISTRY, 'format registry');
  const fmt = registry.formats.find((f) => f.id === spec.format_id);
  if (!fmt) die(`unknown format_id "${spec.format_id}". Known: ${registry.formats.map((f) => f.id).join(', ')}`);
  const templateDir = path.join(TEMPLATES, fmt.id);
  if (!fs.existsSync(path.join(templateDir, 'template.html'))) {
    die(`format "${fmt.name}" has no custom template built yet (status: ${fmt.status.template}). See ${path.relative(STUDIO_ROOT, REGISTRY)}.`);
  }

  const name = spec.name || path.basename(projectDir);
  const outBase = path.join(projectDir, 'renders', name);
  checkGates(projectDir, args.mode, outBase);

  const fps = (spec.canvas && spec.canvas.fps) || 30;
  const renderSpec = { ...spec, __proof: args.mode === 'proof' };
  const entry = prepareWork(templateDir, renderSpec, path.join(projectDir, '.work', name), projectDir);

  if (args.mode === 'stills') {
    const { browser, page } = await openStage(entry, '?guides');
    const dir = path.join(projectDir, 'stills');
    fs.mkdirSync(dir, { recursive: true });
    for (const t of args.stills) {
      await seek(page, t);
      const f = path.join(dir, `${name}-t${t.toFixed(2)}.png`);
      await page.screenshot({ path: f });
      log(`still ${path.relative(projectDir, f)}`);
    }
    await browser.close();
    return;
  }

  const out = `${outBase}.${args.mode}.mp4`;
  const { duration, frames, errors } = await renderVideo(entry, args.mode === 'proof' ? '?proof' : '', out, fps);

  const probe = ffprobe(out);
  const checks = {
    file_exists: fs.existsSync(out),
    width_1080: probe.width === 1080,
    height_1920: probe.height === 1920,
    fps_30: Math.abs(probe.fps - fps) < 0.01,
    frame_count_matches: probe.frames === frames,
    duration_matches: Math.abs(probe.duration - frames / fps) < 0.1,
    h264_yuv420p: probe.codec === 'h264' && probe.pix_fmt === 'yuv420p',
    no_template_errors: errors.length === 0,
  };
  const pass = Object.values(checks).every(Boolean);
  const sheet = `${outBase}.${args.mode}.sheet.jpg`;
  const sheetTimes = contactSheet(out, sheet, probe.duration);
  const report = {
    format: fmt.name, format_id: fmt.id, mode: args.mode, output: path.relative(projectDir, out),
    contact_sheet: path.relative(projectDir, sheet), sheet_times_s: sheetTimes,
    expected: { width: 1080, height: 1920, fps, frames, duration_s: Number((frames / fps).toFixed(3)) },
    probe, verification: { pass, checks }, template_errors: errors,
    rendered_at: new Date().toISOString(),
    note: 'Automated technical checks only. Visual, copy, contrast and claims QA must be done by inspecting the contact sheet and the video, and recorded in qa.md.',
  };
  fs.writeFileSync(`${outBase}.${args.mode}.report.json`, JSON.stringify(report, null, 2));
  log(`${pass ? 'PASS' : 'FAIL'}  ${path.relative(process.cwd(), out)}  ${probe.width}x${probe.height} ${probe.fps}fps ${probe.duration.toFixed(2)}s ${probe.frames} frames`);
  log(`contact sheet: ${path.relative(process.cwd(), sheet)}`);
  if (!pass) { console.error(JSON.stringify(checks, null, 2)); process.exit(2); }
}

main().catch((e) => die(e.stack || String(e)));
