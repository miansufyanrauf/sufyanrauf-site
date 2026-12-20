import type { Metadata } from "next";
import Script from "next/script";
import { notFound } from "next/navigation";
import { guides, services } from "@/seo/content";
import { AuthorBox, XDoc, fmtDate } from "@/components/x/XDoc";
import { GuideRelated } from "@/seo/related";
import { PriceList } from "@/components/x/SvcFlow";
import { pageMeta } from "@/seo/meta";
import { ID, U, breadcrumbs, faqPage, graph, webPage } from "@/seo/schema";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => guides.map((s) => ({ slug: s.slug }));

// The date each guide first went live. "updated" in the content is the last edit.
const PUBLISHED = "2026-12-10";

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug: key } = await params;
  const g = guides.find((x) => x.slug === key);
  return g ? pageMeta(`/guides/${g.slug}`, g.title, g.description, { type: "article", published: g.published ?? PUBLISHED, modified: g.updated }) : {};
}

export default async function GuidePage({ params }: P) {
  const { slug: key } = await params;
  const g = guides.find((x) => x.slug === key);
  if (!g) notFound();
  const path = `/guides/${g.slug}`;
  const crumbs = [{ name: "Guides", path: "/guides" }, { name: g.name, path }];
  const words = [g.lede, ...g.sections.flatMap((s) => [s.h2, ...s.blocks.map((b) => JSON.stringify(b))]), ...g.faq.flatMap((f) => [f.q, f.a])].join(" ").split(/\s+/).length;
  const ld = graph(
    webPage(path, g.title, g.description, "WebPage", { mainEntity: { "@id": `${U}${path}#article` } }),
    {
      "@type": "Article",
      "@id": `${U}${path}#article`,
      headline: g.h1.length > 110 ? g.name : g.h1,
      description: g.description,
      url: `${U}${path}`,
      mainEntityOfPage: { "@id": `${U}${path}#webpage` },
      image: `${U}/og/home-bw.jpg`,
      datePublished: g.published ?? PUBLISHED,
      dateModified: g.updated,
      author: { "@id": ID.person },
      publisher: { "@id": ID.person },
      inLanguage: "en",
      wordCount: words,
      about: g.services.map((s) => ({ "@id": `${U}/services/${s}#service`, "@type": "Service", name: services.find((x) => x.slug === s)?.name })),
    },
    faqPage(path, g.faq),
    breadcrumbs(crumbs),
  );
  const meta = (
    <p className="x-doc-meta x-mono">
      <span>By <a href="/about" rel="author">Mian Sufyan Rauf</a></span>
      <span>Last updated <time dateTime={g.updated}>{fmtDate(g.updated)}</time></span>
      <span>{g.readMinutes} min read</span>
    </p>
  );
  return (
    <>
      <XDoc
        crumbs={crumbs}
        eyebrow={g.eyebrow}
        h1={g.h1}
        lede={g.lede}
        sections={g.sections}
        faq={g.faq}
        faqTitle="Quick answers"
        meta={meta}
        ld={ld}
        book={`x_guide_${g.slug}`}
        after={
          <>
            <PriceList />
            <AuthorBox updated={g.updated} />
            <GuideRelated slug={g.slug} svcs={g.services} />
          </>
        }
      />
      <Script src="/motion/x.js" strategy="afterInteractive" />
    </>
  );
}
