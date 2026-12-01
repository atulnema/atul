# Portfolio reel

A 39.5-second vertical reel (1080×1920, 30 fps, with an original score) about Atul Nema / Alphastrix Digital, built with [Remotion](https://www.remotion.dev). It's in code, so every word, colour and timing can be changed and re-rendered.

```bash
npm install
npm run dev      # Remotion Studio preview at http://localhost:3000
npm run render   # writes out/atul-nema-reel.mp4
```

## Story

| # | Scene | What happens |
| --- | --- | --- |
| 1 | Hook | "Every project starts with a dot." The dot drops in as the full stop, then floods the screen |
| 2 | Intro | The flood shrinks into the dot of "Hi, I'm Atul Nema." |
| 3 | Identities | Logos pop in one by one over construction guides, then an ink dot takes us dark |
| 4 | Websites | Phone running the real mobile site, then a tilted wall of the desktop pages |
| 5 | Campaigns | Result cards get dealt onto a stack, and a growth line draws in |
| 6 | Ideas | Wordplay: click, rank, grow, viral |
| 7 | Counter | Dot grid grows 4 → 16 → 64 → 120+ projects |
| 8 | Outro | Halftone portrait, "The next one is yours.", name and handle, then a single dot |

## Music

`public/audio/score.mp3` is an original track synthesised from scratch by `scripts/score.py` (numpy only): 120 BPM, A minor, marimba plucks, sub-bass drops, clicks, pops and risers. Every hit is placed on the frame of the animation it belongs to, and every scene length is a whole number of beats (15 frames = 1 beat), so the cuts land on the beat.

```bash
python3 scripts/score.py   # writes public/audio/score-raw.wav
ffmpeg -i public/audio/score-raw.wav -af loudnorm=I=-14:TP=-1.2 -c:a libmp3lame -b:a 224k public/audio/score.mp3
```

If you change a scene's length in `src/`, update `SECTIONS` at the top of the script to match.

## Changing things

- **All text, names and numbers:** `src/content.ts`
- **Real logo files:** drop PNG/SVG files in `public/` and set `src` on each entry in `logos`
- **Your photo for the halftone:** put it in `public/` and set `portrait` to its filename
- **Colours and fonts:** `src/lib.tsx` (taken from the website's Tailwind config)
- **Screens:** `public/ui/` holds screenshots of the live site

The client names, results and the 120+ count come from `lib/site.ts`, which the website itself marks as placeholders. Replace them with real ones before posting.
