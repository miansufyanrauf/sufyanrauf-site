import type { Metadata } from "next";
import Script from "next/script";
import { notFound } from "next/navigation";
import { countries } from "@/seo/content";
import { XDoc } from "@/components/x/XDoc";
import { LocationRelated } from "@/seo/related";
import { pageMeta } from "@/seo/meta";
import { ID, U, breadcrumbs, countries as codes, faqPage, graph, webPage } from "@/seo/schema";

type P = { params: Promise<{ country: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => countries.map((s) => ({ country: s.slug }));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { country: key } = await params;
  const s = countries.find((x) => x.slug === key);
  return s ? pageMeta(`/locations/${s.slug}`, s.title, s.description) : {};
}

const full: Record<string, string> = { uae: "United Arab Emirates" };

export default async function CountryPage({ params }: P) {
  const { country: key } = await params;
  const s = countries.find((x) => x.slug === key);
  if (!s) notFound();
  const path = `/locations/${s.slug}`;
  const crumbs = [{ name: "Locations", path: "/locations" }, { name: s.name, path }];
  const cname = full[s.slug] ?? s.name;
  const code = codes.find(([n]) => n === cname)?.[1];
  const ld = graph(
    webPage(path, s.title, s.description, "WebPage", { author: { "@id": ID.person }, about: { "@id": ID.business }, contentLocation: { "@type": "Country", name: cname, ...(code ? { identifier: code } : {}) } }),
    faqPage(path, s.faq),
    { "@type": "Service", "@id": `${U}${path}#service`, name: `Lead generation and marketing automation in ${cname}`, serviceType: "Lead generation, CRM and marketing automation", description: s.description, url: `${U}${path}`, provider: { "@id": ID.business }, areaServed: { "@type": "Country", name: cname } },
    breadcrumbs(crumbs),
  );
  return (
    <>
      <XDoc crumbs={crumbs} eyebrow={s.eyebrow} h1={s.h1} lede={s.lede} sections={s.sections} faq={s.faq} faqTitle={`Working with me from ${s.slug === "united-states" || s.slug === "united-kingdom" || s.slug === "netherlands" || s.slug === "uae" ? "the " : ""}${s.name}`} ld={ld} book={`x_loc_${s.slug}`} after={<LocationRelated slug={s.slug} cases={s.cases} svcs={s.services} />} />
      <Script src="/motion/x.js" strategy="afterInteractive" />
    </>
  );
}
