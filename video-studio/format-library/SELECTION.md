# Format selection (test phase)

Use `python3 studio/select_format.py` as a starting point, then apply judgement. Machine-readable source: `formats.registry.json`.

## Quick decision table

| If the objective is... | Start with | Watch out for |
|---|---|---|
| A sharp insight, myth or brand statement | Kinetic Typography | Too many words per beat |
| Showing how a website, booking flow or automation works | UI / SaaS Animation | Imitating real platform UI; label mock-ups |
| A trend or point of view (AI, marketing shifts) | Editorial Collage | Unlicensed imagery |
| Showing a change between two states | Before vs After | Presenting a mock-up as a client result |
| Presenting numbers | Data Visualisation | **Blocked without verified data** |
| Explaining a layered system | 3D Exploded View | Implying literal physical layers |
| Local search, service areas, journeys | 3D Map Animation | Invented streets, distances, rankings |
| Launching a service or package | 3D Product Animation / Motion Poster | 3D used as decoration |
| A relatable business scenario | Character Storytelling | Fictional story read as a testimonial |
| An announcement, event or offer | Motion Posters | Shrinking copy to fit |

## Build status
Only **Kinetic Typography** has a tested template. Every other format is `not-built`, and `render.mjs` refuses it. Upstream skills (`/graph`, `/map-route`, `/breakdown`, `/stick-figure`, `/zach-d-films`) are **not installed or tested** in this setup. Do not offer a format to a client as ready unless its registry status is `tested`.
