# Animated Data Visualisation

## When to use
Use for SEO reporting, search trends, funnels and educational statistics. Data must be supplied or independently verified and cited in the video notes. Choose chart type based on the data; preserve units, time periods, denominators and scale.

## Recommended scene pattern
Context/title; chart axes and labels establish meaning; data animates progressively; one insight is highlighted; source/method note appears where appropriate.

## Implementation
SVG/Canvas + GSAP; repository `/graph` for simple line-chart concepts where suitable.

## Quality guardrails
Never invent numbers, imply causation from correlation, truncate axes deceptively or omit time range/source. Avoid chart junk.

## Reusable Claude production prompt

Visualise this verified dataset: [DATA + SOURCE + DATE + DEFINITIONS]. Identify the correct chart type and scale. Preserve units and labels, animate data without distorting it, and include a readable source note. If no reliable data is supplied, ask for it or create a clearly labelled non-numeric conceptual diagram.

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
