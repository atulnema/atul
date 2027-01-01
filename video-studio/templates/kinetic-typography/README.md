# Kinetic Typography template

Status: **tested (proof render passed)**, not production-approved. See `projects/_test-kinetic-typography/`.

Guide: `format-library/01-kinetic-typography/FORMAT.md`. Engine: GSAP + HTML/CSS via `studio/render.mjs`.

## Render spec (`render-spec.json`)

```json
{
  "format_id": "kinetic-typography",
  "name": "file-name-for-outputs",
  "canvas": { "width": 1080, "height": 1920, "fps": 30 },
  "illustrative_label": "Optional small mono label, e.g. 'Illustrative example'",
  "style": { "background": "navy", "align": "left", "max_size": 128 },
  "beats": [
    { "kicker": "Optional mono label", "lines": ["Headline line 1", "line 2"], "emphasis": ["word"], "sub": ["Optional lighter line"], "hold": 2.0 }
  ],
  "lockup": { "wordmark": "Alfastrix Digital", "tagline": "...", "logo": "assets/logo.svg", "hold": 2.4 }
}
```

| Field | Rules |
|---|---|
| `beats[].lines` | 1-4 lines. Every line in a beat shares one size: the largest at which all lines fit 880 px |
| `beats[].emphasis` | Words to turn orange and underline (matched ignoring case and punctuation). Use 1-2 per beat |
| `beats[].sub` | Optional Inter lines under the headline |
| `beats[].hold` | Seconds on screen after the lines land. Default: 0.7 s + 0.3 s per word, minimum 1.3 s |
| `style.background` | `navy` (default) or `white` |
| `lockup.logo` | Path to a real logo in the project's `assets/`. Without it, a **text wordmark placeholder** is used, which QA must flag |

The template refuses (and the renderer reports) a beat with more than 4 lines or taller than the safe area.

## Mapping from the planning scene-spec
`scene-spec.json` (Gate 3 planning) maps to the render spec as follows: each scene's `on_screen_text` becomes one beat's `lines`, `duration_seconds` informs `hold`, and `voiceover` has no slot yet (no audio pipeline, see INTEGRATION_REPORT.md).
