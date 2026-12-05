# Alfastrix Video Studio: Multi-Format Integration Report

**Status: TEST PHASE.** Nothing here is final or production-approved. One format (Kinetic Typography) has passed a technical proof render. The other nine are not operational.

Date: 5 December 2026 · Branch: `ccr-7f0e4565-mfuu6e`

---

## 1. Summary

Here's where things stand:

- The uploaded pack (CLAUDE.md, 10 format guides, templates, brand config, prompts, QA checklist) is now in `video-studio/`. The files are unchanged from the upload.
- The upstream animation repository (`artemnovitckii/claude-animation-skills`) was **cloned read-only into a scratch folder for inspection**. It is not installed, not modified and not committed here.
- A shared render kit, a format registry, a format selector and gate-enforcing project tooling were built in `video-studio/studio/`.
- One custom template, **Kinetic Typography**, was built and proof-rendered: 1080 × 1920, 30 fps, 23.1 s, 693 frames, H.264. All automated checks passed and the contact sheet was inspected.
- **No format is "operational" yet.** That label requires a real project to clear Gates 1–5, including a real logo and audio.

---

## 2. Audit: what existed and what was missing

### 2.1 What the pack already does well
- Clear brand rules, a five-gate approval process, deliverable list and QA checklist.
- Ten format guides with sensible guardrails (no invented data, no fake UI, label illustrative content).
- Honest wording: it already says custom formats are not installed skills.

### 2.2 Gaps found

| # | Gap | Impact | Addressed in this pass? |
|---|---|---|---|
| 1 | Upstream skills not installed on any machine in this setup | CLAUDE.md's "Suggested animation mapping" points at skills that don't exist here | Inspected; not installed (by design) |
| 2 | Upstream "quick" skills render **fixed 4–6 second clips**, not 20–45 s reels | `/graph`, `/map-route`, `/breakdown` etc. can only be inserts, which needs a stitching step that doesn't exist | Documented; stitching proposed (Phase 2) |
| 3 | `/graph`, `/minimalistic-graphics`, `/dan-koe` are **hardcoded black/white** | They can't use the Alfastrix palette without a customised template copy | Documented in registry |
| 4 | `/map-route` always draws a **fictional city** with a fixed route | CLAUDE.md says "accurate locations only", which this skill can never meet. Illustrative use only | Documented; selector warns |
| 5 | `/breakdown` models **a phone only** | A website or SEO stack needs new geometry, which is close to a custom build | Documented |
| 6 | No renderer for the custom formats (8 of 10 formats are custom) | Formats existed only as prose | **Built**: `studio/render.mjs` |
| 7 | No machine-readable format routing or selection logic | Selection depended on memory and mood | **Built**: registry + `select_format.py` |
| 8 | Approval gates were instructions only, with no enforcement | Easy to render a "final" before approval | **Built**: `project.py` + render refusals |
| 9 | No logo asset in `brand/` | Every render uses a text placeholder; the logo-integrity QA check can't pass | **Open**: needs the official logo file |
| 10 | No voice-over, music or caption pipeline for custom formats | Proofs are silent | **Open**: Phase 2 |
| 11 | Manrope (brand headline font) isn't in the upstream kit | Fonts would silently fall back | **Fixed**: installed via Fontsource (OFL) |
| 12 | Planning `scene-spec.template.json` ≠ render spec | Confusion over which JSON drives the render | Documented mapping per template |
| 13 | Brand name and palette mismatch with the website repo | Site says **"Alphastrix"** with a dark/acid-green palette; the video pack says **"Alfastrix"** with navy/orange | **Open**: needs your decision |

---

## 3. The 10 formats: routing and upstream fit

| # | Format | Route | Existing skill fit | Template status |
|---|---|---|---|---|
| 01 | Kinetic Typography | Custom GSAP | None (`/minimalistic-graphics`, `/dan-koe` are monochrome line art, 4–6 s) | **Tested (proof)** |
| 02 | UI / SaaS Animation | Custom GSAP | None | Not built |
| 03 | Editorial Collage | Custom GSAP/SVG | None | Not built |
| 04 | Before vs After | Custom GSAP masks | None | Not built |
| 05 | Data Visualisation | Hybrid | `/graph`: single line + counter, 4 s, B/W. Partial fit for one verified metric | Not built; upstream untested |
| 06 | 3D Exploded View | Hybrid → mostly custom Three.js | `/breakdown`: phone-only geometry | Not built; upstream untested |
| 07 | 3D Map Animation | Hybrid | `/map-route`: fictional city, illustrative only | Not built; upstream untested |
| 08 | 3D Product Animation | Custom Three.js | None | Not built |
| 09 | Character Storytelling | Upstream engine, heavily customised | `/stick-figure`, `/zach-d-films`: full 30–45 s engines, need ~1 GB voice models; cartoon look, not brand palette | Not built; upstream untested |
| 10 | Motion Posters | Custom GSAP | None | Not built |

**Bottom line:** 6 formats have no upstream equivalent at all. 4 have a partial upstream fit, and in every case brand colours, geometry or factual accuracy need customisation.

---

## 4. What was built

### 4.1 Render kit: `studio/render.mjs`
- Loads a template, injects the spec and seeks one GSAP timeline frame by frame in headless Chromium. PNG frames pipe into ffmpeg (H.264, yuv420p, CRF 17).
- Deterministic: the same spec gives the same frames every time.
- After every render it runs ffprobe and checks resolution, fps, frame count, duration, codec and template errors. It writes a JSON report and an 8-frame contact sheet with the safe area outlined.
- Modes: `--stills`, `--proof` (stamped "Proof — not for publication" in the top UI band), `--final`.
- Refuses: unknown or unbuilt formats, specs with `REPLACE_ME` placeholders, and final renders without approvals or a passing proof.

### 4.2 Shared runtime: `studio/runtime/`
- `brand.css`: palette, Manrope/Inter/JetBrains Mono, safe-area variables.
- `stage.js`: font loading, text fitting, seeded randomness, timeline registration. This is the contract every future template follows.

### 4.3 Format selection system
- `format-library/formats.registry.json`: one record per format with route, upstream fit, objective weights (14 objectives), topic keywords, evidence requirements, pairings and build status.
- `studio/select_format.py`: ranks formats for a topic and objective and explains why. Missing verified data **blocks** data-vis. Missing location data, case evidence, UI references or licensed imagery produce **warnings** that force "illustrative" labelling. 3D formats are penalised unless the objective is spatial (CLAUDE.md principle 3).
- `format-library/SELECTION.md`: a human-readable decision table.

Sample results:

| Brief | Objective | Selector result |
|---|---|---|
| Website gets visitors but no enquiries | myth-busting | Kinetic Typography (33) |
| How customers "near me" find a clinic | local-discovery | 3D Map (39), with an illustrative-only warning |
| Client traffic growth over 6 months | report-data | Data-vis **blocked**: asks for a verified dataset |

### 4.4 Approval gates, preserved and enforced: `studio/project.py`
- `new` scaffolds `brief.md`, `concept.md`, `script.md`, `storyboard.md`, `claims-check.md`, `qa.md`, `assets/PROVENANCE.md`, `scene-spec.json` (from the format library), `render-spec.json` and `approvals.json`.
- `approve` records who approved what and when. It refuses out-of-order approvals, approvals with missing deliverables, Gate 4 without a proof, and Gate 5 without a final render.
- `reopen` resets a gate and every later one, so a script change after approval forces re-approval.
- Concept, script and storyboard stay human decisions. The tooling only makes skipping them impossible.

### 4.5 Kinetic Typography template: `templates/kinetic-typography/`
Masked line reveals, orange emphasis with a drawn underline, beat index and progress rule, automatic reading-time holds, auto-fitting type inside the safe area, and a brand lock-up. Specs are validated (max 4 lines per beat, beat must fit the safe area).

---

## 5. Test render results

Project: `projects/_test-kinetic-typography/` (sample copy based on `prompts/01-first-reel.md`).

| Item | Result |
|---|---|
| Output | `renders/website-visitors-no-enquiries.proof.mp4` (658 KB) |
| Resolution / fps / codec | 1080 × 1920 · 30 fps · H.264 yuv420p: **pass** |
| Duration / frames | 23.10 s · 693 frames (all decoded): **pass** |
| Template errors | None |
| Contact sheet | Inspected: all copy inside the safe area; hook lands by ~1.0 s |
| Empty-frame scan | Only frame 0 (intentional lead-in). An earlier version had blank gaps between beats; this was fixed and re-rendered |
| Render time | ~34 s on 4 CPU cores |
| Gate enforcement | `--final` refused (gates unapproved); out-of-order approval refused; unbuilt format refused; placeholder spec refused |

**Not tested / not passing:** logo integrity (no logo file), audio (silent), pacing on a real phone, and client approval. Design note: copy sits flush on the left safe-area edge, so a 24–40 px inset is worth considering.

---

## 6. Proposed file changes

### 6.1 Added in this pass (on the test branch)

```
.gitignore                                   + ignore render scratch (.work/, stills/)
video-studio/                                  uploaded pack, unchanged
  INTEGRATION_REPORT.md                        this report
  format-library/formats.registry.json         format registry (new)
  format-library/SELECTION.md                  selection guide (new)
  studio/package.json, package-lock.json       GSAP + fonts
  studio/render.mjs                            renderer with gate checks
  studio/select_format.py                      format selector
  studio/project.py                            project scaffolding + approvals
  studio/runtime/brand.css, stage.js           shared template runtime
  studio/README.md
  templates/kinetic-typography/                template.html, spec.example.json, README.md
  projects/_test-kinetic-typography/           test project, proof MP4, sheet, report, QA
```

The website (`app/`, `components/`, `lib/`) is untouched, and `tsc` was confirmed not to pick up any `video-studio` files.

### 6.2 Proposed, not applied: CLAUDE.md amendments
I've left your CLAUDE.md exactly as uploaded. Once you've reviewed it, I suggest replacing **"Suggested animation mapping"** and amending **Gate 4** with:

```markdown
## Production tooling (video-studio/studio)
- Before Gate 2, run `python3 studio/select_format.py --topic "..." --objective ...` and include its
  reasoning (and any BLOCKER or illustrative warning) in concept.md. It is a decision aid, not a decision.
- Create every project with `python3 studio/project.py new <slug> --format <id>`.
- Record a gate approval with `project.py approve` only after the approver has said yes in writing.
  Never approve on the client's behalf.
- Only offer formats whose status in format-library/formats.registry.json is `tested`. For any other
  format, say it needs a template build and proof first.

## Upstream skills (claude-animation-skills)
- Not installed by default. If installed, they render 4–6 s clips (except /stick-figure and /zach-d-films),
  so use them as inserts, not whole reels.
- /graph, /minimalistic-graphics, /dan-koe are black and white: copy the template to apply brand colours.
- /map-route draws a fictional city: always label it illustrative. Never present it as real geography.
- /breakdown models a phone: other objects need new geometry.
- Never modify the upstream clone. Customise copies next to the project spec ("template" field).

## Gate 4 (amended)
Select the format's tested template or an inspected upstream skill. Render `--stills`, then `--proof`,
inspect the contact sheet, and record findings in qa.md before any `--final`.
```

### 6.3 Proposed for upcoming phases

| Phase | Work | Files |
|---|---|---|
| 2 | Audio: voice-over muxing, music bed, loudness normalisation (−14 LUFS) and a caption track for custom formats | `studio/audio.py`, renderer `--audio` option |
| 2 | Logo: add the official logo (SVG) and switch the lock-up from placeholder text | `brand/logo/`, `brand-config.json` |
| 2 | Clip assembly: stitch format clips or upstream inserts into one reel | `studio/assemble.py` |
| 3 | 2D templates: Motion Posters, Before vs After, UI/SaaS, Data-vis (bar/line/funnel), Editorial Collage, built in that order (highest reuse first) | `templates/<id>/` |
| 4 | 3D templates: Exploded View, Product (Three.js), with a WebGL readiness check in the renderer | `templates/<id>/`, renderer update |
| 4 | Optional: install upstream skills on the render machine and test `/map-route` and `/stick-figure` as inserts | install-only, no edits upstream |

Every template follows the same rule: built → proof → contact-sheet inspection → status `tested` → operational only after a real project clears Gates 1–5.

---

## 7. Decisions needed from you

1. **Brand name:** "Alfastrix" (video pack) or "Alphastrix" (website)? I've changed neither.
2. **Logo file:** please share the official logo (SVG preferred) so logo integrity can be tested.
3. **Voice:** your own recordings, a synthetic voice, or text-only reels for now?
4. **Next template:** I'd suggest Motion Posters or Before vs After next. They reuse most of the Kinetic Typography system.
5. **CLAUDE.md:** should the amendments in 6.2 be applied?
