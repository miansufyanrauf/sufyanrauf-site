// Content types for the SEO pages (services, industries, locations, guides, about).
// All text is plain strings. Inline links use a tiny markdown subset: [anchor text](/path)
// Internal links must point at URLs listed in src/seo/routes.ts. External links (https://...) open in a new tab.

export type Block =
  | { t: "p"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "ol"; items: string[] }
  | { t: "h3"; text: string }
  | { t: "table"; caption: string; head: string[]; rows: string[][] }
  | { t: "steps"; items: { name: string; body: string }[] }
  | { t: "note"; text: string };

export type Section = { h2: string; blocks: Block[] };
export type Faq = { q: string; a: string };

type Base = {
  slug: string;
  title: string; // <title>, under 60 characters, ends with " | Mian Sufyan Rauf"
  description: string; // meta description, 120-158 characters, unique
  h1: string;
  eyebrow: string; // short mono label above the H1
  lede: string; // 1-3 sentences under the H1
  sections: Section[];
  faq: Faq[];
};

export type ServicePage = Base & {
  name: string; // "Google Ads management"
  short: string; // one line for cards and the footer
  serviceType: string; // schema.org Service serviceType
  cases: string[]; // project slugs (2+)
  industries: string[]; // industry slugs (2+)
};

export type IndustryPage = Base & {
  name: string; // "Coaching and courses"
  short: string;
  cases: string[];
  services: string[]; // service slugs
};

export type LocationPage = Base & {
  name: string; // "Australia"
  short: string;
  parent?: string; // "australia" for the Melbourne page
  cases: string[];
  services: string[];
};

export type GuidePage = Base & {
  name: string; // short name for cards and breadcrumbs
  updated: string; // ISO date
  published?: string; // ISO date the guide first went live (defaults to the site launch)
  readMinutes: number;
  services: string[]; // service slugs linked from the guide (2+)
};
