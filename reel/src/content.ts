// Everything you see or read in the reel lives here.
// Change a line, re-render, done. Paths are relative to /public.
//
// NOTE: the client names, results and project count below come from
// lib/site.ts on the website, which marks them as placeholders.
// Swap them for real ones before posting.

export const person = {
  name: "Atul Nema",
  services: "Brand · Web · Performance marketing",
  handle: "@alphastrix_",
  studio: "Alphastrix Digital",
};

export const hook = {
  lines: ["Every project", "starts with", "a dot"],
};

export const closing = {
  count: "120+ projects.",
  line: "The next one is yours",
};

// Chapter 1: identities. `src` = an image in /public (PNG/SVG) to use a real logo file.
// Leave `src` out to use the built-in concept mark with the same `id`.
export const logos: { id: string; label: string; meta: string; src?: string }[] = [
  { id: "alphastrix", label: "Alphastrix Digital", meta: "Own studio" },
  { id: "nova", label: "Nova Skincare", meta: "E-commerce" },
  { id: "brightpath", label: "Brightpath Academy", meta: "Education" },
  { id: "urbannest", label: "Urban Nest Realty", meta: "Real estate" },
  { id: "fitcore", label: "Fitcore Studios", meta: "Fitness" },
];

// Chapter 2: websites. Screens captured from the live Alphastrix Digital site.
export const web = {
  phoneScreens: ["ui/mob-00.jpg", "ui/mob-02.jpg", "ui/mob-05.jpg", "ui/mob-08.jpg"],
  gridScreens: [
    "ui/desk-00.jpg",
    "ui/desk-02.jpg",
    "ui/desk-05.jpg",
    "ui/desk-04.jpg",
    "ui/desk-06.jpg",
    "ui/desk-01.jpg",
    "ui/desk-10.jpg",
  ],
  tags: ["UX/UI", "Next.js", "Landing pages"],
  caption: "Designed. Built. Shipped.",
};

// Chapter 3: campaigns (card colours match the website's work section).
export const campaigns = [
  { client: "Nova Skincare", category: "E-commerce · Performance", result: "+212% online revenue", from: "#7C5CFF", via: "#3B2A99" },
  { client: "Brightpath Academy", category: "Education · SEO", result: "4x organic leads", from: "#C8FF4D", via: "#5A7A1A" },
  { client: "Urban Nest Realty", category: "Real estate · Web + Ads", result: "-38% cost per lead", from: "#FF6B4A", via: "#7A2A1A" },
  { client: "Fitcore Studios", category: "Fitness · Social", result: "85k new followers", from: "#3DD6FF", via: "#1A5A7A" },
];
export const roas = "3.4x avg. ROAS";

// Chapter 4: wordplay. Each word has its own animation.
export const ideas = ["click", "rank", "grow", "viral"] as const;

// Counter: dot grid grows through these stages; last label is the headline number.
export const counter = {
  stages: [
    { cols: 2, rows: 2, label: "4" },
    { cols: 4, rows: 4, label: "16" },
    { cols: 8, rows: 8, label: "64" },
    { cols: 8, rows: 15, label: "120+" },
  ],
  caption: "projects",
};

// Outro halftone. Drop a front-facing photo in /public and point this at it.
export const portrait = "portrait-placeholder.svg";
