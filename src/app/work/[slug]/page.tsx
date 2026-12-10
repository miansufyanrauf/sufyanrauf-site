import type { Metadata } from "next";
import Script from "next/script";
import { notFound } from "next/navigation";
import { projects, site } from "@/content";
import { JsonLd } from "@/components/JsonLd";
import { XCase } from "@/components/x/XCase";
import { caseSeo } from "@/seo/cases";
import { pageMeta } from "@/seo/meta";
import { serviceNames } from "@/seo/routes";
import { ID, U, breadcrumbs, graph, webPage } from "@/seo/schema";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

// Case studies are dated from when they went up on the site.
const PUBLISHED = "2026-12-08";
const MODIFIED = "2026-12-10";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

function describe(p: (typeof projects)[number]) {
  if (caseSeo[p.slug].description) return caseSeo[p.slug].description!;
  const d = p.result ? `${p.result.big} ${p.result.small}. ${p.summary}` : p.summary;
  if (d.length <= 158) return d;
  const cut = d.slice(0, 157);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,.;:]$/, "") + "…";
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  const image = { url: `/og/${p.slug}.jpg`, width: 1200, height: 630, alt: `${p.name} case study by ${site.fullName}` };
  return pageMeta(`/work/${p.slug}`, caseSeo[p.slug].title, describe(p), { type: "article", image, published: PUBLISHED, modified: MODIFIED });
}

export default async function CaseStudy({ params }: Params) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  const path = `/work/${p.slug}`;
  const seo = caseSeo[p.slug];
  const ld = graph(
    webPage(path, seo.title, describe(p), "WebPage", { mainEntity: { "@id": `${U}${path}#article` } }),
    {
      "@type": "Article",
      "@id": `${U}${path}#article`,
      headline: `${p.name} case study`,
      description: describe(p),
      url: `${U}${path}`,
      image: `${U}/og/${p.slug}.jpg`,
      datePublished: PUBLISHED,
      dateModified: MODIFIED,
      author: { "@id": ID.person },
      publisher: { "@id": ID.person },
      mainEntityOfPage: { "@id": `${U}${path}` },
      about: seo.services.map((s) => ({ "@type": "Service", name: serviceNames[s as keyof typeof serviceNames], url: `${U}/services/${s}` })),
      keywords: p.tags.join(", "),
      inLanguage: "en",
    },
    breadcrumbs([{ name: "Work", path: "/#work" }, { name: p.name, path }]),
  );
  return (
    <>
      <JsonLd data={ld} />
      <XCase slug={slug} />
      <Script src="/motion/x.js" strategy="afterInteractive" />
    </>
  );
}
