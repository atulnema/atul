# QA — _test-kinetic-typography (proof render)

Inspected: `renders/website-visitors-no-enquiries.proof.sheet.jpg` (8 frames), preview stills, and a per-frame luminance scan of the content region for empty frames.

| Check | Result | Notes |
|---|---|---|
| One clear message | Pass | Problem, reframe, fix |
| Hook readable in first 2 s | Pass | Headline lands by about 1.0 s |
| Spelling / copy matches script | Pass | Checked against script.md |
| Claims match claims-check.md | Pass | Opinion only; see the softening note |
| Palette restraint, contrast | Pass | Orange on emphasis words, rules and kickers only; white on #003087 |
| Typography legible on a phone | Pass | Headlines 100-128 px Manrope 800; sub-copy 46 px |
| Logo correct and unaltered | **Not tested** | No logo asset supplied; a text wordmark is a placeholder |
| Key content inside safe area | Pass, with a note | All copy is inside the 100/220/420 px safe area, but flush against the left edge, with no breathing room. Designer call: consider a 24-40 px inset |
| Empty / dead frames | Pass | Only frame 0 (intentional 0.15 s lead-in) has no content |
| Timing / reading time | Pass, needs human review | Automatic reading-time rule; check pacing on a phone |
| Audio | **Not tested** | Silent proof: no voice-over or music pipeline exists yet for custom formats |
| 1080 x 1920, 30 fps, H.264 yuv420p | Pass | `renders/*.proof.report.json`: 693 frames, 23.10 s |
| Plays start to end | Pass | ffprobe decoded all 693 frames |

**Verdict:** the template and render pipeline work technically. This is not a publishable video: there is no logo, no audio, and no client approval at any gate.
