# Alfastrix Digital — Claude Code Video Studio

A starter production system for creating branded motion-graphics reels with Claude Code and the open-source `claude-animation-skills` project.

## What this pack does

- Defines Alfastrix brand rules and visual direction.
- Gives Claude a repeatable creative brief and production workflow.
- Provides ready-to-adapt prompts for SEO, Local SEO, AI and agency videos.
- Adds a quality-control checklist before publishing.

This is a configuration and prompt pack, not a preinstalled renderer. The animation engines and dependencies must be installed on the computer that will render the MP4.

## Recommended base engine

Repository: https://github.com/artemnovitckii/claude-animation-skills

The repository currently documents these skills: `/graph`, `/minimalistic-graphics`, `/map-route`, `/breakdown`, `/stick-figure`, `/zach-d-films`, `/low-poly`, `/minecraft`, `/kurzgesagt`, and `/dan-koe`.

For Alfastrix, start with:
- `/graph` for verified SEO or campaign data.
- `/breakdown` for website, SEO or GBP system explainers (adapt the subject; inspect the style before committing).
- `/map-route` for local discovery/customer-journey stories (do not invent routes or distances).
- `/minimalistic-graphics` and `/dan-koe` for premium brand statements.
- `/stick-figure` only when a lighter educational tone is suitable.

The upstream README specifies macOS or Linux, FFmpeg, Node.js 18+, and Python 3.9+. Follow its current install instructions. The two explainer engines `/stick-figure` and `/zach-d-films` have an additional optional voice setup (`./install.sh --voice`) and model download.

## Setup

1. Install Claude Code on the rendering computer.
2. Install the prerequisites listed in the upstream repository.
3. Clone and install the animation skills:

```bash
git clone https://github.com/artemnovitckii/claude-animation-skills.git ~/claude-animation-skills
cd ~/claude-animation-skills
./install.sh
```

4. Copy this pack's `CLAUDE.md` into your Alfastrix project folder (or merge its rules into the existing project instructions).
5. Open Claude Code in the project folder and use a prompt from `prompts/`.

## Production rule

Do not render a full video until the concept, script, storyboard and factual claims are approved. Render a short proof first, inspect the contact sheet and safe areas, correct issues, then render the final MP4.

## Output target

- Primary: vertical 9:16, 1080 × 1920, 30 fps MP4.
- Secondary: horizontal 16:9 for website and YouTube explainers when explicitly requested.
- Keep key text, logo and CTA inside platform-safe areas.
- Do not fabricate performance metrics, customer results, Google features or case studies.


## Multi-style animation library

Ten production format guides and reusable scene-spec templates are included in `format-library/`. Start with `format-library/README.md`, then read the relevant format guide. The scene JSON files are planning templates and must be adapted to the actual animation skill/build script.
