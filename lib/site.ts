// Single source of truth for copy and contact details.
// PLACEHOLDERS: stats, case studies and testimonials are samples. Replace them with real client
// results before launch.

// Visibility switches. The sample case studies and testimonials below are hidden until real
// client results replace them: swap in the real content, then set these to true.
export const show = {
  caseStudies: false,
  testimonials: false,
};

export const site = {
  name: "Alphastrix Digital",
  email: "atulnema10389@gmail.com",
  city: "Jabalpur, Madhya Pradesh",
  location: "Jabalpur, India · Working worldwide",
  hours: "Mon to Sat, 10am to 7pm IST",
  socials: [{ label: "Instagram", href: "https://www.instagram.com/alphastrix_/" }],
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export const capabilities = [
  "Search Engine Optimisation",
  "Local SEO",
  "Google Business Profile",
  "Performance Marketing",
  "Web Design & Development",
  "Content That Ranks",
  "Social Media",
  "AI & Prompt Engineering",
];

export type Service = {
  no: string;
  slug: string;
  title: string;
  short: string;
  body: string;
  tags: string[];
  deliverables: string[];
  outcome: string;
  accent: string;
};

export const services: Service[] = [
  {
    no: "01",
    slug: "seo",
    title: "SEO & Content",
    short: "Organic traffic that keeps compounding.",
    body: "Technical audits, keyword strategy and articles written to rank and to convert. We build organic traffic that keeps growing instead of disappearing the day the budget stops.",
    tags: ["Technical SEO", "Content", "Link Building"],
    deliverables: [
      "Full technical audit and fix list",
      "Keyword and competitor map",
      "Monthly articles written to rank",
      "On-page optimisation",
      "Rank and traffic reporting",
    ],
    outcome: "More qualified visitors every month, without paying per click.",
    accent: "#F47615",
  },
  {
    no: "02",
    slug: "local-seo",
    title: "Local SEO & GBP",
    short: "Own the map pack in your city.",
    body: "When someone nearby searches for what you do, you should be the first name they see. We set up and manage your Google Business Profile, citations and reviews so local customers find you first.",
    tags: ["Google Business Profile", "Maps", "Reviews"],
    deliverables: [
      "Google Business Profile setup and weekly posts",
      "Citation building and cleanup",
      "Review generation system",
      "Location pages for your website",
      "Call and direction tracking",
    ],
    outcome: "More calls, more walk-ins and more direction requests from people nearby.",
    accent: "#4F86B0",
  },
  {
    no: "03",
    slug: "ads",
    title: "Performance Ads",
    short: "Every rupee tracked to a result.",
    body: "Google, Meta and LinkedIn campaigns run on real numbers. Tight targeting, constant creative testing and reporting you can actually read.",
    tags: ["Google Ads", "Meta Ads", "LinkedIn"],
    deliverables: [
      "Campaign strategy and account structure",
      "Ad creative and copy testing",
      "Landing page recommendations",
      "Conversion tracking setup",
      "Weekly optimisation and monthly reviews",
    ],
    outcome: "Lower cost per lead and a clear view of what every campaign returns.",
    accent: "#C9653A",
  },
  {
    no: "04",
    slug: "web",
    title: "Web Design & Build",
    short: "Websites built to turn visitors into leads.",
    body: "Fast, good-looking websites designed around one job: turning visitors into enquiries. Built on modern stacks and easy for your team to update.",
    tags: ["UX/UI", "Next.js", "Landing Pages"],
    deliverables: [
      "Sitemap, wireframes and visual design",
      "Responsive development",
      "Speed and Core Web Vitals tuning",
      "SEO-ready structure from day one",
      "Training so your team can edit content",
    ],
    outcome: "A site that loads fast, ranks well and actually brings in business.",
    accent: "#3FA7A0",
  },
  {
    no: "05",
    slug: "social",
    title: "Brand & Social",
    short: "A presence that sounds like you.",
    body: "Positioning, visual identity and a social presence people want to follow. Consistent, on-brand content that gives your audience a reason to stick around.",
    tags: ["Identity", "Instagram", "Creative"],
    deliverables: [
      "Brand positioning and tone of voice",
      "Logo and visual identity system",
      "Monthly content calendar",
      "Reels, carousels and post design",
      "Community management",
    ],
    outcome: "A recognisable brand and an audience that turns into customers.",
    accent: "#E8A33D",
  },
  {
    no: "06",
    slug: "ai",
    title: "AI & Automation",
    short: "Work smarter with the right prompts.",
    body: "Practical AI for marketing teams. We build prompt systems, content workflows and simple automations that save hours every week without making your brand sound robotic.",
    tags: ["Prompt Engineering", "Workflows", "Chatbots"],
    deliverables: [
      "Audit of where AI can save time",
      "Custom prompt libraries for your brand",
      "Content and reporting workflows",
      "Lead-capture chat assistants",
      "Team training sessions",
    ],
    outcome: "Hours saved every week and faster output with your voice intact.",
    accent: "#9DB4C0",
  },
];

export const process = [
  {
    title: "Discover",
    body: "We dig into your business, your customers and your competitors. No templates and no guesswork, just a clear picture of where the growth is.",
  },
  {
    title: "Strategise",
    body: "A focused plan with channels, priorities and targets. You know exactly what we are doing, why, and what success looks like.",
  },
  {
    title: "Execute",
    body: "Design, content, campaigns and code shipped in tight sprints. Fast feedback loops so nothing sits waiting for weeks.",
  },
  {
    title: "Scale",
    body: "We double down on what works and cut what does not. Monthly reviews keep every rupee pointed at results.",
  },
];

export const stats = [
  { value: 120, suffix: "+", label: "Projects delivered" },
  { value: 3.4, suffix: "x", label: "Average ROAS", decimals: 1 },
  { value: 250, suffix: "%", label: "Avg. organic growth" },
  { value: 98, suffix: "%", label: "Client retention" },
];

export type CaseStudy = {
  slug: string;
  client: string;
  industry: string;
  services: string[];
  result: string;
  summary: string;
  challenge: string;
  approach: string[];
  metrics: { value: string; label: string }[];
  gradient: string;
  year: string;
};

export const work: CaseStudy[] = [
  {
    slug: "nova-skincare",
    client: "Nova Skincare",
    industry: "E-commerce",
    services: ["Performance Ads", "Web"],
    result: "+212% online revenue",
    summary: "Turning a beautiful product into a profitable online store.",
    challenge:
      "Strong product, weak numbers. Ads were spending freely, the store was slow on mobile and most visitors left before seeing a price.",
    approach: [
      "Rebuilt the product pages around reviews and clear pricing",
      "Restructured Meta and Google campaigns by buyer intent",
      "Launched weekly creative tests with UGC-style video",
    ],
    metrics: [
      { value: "+212%", label: "Online revenue" },
      { value: "3.8x", label: "Blended ROAS" },
      { value: "1.4s", label: "Mobile load time" },
    ],
    gradient: "from-[#4F86B0] via-[#2A4D6B] to-[#0A1F2E]",
    year: "2026",
  },
  {
    slug: "brightpath-academy",
    client: "Brightpath Academy",
    industry: "Education",
    services: ["SEO", "Content"],
    result: "4x organic leads",
    summary: "Reaching parents months before admission season starts.",
    challenge:
      "Admissions depended entirely on word of mouth and banners. The website ranked for nothing beyond the school's own name.",
    approach: [
      "Built pages for every class, board and nearby locality",
      "Published a monthly guide series written for parents",
      "Fixed technical issues that were blocking indexing",
    ],
    metrics: [
      { value: "4x", label: "Organic enquiries" },
      { value: "38", label: "Page-one keywords" },
      { value: "+180%", label: "Site traffic" },
    ],
    gradient: "from-[#F47615] via-[#7A3A0B] to-[#0A1F2E]",
    year: "2026",
  },
  {
    slug: "urban-nest-realty",
    client: "Urban Nest Realty",
    industry: "Real Estate",
    services: ["Web", "Performance Ads"],
    result: "-38% cost per lead",
    summary: "Fewer junk leads, more serious buyers.",
    challenge:
      "Plenty of leads on paper, but the sales team spent most of the day calling people who were never going to buy.",
    approach: [
      "Created project-specific landing pages with qualifying forms",
      "Moved budget toward high-intent search terms",
      "Connected lead quality data back into ad optimisation",
    ],
    metrics: [
      { value: "-38%", label: "Cost per lead" },
      { value: "2.1x", label: "Site visits booked" },
      { value: "61%", label: "Qualified lead rate" },
    ],
    gradient: "from-[#C9653A] via-[#6B2F17] to-[#0A1F2E]",
    year: "2025",
  },
  {
    slug: "clearview-eye-care",
    client: "ClearView Eye Care",
    industry: "Healthcare",
    services: ["Local SEO", "GBP"],
    result: "#1 in the local map pack",
    summary: "Making a trusted clinic easy to find for patients nearby.",
    challenge:
      "Patients loved the clinic, but newer competitors outranked it on Google Maps for every important search in the city.",
    approach: [
      "Rebuilt the Google Business Profile with services and weekly posts",
      "Set up a simple, compliant review request flow",
      "Added treatment pages written in plain language for patients",
    ],
    metrics: [
      { value: "#1", label: "Map pack position" },
      { value: "+146%", label: "Calls from Google" },
      { value: "4.9★", label: "Average rating" },
    ],
    gradient: "from-[#3FA7A0] via-[#1C524E] to-[#0A1F2E]",
    year: "2026",
  },
  {
    slug: "fitcore-studios",
    client: "Fitcore Studios",
    industry: "Fitness",
    services: ["Social", "Brand"],
    result: "85k new followers",
    summary: "A gym brand people actually want to follow.",
    challenge:
      "Generic stock posts, no clear identity and an Instagram account that was not bringing in a single member.",
    approach: [
      "New identity and tone of voice built around real members",
      "Weekly reels shot on location with coaches",
      "A trial-class offer promoted through stories and DMs",
    ],
    metrics: [
      { value: "85k", label: "New followers" },
      { value: "320", label: "Trial sign-ups" },
      { value: "9.2%", label: "Engagement rate" },
    ],
    gradient: "from-[#E8A33D] via-[#6E4C17] to-[#0A1F2E]",
    year: "2025",
  },
  {
    slug: "the-riverside-retreat",
    client: "The Riverside Retreat",
    industry: "Hospitality",
    services: ["SEO", "Web"],
    result: "+64% direct bookings",
    summary: "Fewer commissions, more guests booking direct.",
    challenge:
      "Almost every booking came through travel portals that took a large commission on each stay.",
    approach: [
      "A new website with a fast, simple booking flow",
      "Content targeting weekend getaway searches in the region",
      "Retargeting for visitors who checked dates but did not book",
    ],
    metrics: [
      { value: "+64%", label: "Direct bookings" },
      { value: "-22%", label: "Portal commission spend" },
      { value: "2.6x", label: "Organic traffic" },
    ],
    gradient: "from-[#9DB4C0] via-[#41596A] to-[#0A1F2E]",
    year: "2026",
  },
];

export const testimonials = [
  {
    quote:
      "Alphastrix rebuilt our site and SEO from the ground up. Within six months, organic search became our biggest source of admission enquiries.",
    name: "Priya Sharma",
    role: "Founder, Brightpath Academy",
  },
  {
    quote:
      "They treat our ad budget like it is their own money. Clear reports, fast changes and results that keep improving.",
    name: "Rahul Mehta",
    role: "Marketing Head, Nova Skincare",
  },
  {
    quote:
      "The rare agency that is both creative and obsessed with numbers. Working with them feels like having an in-house team.",
    name: "Ananya Iyer",
    role: "Director, Urban Nest Realty",
  },
];

export const values = [
  {
    title: "Outcomes over activity",
    body: "We do not count posts or hours. We count enquiries, sales and growth, and we report on them honestly.",
    icon: "target",
  },
  {
    title: "Plain talk",
    body: "No jargon and no smoke. You will always know what we are doing, why we are doing it and what it costs.",
    icon: "chat",
  },
  {
    title: "Small team, senior hands",
    body: "The people you meet on the first call are the people doing the work. Nothing gets passed down to a junior.",
    icon: "hands",
  },
  {
    title: "Local roots, global standards",
    body: "Built in Jabalpur, working with brands across India and beyond. Big-agency quality without big-agency overheads.",
    icon: "globe",
  },
];

export const comparison = [
  { topic: "Reporting", them: "Vanity metrics in a 40-page PDF", us: "One page: leads, sales, cost, next steps" },
  { topic: "Who does the work", them: "Juniors after the pitch", us: "Senior specialists from day one" },
  { topic: "Contracts", them: "Locked in for 12 months", us: "Month to month once we prove results" },
  { topic: "Strategy", them: "Same playbook for everyone", us: "Built around your market and margins" },
  { topic: "Communication", them: "Ticket queues and slow replies", us: "Direct WhatsApp and email access" },
];

export const milestones = [
  { year: "2021", title: "Started in Jabalpur", body: "A one-person SEO practice working with local clinics and schools." },
  { year: "2022", title: "First 25 clients", body: "Added social media and Google Business Profile management." },
  { year: "2024", title: "Full-service studio", body: "Web design, performance ads and a growing specialist team." },
  { year: "2026", title: "AI-assisted marketing", body: "Prompt systems and automation built into every client workflow." },
];

export const engagements = [
  {
    name: "Project",
    tagline: "One clear deliverable",
    body: "A website, a brand identity or a technical SEO overhaul. Fixed scope, fixed timeline, fixed price.",
    points: ["Defined scope and timeline", "Milestone-based payments", "30 days of post-launch support"],
  },
  {
    name: "Growth Retainer",
    tagline: "Most popular",
    body: "Ongoing SEO, ads, social or a mix. A monthly plan with targets we report against every month.",
    points: ["Dedicated specialist team", "Monthly strategy review", "Month-to-month after 3 months"],
    featured: true,
  },
  {
    name: "Partner",
    tagline: "Your outsourced marketing team",
    body: "Every channel under one roof for brands that want a senior team without hiring one in-house.",
    points: ["All services included", "Weekly calls and live dashboard", "Quarterly growth planning"],
  },
];

export const serviceFaqs = [
  {
    q: "How long does SEO take to show results?",
    a: "Most clients see early movement in six to eight weeks and meaningful traffic gains in three to six months. Local SEO and Google Business Profile work is usually faster.",
  },
  {
    q: "Do you work with businesses outside Jabalpur?",
    a: "Yes. We are based in Jabalpur but work with clients across India and abroad. Everything runs smoothly over video calls, email and WhatsApp.",
  },
  {
    q: "Is there a minimum contract?",
    a: "Retainers start with a three-month period so we have enough time to show real results. After that it is month to month.",
  },
  {
    q: "Do I need to have a big budget for ads?",
    a: "No. We have run profitable campaigns on modest budgets. We will tell you honestly what budget your goals need before you spend anything.",
  },
  {
    q: "Will I own my website and ad accounts?",
    a: "Always. Your domain, website, ad accounts and data belong to you. We work inside your accounts, never ours.",
  },
];

export const contactFaqs = [
  {
    q: "What happens after I send an enquiry?",
    a: "We reply within one business day to set up a short call. If we are a good fit, you get a written plan and quote within the week.",
  },
  {
    q: "Is the first call free?",
    a: "Yes. The strategy call is free and comes with no obligation. You will leave with at least a few ideas you can use either way.",
  },
  {
    q: "What should I prepare for the call?",
    a: "Just your goals and a rough idea of budget. If you have access to Google Analytics or ad accounts, that helps us give sharper advice.",
  },
];

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  gradient: string;
  sections: { heading: string; paragraphs: string[] }[];
};

export const posts: Post[] = [
  {
    slug: "local-seo-jabalpur",
    title: "Local SEO in Jabalpur: what actually moves the needle",
    excerpt:
      "Most local businesses chase the wrong signals. Here is what puts you in front of nearby customers and what is a waste of time.",
    category: "Local SEO",
    date: "Dec 12, 2026",
    readTime: "5 min read",
    gradient: "from-[#4F86B0] to-[#1A3549]",
    sections: [
      {
        heading: "Proximity is fixed, everything else is not",
        paragraphs: [
          "Google ranks local results on three things: how relevant you are, how close you are and how prominent you are. You cannot move your shop closer to every customer in Jabalpur. You can control the other two.",
          "Relevance comes from a well-built Google Business Profile, accurate categories and pages on your website that clearly describe each service. Prominence comes from reviews, mentions on other local websites and genuine activity on your profile.",
        ],
      },
      {
        heading: "Reviews matter more than most owners think",
        paragraphs: [
          "A steady flow of fresh reviews tells Google your business is active and trusted. Ten reviews spread across three months do more than ten reviews in a single week.",
          "Build the request into your routine. A short WhatsApp message with a direct review link, sent the same day as the visit, works far better than a sign at the counter.",
        ],
      },
      {
        heading: "What to skip",
        paragraphs: [
          "Buying citations in bulk, stuffing keywords into your business name and creating fake locations all carry real risk of suspension. They also stop working the moment Google catches up.",
          "Focus on the basics done well and done consistently. That is what keeps you in the map pack for years rather than weeks.",
        ],
      },
    ],
  },
  {
    slug: "google-business-profile-homepage",
    title: "Your Google Business Profile is your new homepage",
    excerpt:
      "For many customers, your profile on Google is the first and only thing they see before calling. Treat it that way.",
    category: "GBP",
    date: "Nov 28, 2026",
    readTime: "4 min read",
    gradient: "from-[#F47615] to-[#1A3549]",
    sections: [
      {
        heading: "People decide before they reach your website",
        paragraphs: [
          "Search for a dentist, a school or a restaurant nearby and look at what happens. Most people call, ask for directions or read reviews straight from the search results. Your website might never get the visit.",
          "That makes your Google Business Profile the most important page you own. It deserves the same care as your homepage.",
        ],
      },
      {
        heading: "The five fields that do the heavy lifting",
        paragraphs: [
          "Your primary category, your services list, your business description, your photos and your opening hours. Get these right before anything else.",
          "Upload real photos of your team and space every month. Profiles with recent, genuine photos consistently get more calls and direction requests than those with a single logo.",
        ],
      },
      {
        heading: "Post weekly, reply always",
        paragraphs: [
          "Weekly posts about offers, events or helpful tips keep your profile active. Replying to every review, good or bad, shows future customers that someone is listening.",
          "It takes about thirty minutes a week. Few local businesses do it, which is exactly why it works.",
        ],
      },
    ],
  },
  {
    slug: "traffic-but-no-enquiries",
    title: "Why your website gets traffic but no enquiries",
    excerpt:
      "Visitors are arriving and leaving without a word. The fix is usually simpler than a full redesign.",
    category: "Web",
    date: "Nov 10, 2026",
    readTime: "6 min read",
    gradient: "from-[#3FA7A0] to-[#1A3549]",
    sections: [
      {
        heading: "Speed is the first filter",
        paragraphs: [
          "If your site takes more than three seconds to load on a phone, a large share of visitors leave before seeing anything. Most of your traffic is mobile, so test it on a mid-range phone and a normal network.",
          "Compressing images, removing unused plugins and using modern hosting often cuts load time in half without touching the design.",
        ],
      },
      {
        heading: "Visitors cannot find the next step",
        paragraphs: [
          "Every page should answer one question: what do you want this visitor to do? Call, book, fill a form or send a WhatsApp message. Make that action obvious and repeat it.",
          "A single clear button beats five competing links. Put it above the fold and again after every major section.",
        ],
      },
      {
        heading: "Your copy talks about you, not them",
        paragraphs: [
          "Visitors care about their problem, not your history. Lead with the result you deliver, show proof such as reviews or numbers, and keep the company story for the about page.",
          "Small changes to headlines and calls to action regularly lift enquiries by twenty to forty percent. Test one change at a time and measure it.",
        ],
      },
    ],
  },
  {
    slug: "school-seo-admission-season",
    title: "How schools can reach parents before admission season",
    excerpt:
      "Parents start researching months before forms open. If your school is not visible then, you are already late.",
    category: "SEO",
    date: "Oct 22, 2026",
    readTime: "5 min read",
    gradient: "from-[#E8A33D] to-[#1A3549]",
    sections: [
      {
        heading: "Parents search earlier than you think",
        paragraphs: [
          "Most parents begin comparing schools four to six months before admissions open. They search for boards, fees, facilities and reviews in their locality.",
          "Schools that publish helpful content during this window become the familiar name when the decision is finally made.",
        ],
      },
      {
        heading: "Pages that answer real questions",
        paragraphs: [
          "Create a page for each level you offer, from nursery to Class 12. Include the curriculum, timings, transport routes and the admission process in plain language.",
          "A clear fee structure page, even a range, builds trust faster than anything else. Parents appreciate honesty and it filters out mismatched enquiries.",
        ],
      },
      {
        heading: "Show the school, not stock photos",
        paragraphs: [
          "Real photos of classrooms, labs, events and teachers do more for parents than polished stock images. Short videos of a regular school day perform even better on social media.",
          "Combine this with an active Google Business Profile and genuine parent reviews, and your school becomes the obvious shortlist choice.",
        ],
      },
    ],
  },
  {
    slug: "meta-vs-google-ads-small-budget",
    title: "Meta ads or Google ads: where should a small budget go first?",
    excerpt:
      "Both work. The right choice depends on whether people are already searching for what you sell.",
    category: "Ads",
    date: "Oct 05, 2026",
    readTime: "4 min read",
    gradient: "from-[#C9653A] to-[#1A3549]",
    sections: [
      {
        heading: "Start with demand",
        paragraphs: [
          "Google Ads captures people who are already searching. If customers type what you sell into Google, such as a plumber near me or an IVF clinic in Jabalpur, search ads usually deliver the fastest return.",
          "Meta ads create demand. They work best when your product is visual, impulse-friendly or something people do not know to search for yet.",
        ],
      },
      {
        heading: "A simple rule for small budgets",
        paragraphs: [
          "If you have a limited monthly budget, put most of it where intent is highest. For service businesses that is usually Google search. For products, fashion and lifestyle brands it is often Meta.",
          "Spreading a small budget across five platforms gives each one too little data to learn. Pick one, prove it, then expand.",
        ],
      },
      {
        heading: "Track before you spend",
        paragraphs: [
          "Neither platform can optimise without conversion tracking. Set up form, call and WhatsApp tracking before launching a single campaign.",
          "Without it you are paying for clicks and guessing. With it, every rupee has a clear job and you know exactly which ones are doing it.",
        ],
      },
    ],
  },
  {
    slug: "ai-marketing-without-sounding-robotic",
    title: "Using AI in marketing without sounding like a robot",
    excerpt:
      "AI can save your team hours every week. Used carelessly, it can also make your brand sound like everyone else.",
    category: "AI",
    date: "Sep 18, 2026",
    readTime: "5 min read",
    gradient: "from-[#9DB4C0] to-[#1A3549]",
    sections: [
      {
        heading: "The problem with generic prompts",
        paragraphs: [
          "Ask an AI tool to write a blog post with no context and you get the same bland, over-polished text everyone else is publishing. Readers notice, and so do search engines.",
          "The output is only as good as the brief. Good prompts include your audience, your tone, real examples and the specific points you want made.",
        ],
      },
      {
        heading: "Build a prompt library",
        paragraphs: [
          "Write down your brand voice rules, banned phrases and a few examples of copy you love. Turn them into reusable prompts for blogs, captions, emails and ad variations.",
          "Your team then starts every task from the same strong brief, which keeps quality high and saves the time spent rewriting.",
        ],
      },
      {
        heading: "Keep a human in the loop",
        paragraphs: [
          "Use AI for research, outlines, first drafts and variations. Keep people responsible for facts, final edits and anything that needs judgement or empathy.",
          "That balance is where the real gains are: faster output, consistent quality and a brand that still sounds unmistakably like you.",
        ],
      },
    ],
  },
];
