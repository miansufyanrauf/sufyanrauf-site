// All site copy and data in one place. Only real, confirmed facts go here.
// Fields marked TODO are waiting on Sufyan.

export const site = {
  name: "Sufyan Rauf",
  fullName: "Mian Sufyan Rauf",
  role: "Lead generation specialist",
  url: "https://sufyanrauf.com",
  title: "Mian Sufyan Rauf | Google & Meta Ads, GoHighLevel CRM",
  description:
    "Mian Sufyan Rauf is a lead generation specialist in Islamabad, Pakistan, helping businesses in the US, UK, Canada, Australia, the Netherlands and the UAE grow.",
  pitch: "I build the system that turns your ad clicks into customers.",
  headline: "Your ads are working. Your follow-up isn't.",
  subhead:
    "Google and Meta ads, websites, GoHighLevel CRM and instant follow-up, built as one system. You work with me directly.",
  email: "hello@sufyanrauf.com",
  // Cal.com booking page. Every "book" button opens it as a popup; the contact section embeds it inline.
  cal: { link: "sufyanrauf/chat", url: "https://cal.com/sufyanrauf/chat", namespace: "chat" },
  city: "Islamabad",
  country: "Pakistan",
  timeZone: "Asia/Karachi",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/mian-sufyan-rauf" },
    { label: "Upwork", href: "https://www.upwork.com/freelancers/~019454b48a20aefa4e" },
    { label: "Instagram", href: "https://www.instagram.com/miansufyanrauf" },
    { label: "Facebook", href: "https://www.facebook.com/miansufyanrauf" },
  ] as { label: string; href: string }[],
  upwork: "https://www.upwork.com/freelancers/~019454b48a20aefa4e",
  linkedin: "https://www.linkedin.com/in/mian-sufyan-rauf",
  instagram: "https://www.instagram.com/miansufyanrauf",
  facebook: "https://www.facebook.com/miansufyanrauf",
};

// Every "book" button carries data-book: with JavaScript it opens the Cal.com popup,
// without it (or before the page has hydrated) the link opens the Cal.com page in a new tab.
export const bookingHref = site.cal.url;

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
  countries: ["United States", "Canada", "United Kingdom", "Australia", "Netherlands", "UAE", "Pakistan"],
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
  // Every real number for the case page's results band (all from the client).
  stats?: { n: string; t: string }[];
  before?: Flow;
  after: Flow;
  tags: string[];
  // Real screenshot of the live work. frame: show it inside a browser frame (raw screenshots only).
  shot?: { src: string; w: number; h: number; alt: string; frame?: boolean; caption?: string };
  // A real screenshot from inside the system (private details blurred), shown with the results.
  proof?: { src: string; w: number; h: number; alt: string; caption: string };
  logo?: string;
};

export const projects: Project[] = [
  {
    slug: "excelerate-you",
    name: "Excelerate You",
    graydots: true,
    accent: "#9B8CFF",
    dek: "Funnels, Facebook ads, webinar and CRM",
    summary:
      "Funnel building, social media, video editing, UI design, CRM, Facebook ads, webinar setup and strategy. A Graydots project.",
    work: ["Funnel building", "Social media", "Video editing", "UI design", "CRM", "Facebook ads", "Webinar setup", "Strategy"],
    result: { big: "$110K+", small: "total earnings, 200+ clients, in 120 days" },
    stats: [{ n: "$110K+", t: "total earnings" }, { n: "200+", t: "clients" }, { n: "120", t: "days" }],
    after: [{ label: "Facebook ads" }, { label: "Funnel" }, { label: "Webinar" }, { label: "CRM" }],
    tags: ["Funnels", "Facebook Ads", "Webinars", "CRM"],
    shot: { src: "/images/work/m22.webp", w: 900, h: 714, alt: "Excelerate You landing page on a laptop: The obvious secret to starting and growing a successful business" },
    logo: "/images/clients/accelerate-you.webp",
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
    result: { big: "$80K+", small: "total earnings in 90 days" },
    stats: [{ n: "$80K+", t: "total earnings" }, { n: "90", t: "days" }],
    after: [{ label: "Paid ads" }, { label: "Website" }, { label: "CRM" }, { label: "KPI tracking" }],
    tags: ["Paid ads", "Web design", "CRO", "CRM"],
    shot: { src: "/images/work/real-cabinets.webp", w: 1100, h: 587, frame: true, alt: "Cabinets Liquidators homepage: Transform your kitchen with premium cabinets built to last, with a Book us today button" },
    logo: "/images/clients/cabinets-liquidators.webp",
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
    result: { big: "$70K+", small: "total earnings, 150+ clients and 60%+ repeat clients" },
    stats: [{ n: "$70K+", t: "total earnings" }, { n: "150+", t: "clients" }, { n: "60%+", t: "repeat clients" }],
    after: [{ label: "Brand" }, { label: "Funnels" }, { label: "CRM" }, { label: "Automation" }],
    tags: ["Branding", "Funnels", "CRM", "Automation"],
    shot: { src: "/images/work/real-donebyone.webp", w: 1100, h: 865, frame: true, alt: "Done By One demo booking page: Book your live demo today, with a calendar to pick a day" },
    logo: "/images/clients/done-by-one.webp",
  },
  {
    slug: "monash-demolition",
    name: "Monash Demolition",
    sector: "Demolition",
    where: "Australia",
    accent: "#FFB238",
    dek: "Lead system set up from scratch, leads from Google Ads",
    summary:
      "I set up the lead system from scratch. The website form had silently stopped sending enquiries, so I fixed it, wired it straight into GoHighLevel, ran Google Ads and set up a Monday lead report. Every lead comes from Google Ads.",
    problem:
      "A broken reCAPTCHA meant the website form looked fine but never delivered. Enquiries were being lost and nobody knew.",
    work: [
      "Found and fixed the broken reCAPTCHA on the website form",
      "Connected the form straight into GoHighLevel by webhook",
      "Set up and ran Google Ads",
      "Set up a Monday lead report",
    ],
    result: { big: "~34", small: "quote requests and calls a month, from Google Ads" },
    stats: [{ n: "~34", t: "quote requests and calls a month, from Google Ads" }],
    before: [{ label: "Website form" }, { label: "Broken reCAPTCHA", bad: true }, { label: "Enquiries lost", bad: true }],
    after: [
      { label: "Google Ads" },
      { label: "Form" },
      { label: "Webhook" },
      { label: "GoHighLevel" },
      { label: "Monday lead report" },
    ],
    tags: ["Google Ads", "GoHighLevel", "Webhooks", "Reporting"],
    // Real screenshots of the client's live site, from the case-mockups branch.
    shot: { src: "/work/mockups/monash-demolition-mockup.webp", w: 1600, h: 1000, alt: "Monash Demolition website on desktop", caption: "Website built by me" },
  },
  {
    slug: "forge-demolition",
    name: "Forge Demolition",
    sector: "Demolition",
    where: "Australia",
    accent: "#FF7A59",
    dek: "Lead system set up from scratch, leads from Google Ads",
    summary:
      "I set up the lead system from scratch: Google Ads bringing in quote requests, a GoHighLevel pipeline to track every one, and automated follow-up so no lead goes cold. Every lead comes from Google Ads.",
    work: [
      "Set up and ran the Google Ads that bring in quote requests",
      "Built the GoHighLevel pipeline",
      "Set up automated follow-up for every new lead",
    ],
    result: { big: "60", small: "quote requests a month, from Google Ads" },
    stats: [{ n: "60", t: "quote requests a month, from Google Ads" }],
    after: [{ label: "Google Ads" }, { label: "Form" }, { label: "GoHighLevel pipeline" }, { label: "Automated follow-up" }],
    tags: ["Google Ads", "GoHighLevel", "Automation"],
    // Real screenshots of the client's live site, from the case-mockups branch.
    shot: { src: "/work/mockups/forge-demolition-mockup.webp", w: 1600, h: 1000, alt: "Forge Demolition website on desktop and mobile", caption: "Website built by me" },
  },
  {
    slug: "smog-king",
    name: "Smog King",
    sector: "Automotive education",
    where: "United States",
    accent: "#ff9f2e",
    dek: "GoHighLevel account and organic funnels built from day one",
    summary:
      "A coach who helps students open their own smog check stations, through courses and mentorship. I built the GoHighLevel account from day one and the organic funnels that feed it, mapped and rebuilt every workflow as it grew, and wrote the SMS and email copy for the phone setter, DM setter and closer.",
    work: [
      "Built the GoHighLevel account from day one",
      "Built the organic funnels that capture the leads",
      "Mapped every workflow in the account",
      "Rebuilt the workflows into a clean structure",
      "Rewrote SMS and email copy for the phone setter, DM setter and closer",
    ],
    result: { big: "6,798", small: "leads captured through the CRM and organic funnels I built" },
    before: [{ label: "Unmapped workflows", bad: true }],
    after: [{ label: "Workflow map" }, { label: "Clean structure" }, { label: "New setter and closer copy" }],
    tags: ["GoHighLevel", "Organic funnels", "Workflows", "SMS and email copy"],
    // Real screenshots of the client's live site, from the case-mockups branch.
    shot: { src: "/work/mockups/smog-king-mockup.webp", w: 1600, h: 1000, alt: "Smog King website on desktop and mobile", caption: "Website built by me" },
    proof: { src: "/work/smog-king-ghl-contacts.webp", w: 1530, h: 770, alt: "Smog King GoHighLevel contacts list with client details blurred", caption: "Smog King's GoHighLevel contacts, client details blurred" },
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
    // Real screenshots of the client's live site, from the case-mockups branch.
    shot: { src: "/work/mockups/rouge-ink-ora-studios-mockup.webp", w: 1600, h: 1000, alt: "Rouge Ink / Ora Studios website on desktop and mobile", caption: "Website built by me" },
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
    // Real screenshots of the client's live site, from the case-mockups branch.
    shot: { src: "/work/mockups/next-lvl-peptides-mockup.webp", w: 1600, h: 1000, alt: "Next LVL Peptides website on desktop and mobile", caption: "Website built by me" },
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
    // Real screenshots of the client's live site, from the case-mockups branch.
    shot: { src: "/work/mockups/pro-elite-service-mockup.webp", w: 1600, h: 1000, alt: "Pro Elite Service website on desktop and mobile", caption: "Website built by me" },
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
    a: "Businesses that grow through enquiries, calls, bookings and online sales: coaching and course businesses, SaaS, e-commerce, solar, real estate, finance, legal document services, demolition and trades. 64+ companies across the US, Canada, the UK, Australia, the Netherlands, the UAE and Pakistan.",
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
  "Excelerate You",
  "Cabinets Liquidators",
  "Done By One",
  "Raf Power",
  "Celebrity Experts",
  "Monash Demolition",
  "Smog King",
  "Next LVL Peptides",
  "Pro Elite Service",
  "Rouge Ink",
  "Ora Studios",
  "New Earth Solar",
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

// More builds (with Graydots). Names and descriptions as on Sufyan's Graydots portfolio; no results claimed.
// mock: a desktop + phone mockup of a client's live site, on a transparent background.
export type Build = { name: string; what: string; src: string; w: number; h: number; alt: string; frame?: boolean; mock?: boolean };
export const builds: Build[] = [
  { name: "Next LVL Peptides", what: "Homepage built in GoHighLevel, Stripe payments", src: "/work/mockups/next-lvl-peptides-mockup.webp", w: 1600, h: 1000, mock: true, alt: "Next LVL Peptides website on desktop and mobile" },
  { name: "Raf Power", what: "Solar quote funnel, Australia", src: "/images/work/real-rafpower.webp", w: 1100, h: 676, frame: true, alt: "Raf Power website: save money and gain energy independence, with an instant quote form" },
  { name: "Smog King", what: "GoHighLevel account and organic funnels", src: "/work/mockups/smog-king-mockup.webp", w: 1600, h: 1000, mock: true, alt: "Smog King website on desktop and mobile" },
  { name: "Kingsmen", what: "Luxury protection and transport website", src: "/images/work/real-kingsmen.webp", w: 1100, h: 625, frame: true, alt: "Kingsmen website: elite protection, luxury transportation, with a black SUV" },
  { name: "Forge Demolition", what: "Google Ads and GoHighLevel lead system", src: "/work/mockups/forge-demolition-mockup.webp", w: 1600, h: 1000, mock: true, alt: "Forge Demolition website on desktop and mobile" },
  { name: "Celebrity Experts", what: "Masterclass funnel with automated follow-up", src: "/images/work/m20.webp", w: 900, h: 714, alt: "Celebrity Experts copywriting masterclass page for authors, on a laptop" },
  { name: "Monash Demolition", what: "Google Ads and GoHighLevel lead system", src: "/work/mockups/monash-demolition-mockup.webp", w: 1600, h: 1000, mock: true, alt: "Monash Demolition website on desktop" },
  { name: "Fast Home Buyer", what: "Cash offer lead page", src: "/images/work/real-fasthome.webp", w: 1100, h: 763, frame: true, alt: "Fast Home Buyer page: the fastest way to sell a house, with an offer form" },
  { name: "Pro Elite Service", what: "Case studies page built in GoHighLevel", src: "/work/mockups/pro-elite-service-mockup.webp", w: 1600, h: 1000, mock: true, alt: "Pro Elite Service website on desktop and mobile" },
  { name: "Book More Leads", what: "Reviews and messaging SaaS", src: "/images/work/m24.webp", w: 900, h: 714, alt: "Book More Leads website on two desktop screens: the reviews and messaging platform for local business" },
  { name: "Rouge Ink / Ora Studios", what: "GoHighLevel set up, contacts into Flodesk", src: "/work/mockups/rouge-ink-ora-studios-mockup.webp", w: 1600, h: 1000, mock: true, alt: "Rouge Ink / Ora Studios website on desktop and mobile" },
  { name: "Guestpod", what: "Podcast booking platform", src: "/images/work/m40.webp", w: 900, h: 714, alt: "Guestpod homepage on a laptop: bridging experts and top podcasts" },
  { name: "Siri Sustainable", what: "Investment webinar funnel", src: "/images/work/m43.webp", w: 900, h: 714, alt: "Siri Sustainable Investments webinar sign-up page on a laptop" },
  { name: "Bridge", what: "Horticulture online store", src: "/images/work/real-bridge.webp", w: 1100, h: 718, frame: true, alt: "Bridge online store homepage: horticulturist-designed and inspired by nature" },
  { name: "CMG Financial", what: "Loan lead page", src: "/images/work/m19.webp", w: 900, h: 714, alt: "CMG Financial disaster loan lead page on a laptop" },
  { name: "Recession Proof Blueprint", what: "Investor funnel", src: "/images/work/m48.webp", w: 900, h: 714, alt: "Recession Proof Blueprint investor funnel on a tablet" },
  { name: "DreamBody", what: "Calorie and macro calculator", src: "/images/work/m25.webp", w: 900, h: 714, alt: "DreamBody calorie calculator on two tablets" },
  { name: "5-day challenge", what: "Funnel with DM automation", src: "/images/work/m39.webp", w: 900, h: 714, alt: "5-day challenge funnel page on two tablets" },
  { name: "Real estate investor pages", what: "Deal pages for an investor brand", src: "/images/work/m26.webp", w: 900, h: 714, alt: "Real estate investor acquisition pages on two tablets" },
  { name: "Lead dashboard", what: "Reporting across every device", src: "/images/work/dashboard.webp", w: 900, h: 511, alt: "Digital marketing dashboard shown on a desktop, laptop, tablet and phone" },
];

// While there are no videos yet, show empty frames so the space is visible. Set to false to hide the section instead.
export const showVideoPlaceholders = true;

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
