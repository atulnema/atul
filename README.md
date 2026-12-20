# Alphastrix Digital

Six-page animated marketing website for Alphastrix Digital, built with **Next.js (App Router)**, **Tailwind CSS**, **Framer Motion** and **Lenis** smooth scrolling.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint     # type-check
```

## Pages

| Route | What's on it | Signature motion |
| --- | --- | --- |
| `/` Home | Hero, capabilities ticker, manifesto, services overview, stats, case studies, process, testimonials, latest articles | Rotating blurred keyword, word-by-word scroll highlight, pinned horizontal case-study scroll |
| `/about` | Story, values, stats, timeline, "not your typical agency" comparison | 3D tilt cards, scroll-drawn timeline, row-by-row comparison reveal |
| `/services` | Six services with deliverables, process, engagement models, FAQ | Sticky stacking service cards, accordion FAQ |
| `/work` | Filterable case-study grid | Layout-animated filters, card expands into a full case-study modal (shared element) |
| `/insights` | Article listing with topic filter, plus `/insights/[slug]` article pages | Word-by-word title reveal, reading progress rail |
| `/contact` | Enquiry form, contact details with live Jabalpur clock, next steps, FAQ | Chip selectors, staggered step cards |

## Site-wide motion

- **Preloader** on first visit only (0 to 100 counter, curved curtain exit)
- **Page transitions**: a curtain with the page name sweeps away on every navigation (`app/template.tsx`)
- **Smooth scrolling** with Lenis, paused during the intro and while modals or the mobile menu are open
- **Cursor follower** for mouse users; elements with `data-cursor="Label"` show a label in the ring
- **Scroll progress bar**, hide-on-scroll navbar with a sliding active-page pill
- **Closing CTA band** with counter-scrolling text and a spinning badge on every page except Contact

All animation respects the OS **reduce motion** setting: Framer Motion via `MotionConfig`, and Lenis and the cursor switch off entirely.

## Editing content

All copy lives in `lib/site.ts`: nav, services, process, stats, case studies, testimonials, values, timeline, FAQs, engagement models and blog posts.

> **Before launch:** the stats, case studies and testimonials are placeholders. Swap them for real client results.

The contact form has no backend. It opens the visitor's email client with the enquiry filled in. To collect submissions directly, point `onSubmit` in `components/Contact.tsx` at a form service or an API route.

## Structure

```
app/                 layout, template (page transitions), one folder per page
components/          shared sections and UI primitives (ui.tsx)
components/about     About-only sections
components/services  Services-only sections
components/work      Work grid and case-study modal
components/insights  Article cards, list and article layout
components/contact   Contact-only sections
lib/site.ts          site content
lib/intro.ts         intro and page-transition timing
```
