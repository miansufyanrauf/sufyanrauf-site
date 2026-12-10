import Script from "next/script";
import { industries } from "@/seo/content";
import { XIndex } from "@/components/x/XIndex";
import { pageMeta } from "@/seo/meta";
import { U, breadcrumbs, graph, webPage } from "@/seo/schema";

const path = "/industries";
const title = "Industries I Build Lead Systems For | Mian Sufyan Rauf";
const description = "Lead systems and GoHighLevel CRM for coaching, SaaS, e-commerce, construction, local services, real estate, solar, professional services and finance.";
export const metadata = pageMeta(path, title, description);

export default function Industries() {
  const crumbs = [{ name: "Industries", path }];
  const ld = graph(
    webPage(path, title, description, "CollectionPage"),
    { "@type": "ItemList", "@id": `${U}${path}#list`, itemListElement: industries.map((s, i) => ({ "@type": "ListItem", position: i + 1, url: `${U}/industries/${s.slug}`, name: s.name })) },
    breadcrumbs(crumbs),
  );
  return (
    <>
      <XIndex
        crumbs={crumbs}
        eyebrow="Industries"
        h1="Lead systems for nine kinds of business"
        lede="The path is always the same: get found, capture the enquiry, follow up straight away, measure what turns into money. What changes is how your buyers search, what they need to see before they enquire and how fast they expect a reply. Here's how I build it for each."
        items={industries.map((s) => ({ href: `/industries/${s.slug}`, title: s.name, text: s.short }))}
        ld={ld}
      />
      <Script src="/motion/x.js" strategy="afterInteractive" />
    </>
  );
}
