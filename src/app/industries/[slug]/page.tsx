import type { Metadata } from "next";
import Script from "next/script";
import { notFound } from "next/navigation";
import { industries } from "@/seo/content";
import { XDoc } from "@/components/x/XDoc";
import { IndustryRelated } from "@/seo/related";
import { pageMeta } from "@/seo/meta";
import { ID, U, breadcrumbs, faqPage, graph, webPage } from "@/seo/schema";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => industries.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug: key } = await params;
  const s = industries.find((x) => x.slug === key);
  return s ? pageMeta(`/industries/${s.slug}`, s.title, s.description) : {};
}

export default async function IndustryPage({ params }: P) {
  const { slug: key } = await params;
  const s = industries.find((x) => x.slug === key);
  if (!s) notFound();
  const path = `/industries/${s.slug}`;
  const crumbs = [{ name: "Industries", path: "/industries" }, { name: s.name, path }];
  const ld = graph(webPage(path, s.title, s.description, "WebPage", { author: { "@id": ID.person }, about: { "@type": "Thing", name: `Lead generation for ${s.name.toLowerCase()}` } }), faqPage(path, s.faq), { "@type": "Service", "@id": `${U}${path}#service`, name: `Lead generation and marketing automation for ${s.name.toLowerCase()}`, serviceType: "Lead generation, CRM and marketing automation", description: s.description, url: `${U}${path}`, provider: { "@id": ID.business }, areaServed: "Worldwide" }, breadcrumbs(crumbs));
  return (
    <>
      <XDoc crumbs={crumbs} eyebrow={s.eyebrow} h1={s.h1} lede={s.lede} sections={s.sections} faq={s.faq} faqTitle={`${s.name}: questions`} ld={ld} book={`x_ind_${s.slug}`} after={<IndustryRelated cases={s.cases} svcs={s.services} />} />
      <Script src="/motion/x.js" strategy="afterInteractive" />
    </>
  );
}
