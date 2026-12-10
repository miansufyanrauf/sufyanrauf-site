import type { Metadata } from "next";
import Script from "next/script";
import { notFound } from "next/navigation";
import { cities, countries } from "@/seo/content";
import { XDoc } from "@/components/x/XDoc";
import { LocationRelated } from "@/seo/related";
import { pageMeta } from "@/seo/meta";
import { ID, breadcrumbs, faqPage, graph, webPage } from "@/seo/schema";

type P = { params: Promise<{ country: string; city: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => cities.map((c) => ({ country: c.parent!, city: c.slug }));

const find = async (params: P["params"]) => {
  const { country, city } = await params;
  return cities.find((c) => c.slug === city && c.parent === country);
};

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const s = await find(params);
  return s ? pageMeta(`/locations/${s.parent}/${s.slug}`, s.title, s.description) : {};
}

export default async function CityPage({ params }: P) {
  const s = await find(params);
  if (!s) notFound();
  const parent = countries.find((c) => c.slug === s.parent)!;
  const path = `/locations/${s.parent}/${s.slug}`;
  const crumbs = [{ name: "Locations", path: "/locations" }, { name: parent.name, path: `/locations/${parent.slug}` }, { name: s.name, path }];
  const ld = graph(
    webPage(path, s.title, s.description, "WebPage", { author: { "@id": ID.person }, about: { "@id": ID.business }, contentLocation: { "@type": "City", name: s.name, containedInPlace: { "@type": "Country", name: parent.name, identifier: "AU" } } }),
    faqPage(path, s.faq),
    breadcrumbs(crumbs),
  );
  return (
    <>
      <XDoc crumbs={crumbs} eyebrow={s.eyebrow} h1={s.h1} lede={s.lede} sections={s.sections} faq={s.faq} faqTitle={`Working with me from ${s.name}`} ld={ld} book={`x_loc_${s.slug}`} after={<LocationRelated slug={s.slug} cases={s.cases} svcs={s.services} />} />
      <Script src="/motion/x.js" strategy="afterInteractive" />
    </>
  );
}
