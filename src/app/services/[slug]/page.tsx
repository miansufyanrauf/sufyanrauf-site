import type { Metadata } from "next";
import Script from "next/script";
import { notFound } from "next/navigation";
import { services } from "@/seo/content";
import { XDoc } from "@/components/x/XDoc";
import { FreeAuditCard, SvcFlow, svcVisual } from "@/components/x/SvcFlow";
import { ServiceRelated } from "@/seo/related";
import { pageMeta } from "@/seo/meta";
import { ID, U, breadcrumbs, countries, faqPage, graph, webPage } from "@/seo/schema";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug: key } = await params;
  const s = services.find((x) => x.slug === key);
  return s ? pageMeta(`/services/${s.slug}`, s.title, s.description) : {};
}

export default async function ServicePage({ params }: P) {
  const { slug: key } = await params;
  const s = services.find((x) => x.slug === key);
  if (!s) notFound();
  const path = `/services/${s.slug}`;
  const crumbs = [{ name: "Services", path: "/services" }, { name: s.name, path }];
  const ld = graph(
    webPage(path, s.title, s.description, "WebPage", { about: { "@id": `${U}${path}#service` }, mainEntity: { "@id": `${U}${path}#service` } }),
    {
      "@type": "Service",
      "@id": `${U}${path}#service`,
      name: s.name,
      serviceType: s.serviceType,
      description: s.description,
      url: `${U}${path}`,
      provider: { "@id": ID.business },
      areaServed: countries.map(([name, code]) => ({ "@type": "Country", name, identifier: code })),
      audience: { "@type": "BusinessAudience", audienceType: "Small and medium-sized businesses" },
    },
    faqPage(path, s.faq),
    breadcrumbs(crumbs),
  );
  return (
    <>
      <XDoc crumbs={crumbs} eyebrow={s.eyebrow} h1={s.h1} lede={s.lede} sections={s.sections} faq={s.faq} faqTitle={`${s.name}: questions`} ld={ld} book={`x_svc_${s.slug}`} visual={svcVisual[s.slug]} intro={<SvcFlow slug={s.slug} />} after={<><FreeAuditCard slug={s.slug} /><ServiceRelated slug={s.slug} cases={s.cases} inds={s.industries} /></>} />
      <Script src="/motion/x.js" strategy="afterInteractive" />
      <Script src="/motion/svc3d.js" strategy="afterInteractive" />
    </>
  );
}
