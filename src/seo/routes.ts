// Every indexable URL on the site, in one place. Content may only link to these
// (plus #book-call on the home page and external https links).

export const serviceSlugs = ["google-ads", "meta-ads", "gohighlevel", "automation", "ai-solutions", "growth-systems-consulting", "websites", "lead-generation"] as const;
export const industrySlugs = [
  "coaching-and-courses",
  "saas",
  "ecommerce-and-retail",
  "construction-and-trades",
  "local-services",
  "real-estate",
  "solar-and-energy",
  "professional-services",
  "finance",
] as const;
export const countrySlugs = ["united-states", "canada", "united-kingdom", "australia", "netherlands", "uae", "pakistan"] as const;
export const guideSlugs = [
  "gohighlevel-setup-cost",
  "google-ads-vs-meta-ads",
  "lead-follow-up-5-minute-rule",
  "gohighlevel-vs-hubspot",
  "lead-leak-audit",
  "website-losing-enquiries",
  "hiring-a-gohighlevel-expert",
  "missed-call-text-back",
  "missed-call-text-back-vs-answering-service",
  "is-google-ads-worth-it-for-small-business",
  "crm-for-small-service-business",
  "meta-lead-form-vs-landing-page",
  "ai-chatbot-for-small-business-website",
  "missed-call-text-back-message-examples",
  "gohighlevel-missed-call-text-back-setup",
  "is-gohighlevel-worth-it",
  "how-to-get-more-google-reviews",
  "a2p-10dlc-registration",
] as const;
export const caseSlugs = [
  "excelerate-you",
  "cabinets-liquidators",
  "done-by-one",
  "monash-demolition",
  "forge-demolition",
  "smog-king",
  "rouge-ink-ora-studios",
  "next-lvl-peptides",
  "pro-elite-service",
] as const;

export function allPaths(): string[] {
  return [
    "/",
    "/about",
    "/services",
    "/free-audit",
    "/hire-gohighlevel-expert",
    "/tools/missed-call-calculator",
    "/privacy",
    ...serviceSlugs.map((s) => `/services/${s}`),
    "/industries",
    ...industrySlugs.map((s) => `/industries/${s}`),
    "/locations",
    ...countrySlugs.map((s) => `/locations/${s}`),
    "/guides",
    ...guideSlugs.map((s) => `/guides/${s}`),
    ...caseSlugs.map((s) => `/work/${s}`),
  ];
}

// Short labels for menus, the footer and breadcrumbs.
export const serviceNames: Record<(typeof serviceSlugs)[number], string> = {
  "google-ads": "Google Ads",
  "meta-ads": "Meta Ads",
  gohighlevel: "GoHighLevel CRM",
  automation: "Automation",
  "ai-solutions": "AI Solutions",
  "growth-systems-consulting": "Growth & Systems Consulting",
  websites: "Websites & funnels",
  "lead-generation": "Lead generation",
};
export const countryNames: Record<(typeof countrySlugs)[number], string> = {
  "united-states": "United States",
  canada: "Canada",
  "united-kingdom": "United Kingdom",
  australia: "Australia",
  netherlands: "Netherlands",
  uae: "UAE",
  pakistan: "Pakistan",
};
