import type { Metadata } from "next";
import Script from "next/script";
import { notFound } from "next/navigation";
import { projects, site } from "@/content";
import { JsonLd } from "@/components/JsonLd";
import { XCase } from "@/components/x/XCase";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  const what = p.tags.slice(0, 3).join(", ");
  const title = `${p.name} case study: ${what}`;
  const description = (p.result ? `${p.result.big} ${p.result.small}. ${p.summary}` : p.summary).slice(0, 300);
  const image = { url: `/og/${p.slug}.jpg`, width: 1200, height: 630, alt: `${p.name} case study by ${site.name}` };
  return {
    title,
    description,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { title: `${title} | ${site.name}`, description, url: `${site.url}/work/${p.slug}`, type: "article", siteName: site.name, images: [image] },
    twitter: { card: "summary_large_image", title: `${title} | ${site.name}`, description, images: [image.url] },
  };
}

export default async function CaseStudy({ params }: Params) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  const ld = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: `${p.name} case study`,
    url: `${site.url}/work/${p.slug}`,
    description: p.summary,
    image: `${site.url}/og/${p.slug}.jpg`,
    author: { "@id": `${site.url}/#person` },
    keywords: p.tags.join(", "),
  };
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Work", item: `${site.url}/#work` },
      { "@type": "ListItem", position: 3, name: p.name, item: `${site.url}/work/${p.slug}` },
    ],
  };
  return (
    <>
      <JsonLd data={[ld, crumbs]} />
      <XCase slug={slug} />
      <Script src="/motion/x.js" strategy="afterInteractive" />
    </>
  );
}
