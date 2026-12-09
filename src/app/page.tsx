import Script from "next/script";
import { faq, projects, site } from "@/content";
import { JsonLd } from "@/components/JsonLd";
import { XPage } from "@/components/x/XPage";

const itemList = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: `Projects by ${site.name}`,
  itemListElement: projects.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${site.url}/work/${p.slug}`, name: p.name })),
};
const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function Home() {
  return (
    <>
      <JsonLd data={[itemList, faqLd]} />
      <XPage />
      <Script src="/motion/x.js" strategy="afterInteractive" />
    </>
  );
}
