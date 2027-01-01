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
| `/` Home | Hero, capabilities ticker, brand film, manifesto, services overview, stats, case studies, process, testimonials, latest articles | Rotating blurred keyword, word-by-word scroll highlight, pinned horizontal case-study scroll |
| `/about` | Story, values, stats, timeline, "not your typical agency" comparison | 3D tilt cards, scroll-drawn timeline, row-by-row comparison reveal |
| `/services` | Six services with deliverables, process, engagement models, FAQ | Sticky stacking service cards, accordion FAQ |
| `/work` | Filterable case-study grid | Layout-animated filters, card expands into a full case-study modal (shared element) |
| `/insights` | Article listing with topic filter, plus `/insights/[slug]` article pages | Word-by-word title reveal, reading progress rail |
| `/contact` | Enquiry form, contact details with live Jabalpur clock, next steps, FAQ | Chip selectors, staggered step cards |

## Site-wide motion

- **Preloader** on first visit only: the owl outline draws itself, the eyes ignite, then a curved curtain exit
- **Page transitions**: a curtain with the page name sweeps away on every navigation (`app/template.tsx`)
- **Smooth scrolling** with Lenis, paused during the intro and while modals or the mobile menu are open
- **Cursor follower** for mouse users; elements with `data-cursor="Label"` show a label in the ring
- **Scroll progress bar**, hide-on-scroll navbar with a sliding active-page pill
- **Closing CTA band** with counter-scrolling text and a spinning badge on every page except Contact

All animation respects the OS **reduce motion** setting: Framer Motion via `MotionConfig`, and Lenis and the cursor switch off entirely.

## Brand

- **Logo:** the owl mark and wordmark are vector paths traced from the official logo (`lib/brand.ts`), rendered by `components/Brand.tsx`. They stay sharp at any size and power the navbar, footer, preloader and favicon (`app/icon.svg`).
- **Palette:** navy `#061723` (ink), steel grey `#8A969A` (mist), light grey `#E4E8E6` (bone), ember orange `#F47615` (ember) and a steel blue `#4F86B0` (steel) taken from the reveal film's light rays. Tokens live in `tailwind.config.ts`.
- **Brand film:** `public/brand/alphastrix-reveal.mp4` (web-optimised, 1.7 MB) plays muted on the home page as the frame grows to full screen; "Play with sound" restarts it with audio. Poster frame: `public/brand/alphastrix-reveal-poster.jpg`.
- **Social share image:** `app/opengraph-image.jpg` and `app/twitter-image.jpg`.

## Editing content

All copy lives in `lib/site.ts`: nav, services, process, stats, case studies, testimonials, values, timeline, FAQs, engagement models and blog posts.

> **Placeholders:** the case studies and testimonials in `lib/site.ts` are samples and are **hidden** on the live site via the `show` switches at the top of that file. Replace them with real client results, then set `show.caseStudies` and `show.testimonials` to `true`. While case studies are hidden, `/work` shows the industries we serve and a "case studies coming soon" panel. The stats are also samples and should be checked before promoting the site.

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

## Video studio

`video-studio/` is a separate project for making short-form video: it measures the editing style of a reference reel, rebuilds it in Remotion, and edits your own clip in that style. It has its own `package.json` and is excluded from the website's type-check and build. See [video-studio/README.md](video-studio/README.md).
