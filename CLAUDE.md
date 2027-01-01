# CLAUDE.md

Project memory for Claude Code sessions in this repo (Alphastrix Digital).

## Reel / video production preferences (from Captain)

These apply to every reel, short or motion-graphics video made for Alphastrix Digital.

### What Captain rejected
- One dark navy background with a grid, reused across every scene. It felt "boring, same same, repeat".
- The same glass card + centred icon layout repeated scene after scene.
- A safe, template look. The bar is "like a pro".

### What every reel must have
- **A distinct background world per chapter.** Change colour, texture and motion at each section (hook, reveal, each step, CTA). Mix dark and bright or light worlds so the frame visibly changes. Examples: ember/crimson for "money wasted", gold sunburst for "FREE", synthwave grid for "unlimited", spotlight vault for "secret", cream editorial for frameworks, solid bold colour for step title cards, aurora for the CTA.
- **Varied transitions.** Don't reuse one transition everywhere. Rotate whip-pan with motion blur, zoom-through, glitch/RGB split, iris wipe and vertical push.
- **Pro effects, used with intent.** 3D camera drift and parallax, particles (embers, dust, bokeh, confetti), light leaks, film grain, camera shake and chromatic aberration on impacts, kinetic typography (per-letter and per-word).
- **Captions.** Hinglish (Devanagari + English as in the script), word-by-word karaoke with the active word boxed. Keep key words in the accent colour, and match the caption colours to each world.
- **Sound.** Fresh SFX on every movement (whoosh, pop, click, riser, impact, glitch), an original music bed about 20 dB under the voice and ducked while the voice plays, loudness about -14 LUFS.
- No emojis and no other brands' logos. "Alphastrix Digital" lockup on the CTA.

### Pipeline that works in the cloud container
- Remotion project, 1080x1920, 30 fps. Render with the preinstalled headless shell:
  `--browser-executable=/opt/pw-browsers/chromium_headless_shell-1243/<dir>/chrome-headless-shell --gl=swangle`
- Google Fonts can't be fetched by the render browser (proxy CA). Download the woff2 files with curl into `public/fonts` and load them through `staticFile`.
- Word timestamps: faster-whisper with the Whisper "small" CTranslate2 model from npm packages `@skillninja/shortmovie-telop-model-p0..p3` (Hugging Face is blocked). Decode the audio to 16 kHz float with ffmpeg first.
- SFX and music are synthesised with numpy/scipy, then mixed and loudness-normalised with ffmpeg.
