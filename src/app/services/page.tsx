import Script from "next/script";
import { services } from "@/seo/content";
import { XIndex } from "@/components/x/XIndex";
import { pageMeta } from "@/seo/meta";
import { servicePrices } from "@/seo/pricing";
import { ID, U, breadcrumbs, graph, webPage } from "@/seo/schema";

const path = "/services";
const title = "Lead Generation Services | Mian Sufyan Rauf";
const description = "Google Ads, Meta Ads, GoHighLevel CRM, automation, AI agents, websites, lead generation and consulting by Mian Sufyan Rauf, one system that books calls.";
export const metadata = pageMeta(path, title, description);

export default function Services() {
  const crumbs = [{ name: "Services", path }];
  const ld = graph(
    webPage(path, title, description, "CollectionPage", { about: { "@id": ID.business } }),
    {
      "@type": "ItemList",
      "@id": `${U}${path}#list`,
      itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, url: `${U}/services/${s.slug}`, name: s.name })),
    },
    breadcrumbs(crumbs),
  );
  return (
    <>
      <XIndex
        crumbs={crumbs}
        eyebrow="Services"
        h1="Lead generation services: ads, websites, CRM and follow-up"
        lede="Eight services, one system. Each one works on its own, but they work best joined up: the ads bring the visitor, the page turns them into an enquiry, the CRM catches it and the automations reply in seconds. The full system (website, CRM, missed-call text-back and Google Ads setup) is $497. Not sure where to start? The [lead-leak audit guide](/guides/lead-leak-audit) explains what I check first."
        items={services.map((s) => ({ href: `/services/${s.slug}`, title: s.name, text: servicePrices[s.slug] ? `${s.short} From $${servicePrices[s.slug].from}.` : s.short }))}
        ld={ld}
      />
      <Script src="/motion/x.js" strategy="afterInteractive" />
    </>
  );
}
