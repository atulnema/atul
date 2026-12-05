# UI / SaaS Animation

## When to use
Use to explain websites, dashboards, booking flows, search experiences, automation and digital services. Treat interface screens as product UI, not generic floating rectangles. Create a coherent grid, cursor logic, state changes and realistic interaction timing. Use fictional/sample data unless real supplied data is available.

## Recommended scene pattern
Browser/device frame establishes context; cursor performs one clear action; UI state changes; a callout explains the benefit; final screen resolves into the takeaway.

## Implementation
GSAP + HTML/CSS/SVG; Playwright capture where useful. Custom build.

## Quality guardrails
Do not imitate a real platform inaccurately, invent performance metrics, use unreadable tiny UI or animate multiple cursors. Clearly label conceptual mock-ups.

## Reusable Claude production prompt

Create a UI/SaaS animation explaining [WORKFLOW/SERVICE]. Build a coherent interface mock-up with realistic hierarchy, one primary user journey and visible state changes. Use clearly labelled illustrative data if actual data is not supplied. Follow Alfastrix colours as accents, not as a reason to recolour every interface. Deliver storyboard, UI states, animation timings, rendered MP4 and QA.

## Required inputs
- Topic and objective
- Target audience
- Approved message/script or permission to draft one
- Factual evidence/assets, where relevant
- Duration and platform
- Required CTA and logo asset, if applicable

## Required outputs
- Concept and rationale
- Script and scene-by-scene storyboard
- Asset list and provenance notes
- Animation implementation plan
- Editable source/project files
- Preview render and contact sheet
- Final MP4 and QA report
