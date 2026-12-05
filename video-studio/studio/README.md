# Alfastrix studio kit (test phase)

Shared tooling for the custom animation formats. It does not modify or depend on the upstream `claude-animation-skills` repository.

## Setup (once per machine)
```bash
cd video-studio/studio && npm install      # GSAP + Manrope/Inter/JetBrains Mono (OFL)
```
It also needs ffmpeg/ffprobe, Node 18+, Python 3.9+ and Playwright with Chromium (`npm i -g playwright && npx playwright install chromium` if it is not already present).

## Workflow
```bash
# Gate 1-2: pick a format for the brief (decision aid, not a decision)
python3 studio/select_format.py --topic "..." --objective myth-busting [--has-verified-data ...]
python3 studio/select_format.py --list-objectives

# Create the project folder: brief, concept, script, storyboard, claims-check, qa, approvals.json
python3 studio/project.py new <slug> --format kinetic-typography --topic "..."

# Record an approval ONLY after the approver has said yes in writing
python3 studio/project.py approve <slug> gate1_brief --by "Name"
python3 studio/project.py status <slug>

# Gate 4: stills, then proof (allowed at any time, stamped PROOF)
node studio/render.mjs projects/<slug>/render-spec.json --stills 1,4.5,9
node studio/render.mjs projects/<slug>/render-spec.json --proof

# Final: refused unless gates 1-3 are approved and the latest proof passed
node studio/render.mjs projects/<slug>/render-spec.json --final
```

## What the renderer checks automatically
Resolution 1080 x 1920, 30 fps, frame count, duration, H.264/yuv420p, and template console errors. It writes `renders/<name>.<mode>.report.json` and a contact sheet with the safe area outlined in red (top 220 px, bottom 420 px, sides 100 px). Visual, copy, claims and audio QA stay human and go in `qa.md`.

## Template contract (for new formats)
1. `templates/<format-id>/template.html` contains `const SPEC = __SPEC__;`, links `../runtime/brand.css`, `../vendor/gsap.min.js` and `../runtime/stage.js`.
2. All motion lives on **one paused GSAP timeline**: no CSS transitions, timers or unseeded randomness (`Stage.rng(seed)` exists).
3. Call `Stage.register(timeline)` when built; call `Stage.fail(msg)` on invalid specs.
4. Add `spec.example.json` (with `REPLACE_ME` placeholders) and a README, then flip the registry status to `tested` only after a proof passes and the contact sheet has been inspected.
