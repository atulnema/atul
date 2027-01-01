# Alfastrix Multi-Style Animation Library

Claude must choose the format based on the communication objective, not personal preference. One primary format per video is the default; combine formats only when the storyboard justifies the combination.

| Format | Best use | Implementation route |
|---|---|---|
| [Kinetic Typography](01-kinetic-typography/FORMAT.md) | Use when the message itself is the visual: positioning statements, sharp insights, hooks, myths and short brand films | GSAP + HTML/CSS/SVG |
| [UI / SaaS Animation](02-ui-saas-animation/FORMAT.md) | Use to explain websites, dashboards, booking flows, search experiences, automation and digital services | GSAP + HTML/CSS/SVG |
| [Editorial Collage](03-editorial-collage/FORMAT.md) | Use for conceptual storytelling, AI and marketing trends, campaign narratives and culture-led explainers | HTML/CSS/SVG/GSAP |
| [Before vs After Transformation](04-before-after/FORMAT.md) | Use for process education and genuine case-study storytelling | GSAP masks/wipes, HTML/CSS/SVG |
| [Animated Data Visualisation](05-data-visualisation/FORMAT.md) | Use for SEO reporting, search trends, funnels and educational statistics | SVG/Canvas + GSAP |
| [3D Exploded View](06-3d-exploded-view/FORMAT.md) | Use to explain layered systems: website architecture, SEO components, campaign stacks or a digital customer journey | Three.js |
| [3D Map Animation](07-3d-map-animation/FORMAT.md) | Use for Local SEO, service-area explanation and customer discovery journeys | Three.js or repository `/map-route` for route-led scenes. Inspect skill and inputs first. |
| [3D Product Animation](08-3d-product-animation/FORMAT.md) | Use for premium service launches, brand films and metaphorical product-style presentations | Three.js |
| [Character Storytelling](09-character-storytelling/FORMAT.md) | Use for relatable educational explainers and business scenarios | Repository `/stick-figure` or `/zach-d-films` when suitable |
| [Motion Posters](10-motion-posters/FORMAT.md) | Use for service announcements, brand statements, event/promotional creatives and campaign adaptations | HTML/CSS/SVG + GSAP |

## Selection rules
1. Start with the audience, message and objective.
2. Select one primary format and optionally one supporting format.
3. Explain why the selected format serves the message.
4. Inspect the relevant repository skill before invoking it. Never assume a custom format is an installed skill.
5. If a required asset, dataset, location or evidence is missing, ask for it or label the output as illustrative.
6. Present concept, script and storyboard for approval before final rendering.
7. Keep source files, previews, final exports and evidence notes organised per project.

## Shared production defaults
- Vertical master: 1080 × 1920, 30 FPS, MP4/H.264.
- Brand palette: navy #003087, orange #F28C38, white #FFFFFF.
- Typography: Manrope/Inter Tight headlines, Inter body, JetBrains Mono technical labels.
- Use actual logo assets; never redraw or distort supplied logos.
- Respect platform-safe areas and maintain readable text.
- Verify render existence, duration, dimensions, frame rate, audio and visual quality before claiming completion.
