import Script from "next/script";
import { faq, projects, site } from "@/content";
import { JsonLd } from "@/components/JsonLd";
import { XPage, faqX } from "@/components/x/XPage";
import { pageMeta } from "@/seo/meta";
import { ID, U, faqPage, graph } from "@/seo/schema";

export const metadata = pageMeta("/", site.title, site.description);

const ld = graph(
  {
    "@type": ["WebPage", "AboutPage"],
    "@id": `${U}/#webpage`,
    url: U,
    name: site.title,
    description: site.description,
    inLanguage: "en",
    isPartOf: { "@id": ID.website },
    about: { "@id": ID.person },
    mainEntity: { "@id": ID.business },
    primaryImageOfPage: { "@type": "ImageObject", url: `${U}/og/home-bw.jpg`, width: 1200, height: 630 },
  },
  {
    "@type": "ItemList",
    "@id": `${U}/#work`,
    name: `Case studies by ${site.fullName}`,
    itemListElement: projects.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${U}/work/${p.slug}`, name: p.name })),
  },
  faqPage("/", faqX.length ? faqX : faq),
);

export default function Home() {
  return (
    <>
      <JsonLd data={ld} />
      <XPage />
      <Script src="/motion/x.js" strategy="afterInteractive" />
    </>
  );
}
