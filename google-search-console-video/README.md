# Google Search Console: 7 Powerful SEO Tricks

A 90 second vertical film in Hindi for Alphastrix Digital. 1080 x 1920, 60 fps, 5,400 frames, rendered with HyperFrames.

## Change something and render again

```bash
npm install
npm run build          # bundle src/ into dist/
npm run stills -- output/work/stills 5 20 40    # check single frames first
npm run render         # picture plus sound, into output/
```

A full render took about 13 minutes on a 4 core machine without a GPU. For a short test, run `node scripts/render.mjs 17 27` to render only those seconds.

| To change | Edit |
|---|---|
| Colours, type, scene times | `src/config/theme.js` |
| Script lines | `src/config/script.json`, then record or generate the voice again |
| One scene | `src/scenes/s1_hook.js` to `s9_cta.js` |
| Title treatments | `src/typography/titles.js` |
| Caption breaks and highlighted terms | `src/subtitles/captions.js` |
| Which sound plays, and when | the `snd(...)` lines beside each motion |
| Sound levels | `scripts/audio/mix.py` |

## How timing works

Scene cuts are fixed. Inside a scene, elements follow the voice: `cue("s2", "Best")` returns the moment that word is spoken, from `src/config/words.json`. Captions, motion, sound effects and the SRT file all read those same times, so they move together when the voice changes.

## Rebuild the sound

```bash
python scripts/voice/align.py <takes folder> s1=... s2=...    # joins the takes, writes word times
npm run build && node scripts/export_cues.mjs                 # effect times from the picture
python scripts/audio/music.py <hit> <logo>                    # score; the two times are printed by the cue export
python scripts/audio/mix.py                                   # mix and master
node scripts/export_text.mjs                                  # SRT and script file
node scripts/mux.mjs                                          # put new sound on the picture already rendered
```

To use a human voice artist, record one file per sentence, run the same steps and render again.

## Sources and licences

| Item | Source | Licence |
|---|---|---|
| Voice | AI-generated with VoxCPM2; a synthetic voice, not a copy of a person | Apache-2.0 model |
| Music | Original score, written in `scripts/audio/music.py`, with earshot drum samples | Made for this film |
| Sound effects | Generated with earshot 1.0.0; the list is in `scripts/sfx_kit.json` | Made for this film |
| Fonts | Manrope, Mukta, Noto Sans Devanagari, Roboto, Roboto Mono | SIL OFL 1.1 |
| Logo | Alphastrix Digital, the same vector paths the website uses | Client's own |
| Search Console screens | Rebuilt in HTML, with illustrative data | No Google assets used |

The film is not made or endorsed by Google.
