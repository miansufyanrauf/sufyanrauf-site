// All site copy and data in one place. Only real, confirmed facts go here.
// Fields marked TODO are waiting on Sufyan.

export const site = {
  name: "Sufyan Rauf",
  fullName: "Mian Sufyan Rauf",
  role: "Lead generation specialist",
  url: "https://sufyanrauf.com",
  title: "Sufyan Rauf | Lead Generation, GoHighLevel CRM & Google Ads Specialist",
  description:
    "Sufyan Rauf builds the system that turns ad clicks into customers: Google and Meta ads, websites and funnels, GoHighLevel CRM and automated follow-up. Clients in Australia, the US, the UK and Canada.",
  pitch: "I build the system that turns your ad clicks into customers.",
  headline: "Your ads are working. Your follow-up isn't.",
  subhead:
    "Google and Meta ads, websites, GoHighLevel CRM and instant follow-up, built as one system. You work with me directly.",
  email: "sufyan@getsufyanrauf.com",
  // Cal.com booking page. Every "book" button opens it as a popup; the contact section embeds it inline.
  cal: { link: "sufyanrauf/chat", url: "https://cal.com/sufyanrauf/chat", namespace: "chat" },
  city: "Islamabad",
  country: "Pakistan",
  timeZone: "Asia/Karachi",
  // TODO(Sufyan): add profile links (LinkedIn, Upwork, ...). Empty entries are hidden.
  socials: [] as { label: string; href: string }[],
};

// Every "book" button carries data-book: with JavaScript it opens the Cal.com popup,
// without it the link falls back to the booking section at the bottom of the home page.
export const bookingHref = "/#book";

export const offer = {
  cta: "Book a free call",
  short: "Free lead-leak check",
  body: "Send me your website and I'll show you, on a short call, where your enquiries are getting lost and what to fix first. You keep the plan, even if we never work together.",
};

export const proof = {
  // Rendered as one sentence; numbers are highlighted.
  parts: [
    { t: "Around " },
    { n: "34" },
    { t: " quote requests and calls a month for Monash Demolition. " },
    { t: "Work for ", dim: true },
    { n: "17+" },
    { t: " US companies. " },
    { t: "Clients in ", dim: true },
    { n: "5" },
    { t: " countries." },
  ],
  countries: ["Australia", "United States", "United Kingdom", "Canada", "Pakistan"],
};

export const credentials = [
  "HubSpot Digital Marketing certified",
  "HubSpot Social Media Marketing certified",
  "Upwork Rising Talent",
  "100% Job Success on Upwork",
];

export type Flow = { label: string; bad?: boolean }[];

export type Project = {
  slug: string;
  name: string;
  sector?: string;
  where?: string;
  graydots?: boolean;
  accent: string;
  summary: string;
  dek: string; // one line for the index
  problem?: string;
  work: string[];
  result: { big: string; small: string } | null;
  before?: Flow;
  after: Flow;
  tags: string[];
  // Real screenshot of the live work. frame: show it inside a browser frame (raw screenshots only).
  shot?: { src: string; w: number; h: number; alt: string; frame?: boolean };
  logo?: string;
};

export const projects: Project[] = [
  {
    slug: "monash-demolition",
    name: "Monash Demolition",
    sector: "Demolition",
    where: "Australia",
    accent: "#FFB238",
    dek: "Lost enquiries found and fixed, ads relaunched",
    summary:
      "The website form had silently stopped sending enquiries. I fixed it, wired it straight into GoHighLevel, relaunched Google Ads, added Meta Ads and set up a Monday lead report.",
    problem:
      "A broken reCAPTCHA meant the website form looked fine but never delivered. Enquiries were being lost and nobody knew.",
    work: [
      "Found and fixed the broken reCAPTCHA on the website form",
      "Connected the form straight into GoHighLevel by webhook",
      "Relaunched Google Ads",
      "Added Meta Ads",
      "Set up a Monday lead report",
    ],
    result: { big: "~34", small: "quote requests and calls a month" },
    before: [{ label: "Website form" }, { label: "Broken reCAPTCHA", bad: true }, { label: "Enquiries lost", bad: true }],
    after: [
      { label: "Google + Meta ads" },
      { label: "Form" },
      { label: "Webhook" },
      { label: "GoHighLevel" },
      { label: "Monday lead report" },
    ],
    tags: ["Google Ads", "Meta Ads", "GoHighLevel", "Webhooks", "Reporting"],
  },
  {
    slug: "forged-demolition",
    name: "Forged Demolition",
    sector: "Demolition",
    where: "Australia",
    accent: "#FF7A59",
    dek: "Full lead system: ads, CRM pipeline, automated follow-up",
    summary:
      "The same lead system as Monash: ads bringing in enquiries, a GoHighLevel pipeline to track every one, and automated follow-up so no lead goes cold.",
    work: [
      "Ran the ads that bring in enquiries",
      "Built the GoHighLevel pipeline",
      "Set up automated follow-up for every new lead",
    ],
    result: { big: "~60", small: "leads a month" },
    after: [{ label: "Ads" }, { label: "Form" }, { label: "GoHighLevel pipeline" }, { label: "Automated follow-up" }],
    tags: ["Ads", "GoHighLevel", "Automation"],
  },
  {
    slug: "smog-king",
    name: "Smog King",
    where: "United States",
    accent: "#7AA2FF",
    dek: "Whole GoHighLevel account audited and rebuilt",
    summary:
      "Ops manager for the whole GoHighLevel account: audited and mapped every workflow, rebuilt them into a clean structure, and rewrote the SMS and email copy for the phone setter, DM setter and closer.",
    work: [
      "Audited and mapped every workflow in the account",
      "Rebuilt the workflows into a clean structure",
      "Rewrote SMS and email copy for the phone setter, DM setter and closer",
    ],
    result: null,
    before: [{ label: "Unmapped workflows", bad: true }],
    after: [{ label: "Workflow map" }, { label: "Clean structure" }, { label: "New setter and closer copy" }],
    tags: ["GoHighLevel", "Workflows", "SMS and email copy"],
  },
  {
    slug: "rouge-ink-ora-studios",
    name: "Rouge Ink / Ora Studios",
    where: "United States",
    accent: "#E58BB0",
    dek: "GoHighLevel set up, contacts flowing into Flodesk",
    summary: "GoHighLevel setup with an automation that passes contacts into Flodesk.",
    work: ["Set up GoHighLevel", "Built a flow that passes contacts into Flodesk"],
    result: null,
    after: [{ label: "GoHighLevel" }, { label: "Automation" }, { label: "Flodesk" }],
    tags: ["GoHighLevel", "Flodesk", "Automation"],
  },
  {
    slug: "next-lvl-peptides",
    name: "Next LVL Peptides",
    sector: "E-commerce",
    accent: "#6FD3C1",
    dek: "Homepage built from Figma, Stripe payments",
    summary: "Homepage built in GoHighLevel from a Figma design, with Stripe payments.",
    work: ["Built the homepage in GoHighLevel from the Figma design", "Connected Stripe payments"],
    result: null,
    after: [{ label: "Figma design" }, { label: "GoHighLevel page" }, { label: "Stripe" }],
    tags: ["GoHighLevel", "Figma", "Stripe"],
  },
  {
    slug: "pro-elite-service",
    name: "Pro Elite Service",
    sector: "Legal document services",
    accent: "#B9C4F5",
    dek: "Case studies page built in GoHighLevel",
    summary: "Case studies page built in GoHighLevel.",
    work: ["Built a case studies page in GoHighLevel"],
    result: null,
    after: [{ label: "Case studies" }, { label: "GoHighLevel page" }],
    tags: ["GoHighLevel", "Web design"],
  },
  {
    slug: "cabinets-liquidators",
    name: "Cabinets Liquidators",
    graydots: true,
    accent: "#F2C14E",
    dek: "Website, paid marketing, CRO and CRM",
    summary:
      "Website, web design, paid marketing, KPI tracking, lead generation, CRO and CRM setup. A Graydots project.",
    work: ["Website and web design", "Paid marketing", "KPI tracking", "Lead generation", "Conversion rate optimisation", "CRM setup"],
    result: { big: "$80K+", small: "in revenue for the business in 90 days" },
    after: [{ label: "Paid ads" }, { label: "Website" }, { label: "CRM" }, { label: "KPI tracking" }],
    tags: ["Paid ads", "Web design", "CRO", "CRM"],
    shot: { src: "/images/work/real-cabinets.webp", w: 1100, h: 587, frame: true, alt: "Cabinets Liquidators homepage: Transform your kitchen with premium cabinets built to last, with a Book us today button" },
    logo: "/images/clients/cabinets-liquidators.webp",
  },
  {
    slug: "excelerate-you",
    name: "Excelerate You",
    graydots: true,
    accent: "#9B8CFF",
    dek: "Funnels, Facebook ads, webinar and CRM",
    summary:
      "Funnel building, social media, video editing, UI design, CRM, Facebook ads, webinar setup and strategy. A Graydots project.",
    work: ["Funnel building", "Social media", "Video editing", "UI design", "CRM", "Facebook ads", "Webinar setup", "Strategy"],
    result: { big: "$110K+", small: "in revenue and 200+ clients for the business in 120 days" },
    after: [{ label: "Facebook ads" }, { label: "Funnel" }, { label: "Webinar" }, { label: "CRM" }],
    tags: ["Funnels", "Facebook Ads", "Webinars", "CRM"],
    shot: { src: "/images/work/m22.webp", w: 900, h: 714, alt: "Excelerate You landing page on a laptop: The obvious secret to starting and growing a successful business" },
    logo: "/images/clients/accelerate-you.webp",
  },
  {
    slug: "done-by-one",
    name: "Done By One",
    graydots: true,
    accent: "#5FD38D",
    dek: "Strategy, branding, funnels and automation",
    summary:
      "Strategy, branding, content, CRM setup, SaaS selling, UI design, funnels and automation. A Graydots project.",
    work: ["Strategy", "Branding", "Content", "CRM setup", "SaaS selling", "UI design", "Funnels", "Automation"],
    result: { big: "$70K+", small: "in revenue in 2 months, with 150+ clients and 60%+ repeat clients" },
    after: [{ label: "Brand" }, { label: "Funnels" }, { label: "CRM" }, { label: "Automation" }],
    tags: ["Branding", "Funnels", "CRM", "Automation"],
    shot: { src: "/images/work/real-donebyone.webp", w: 1100, h: 865, frame: true, alt: "Done By One demo booking page: Book your live demo today, with a calendar to pick a day" },
    logo: "/images/clients/done-by-one.webp",
  },
];

export const services = [
  {
    name: "Ads that bring calls",
    body: "Google Ads and Meta Ads aimed at people who want the job done now, not window shoppers. Organic lead generation where it pays off.",
    items: ["Google Ads", "Meta Ads", "Organic lead generation"],
  },
  {
    name: "Websites and funnels",
    body: "Pages and funnels that load fast, say one thing clearly and have a form that actually delivers. Webinar and course funnels too.",
    items: ["Websites", "Landing pages and funnels", "Webinar and course funnels", "Conversion rate optimisation"],
  },
  {
    name: "CRM and automation",
    body: "GoHighLevel set up properly: every lead in one pipeline, an instant SMS and email reply, and follow-up that runs on its own.",
    items: ["GoHighLevel setup and clean-up", "SMS and email follow-up", "AI agents and chat", "ManyChat DM automation", "Email marketing"],
  },
  {
    name: "Strategy and reporting",
    body: "A plan for where your leads come from, and a weekly report that tells you what each one cost and where it went.",
    items: ["Marketing strategy", "KPI tracking", "Weekly lead reports"],
  },
];

// A real sequence, so it is numbered on the page.
// TODO(Sufyan): review the wording of these steps.
export const process = [
  { name: "Free lead-leak check", body: "We look at where your customers come from today and where they slip away." },
  { name: "Audit and plan", body: "I check your ads, website, forms, CRM and follow-up, then show you what to fix first." },
  { name: "Build and launch", body: "Ads, pages, the GoHighLevel pipeline and the automations, connected end to end." },
  { name: "Report and improve", body: "A weekly lead report, and changes based on what actually turned into jobs." },
];

// TODO(Sufyan): review these answers.
export const faq = [
  {
    q: "Who do you work with?",
    a: "Businesses that grow through enquiries, calls and online sales. Past clients range from demolition and legal document services to e-commerce, in Australia, the US, the UK, Canada and Pakistan.",
  },
  {
    q: "I'm in Australia or the US. Is the time difference a problem?",
    a: `I work from ${site.city}. The clock at the bottom of this page shows my time next to yours. We agree on when you get updates on the first call, and the automations reply to your leads around the clock anyway.`,
  },
  {
    q: "Can you fix a GoHighLevel account that's already a mess?",
    a: "Yes. For Smog King I audited and mapped every workflow in the account, rebuilt them into a clean structure and rewrote the setter and closer copy.",
  },
  {
    q: "Do you run the ads yourself?",
    a: "Yes. I set up and run Google Ads and Meta Ads, and connect them to the website, the form and the CRM so every lead is tracked.",
  },
  {
    q: "What happens on the free lead-leak check?",
    a: "We look at your ads, your website and your follow-up together, and where leads drop off. You leave with a clear plan to grow, whether or not we work together.",
  },
];

// Brands worked with, as named on their own logos (Graydots "Brands We Power" plus my own clients).
// Typeset as names rather than logos, so the strip matches the print style.
export const brands = [
  "Monash Demolition",
  "Smog King",
  "Cabinets Liquidators",
  "Excelerate You",
  "Done By One",
  "Next LVL Peptides",
  "Pro Elite Service",
  "Rouge Ink",
  "Ora Studios",
  "New Earth Solar",
  "Celebrity Experts",
  "Raf Power",
  "Kingdom Credit",
  "Recession Proof Blueprint",
  "Wiz Analytix",
  "Ishita Interiors",
  "Lokmacho Creamery",
  "Yogi Lab",
  "MyDhan",
  "Post Housing",
  "Innovative Business Intelligence",
];

// Pages and funnels from the Graydots portfolio. The alt text describes what is on screen; no client
// names or results are claimed for these images.
export const gallery: { src: string; w: number; h: number; alt: string; kind: string }[] = [
  { src: "/images/portfolio/07.webp", w: 900, h: 667, kind: "Coaching site", alt: "Coaching website on a laptop: a coach introducing a guide to starting and growing a business" },
  { src: "/images/portfolio/03.webp", w: 900, h: 667, kind: "Home improvement", alt: "Kitchen cabinets landing page on a laptop, headline about transforming your kitchen with premium cabinets" },
  { src: "/images/portfolio/09.webp", w: 900, h: 667, kind: "Webinar funnel", alt: "Free webinar registration page about cyber hygiene for dental practices, on a laptop" },
  { src: "/images/portfolio/10p.webp", w: 495, h: 372, kind: "Solar courses", alt: "New Earth Solar website offering premium courses for solar businesses" },
  { src: "/images/portfolio/21.webp", w: 900, h: 667, kind: "Energy lead gen", alt: "Raf Power website with a quote form: save money and gain energy independence" },
  { src: "/images/portfolio/04.webp", w: 900, h: 667, kind: "E-commerce", alt: "Supplement store homepage reading Bigger. Leaner. Stronger. with protein tubs" },
  { src: "/images/portfolio/06p.webp", w: 495, h: 372, kind: "Podcast platform", alt: "Podcast booking platform homepage: bridging experts and top podcasts" },
  { src: "/images/portfolio/18.webp", w: 900, h: 667, kind: "Booking funnel", alt: "Chiropractic clinic page on a tablet offering a 15 minute massage discovery call" },
  { src: "/images/portfolio/04p.webp", w: 495, h: 372, kind: "Real estate funnel", alt: "Landing page promising consistent, predictable real estate deals in 90 days, on a tablet" },
  { src: "/images/portfolio/24.webp", w: 900, h: 667, kind: "Security services", alt: "Dark website for elite protection and luxury transportation, on a laptop" },
  { src: "/images/portfolio/09p.webp", w: 495, h: 372, kind: "Fitness funnel", alt: "Fitness program landing page: six pack abs in 120 days, with client stats" },
  { src: "/images/portfolio/19.webp", w: 900, h: 667, kind: "Webinar funnel", alt: "Webinar sign-up page about crypto investments, on a laptop" },
  { src: "/images/portfolio/13.webp", w: 900, h: 667, kind: "Loan lead gen", alt: "Disaster loan landing page with a video and call to action, on a laptop" },
  { src: "/images/portfolio/26.webp", w: 900, h: 667, kind: "SaaS", alt: "Reviews and messaging platform for local businesses, on two desktop screens" },
  { src: "/images/portfolio/16.webp", w: 900, h: 667, kind: "App launch", alt: "Spanish language grocery price comparison app landing page, on a laptop" },
  { src: "/images/portfolio/28.webp", w: 900, h: 667, kind: "Course funnel", alt: "Copywriting masterclass page for authors with a book mockup, on a laptop" },
];

// While there are no videos yet, show empty frames so the space is visible. Set to false to hide the section instead.
export const showVideoPlaceholders = false;

// Client video testimonials. Each one replaces an empty frame.
// Each entry: a short vertical MP4 in /public/videos (or any https URL) plus a poster image.
// Only real clients, in their own words. Never invent or script one.
export const videoTestimonials: {
  name: string;
  company: string;
  where?: string;
  src: string; // e.g. "/videos/jane-acme.mp4"
  poster: string; // e.g. "/videos/jane-acme.jpg"
  quote: string; // one line they actually say in the video
}[] = [];
