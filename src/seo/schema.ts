// JSON-LD for every page. The site-wide graph (Person, ProfessionalService, WebSite) is in the layout;
// each page adds its own nodes that point back to those by @id.
import { site } from "@/content";
import type { Faq } from "./types";

export const U = site.url;
export const ID = {
  person: `${U}/#person`,
  business: `${U}/#business`,
  website: `${U}/#website`,
};

export const countries = [
  ["United States", "US"],
  ["Canada", "CA"],
  ["United Kingdom", "GB"],
  ["Australia", "AU"],
  ["Netherlands", "NL"],
  ["United Arab Emirates", "AE"],
  ["Pakistan", "PK"],
] as const;
const areaServed = countries.map(([name, code]) => ({ "@type": "Country", name, identifier: code }));

export const knowsAbout = [
  "Google Ads",
  "Meta Ads",
  "GoHighLevel",
  "CRM",
  "Marketing Automation",
  "Lead Generation",
  "Conversion Rate Optimisation",
  "Landing Pages",
  "Artificial Intelligence",
  "AI Chatbots",
  "AI Agents",
  "AI Automation",
  "Business Consulting",
  "Growth Strategy",
  "Marketing Operations",
];

const address = { "@type": "PostalAddress", addressLocality: "Islamabad", addressRegion: "Islamabad Capital Territory", addressCountry: "PK" };

export function siteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": ID.person,
        name: site.fullName,
        alternateName: ["Sufyan Rauf", "Mian Sufyan"],
        givenName: "Sufyan",
        familyName: "Rauf",
        url: `${U}/about`,
        image: { "@type": "ImageObject", url: `${U}/images/me.jpg`, width: 900, height: 900, caption: site.fullName },
        jobTitle: "Lead Generation & GoHighLevel CRM Specialist",
        email: `mailto:${site.email}`,
        address,
        homeLocation: { "@type": "Place", name: "Islamabad, Pakistan" },
        worksFor: { "@id": ID.business },
        knowsAbout,
        hasCredential: ["HubSpot Digital Marketing certification", "HubSpot Social Media Marketing certification"].map((name) => ({
          "@type": "EducationalOccupationalCredential",
          name,
          credentialCategory: "certificate",
          recognizedBy: { "@type": "Organization", name: "HubSpot Academy" },
        })),
        sameAs: [site.linkedin, site.upwork, site.instagram, site.facebook],
      },
      {
        "@type": "ProfessionalService",
        "@id": ID.business,
        name: site.fullName,
        alternateName: "Sufyan Rauf",
        url: U,
        logo: { "@type": "ImageObject", url: `${U}/images/logo.png`, width: 512, height: 512 },
        image: `${U}/images/me.jpg`,
        description:
          "Lead generation for businesses: Google Ads, Meta Ads, websites and funnels, GoHighLevel CRM setup, automated follow-up and AI agents, built as one system by Mian Sufyan Rauf.",
        email: site.email,
        address,
        founder: { "@id": ID.person },
        employee: { "@id": ID.person },
        areaServed,
        knowsAbout,
        sameAs: [site.linkedin, site.upwork, site.instagram, site.facebook],
      },
      {
        "@type": "WebSite",
        "@id": ID.website,
        url: U,
        name: site.fullName,
        alternateName: "Sufyan Rauf",
        inLanguage: "en",
        publisher: { "@id": ID.person },
      },
    ],
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbs(items: Crumb[]) {
  const all = [{ name: "Home", path: "/" }, ...items];
  return {
    "@type": "BreadcrumbList",
    "@id": `${U}${items[items.length - 1].path}#breadcrumb`,
    itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${U}${c.path === "/" ? "" : c.path}` })),
  };
}

// Plain text for schema: drop the [anchor](href) markdown.
export const plain = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

export function faqPage(path: string, faq: Faq[]) {
  return {
    "@type": "FAQPage",
    "@id": `${U}${path}#faq`,
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plain(f.a) } })),
  };
}

export function webPage(path: string, name: string, description: string, type: string | string[] = "WebPage", extra: object = {}) {
  return {
    "@type": type,
    "@id": `${U}${path}#webpage`,
    url: `${U}${path}`,
    name,
    description,
    inLanguage: "en",
    isPartOf: { "@id": ID.website },
    breadcrumb: { "@id": `${U}${path}#breadcrumb` },
    ...extra,
  };
}

export function graph(...nodes: object[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}
