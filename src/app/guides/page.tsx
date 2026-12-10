import Script from "next/script";
import { guides } from "@/seo/content";
import { XIndex } from "@/components/x/XIndex";
import { fmtDate } from "@/components/x/XDoc";
import { pageMeta } from "@/seo/meta";
import { ID, U, breadcrumbs, graph, webPage } from "@/seo/schema";

const path = "/guides";
const title = "Lead Generation & GoHighLevel Guides | Mian Sufyan Rauf";
const description = "Plain-English guides on GoHighLevel setup cost, Google vs Meta Ads, lead follow-up, lead-leak audits and missed-call text-back, by Mian Sufyan Rauf.";
export const metadata = pageMeta(path, title, description);

export default function Guides() {
  const crumbs = [{ name: "Guides", path }];
  const ld = graph(
    webPage(path, title, description, "CollectionPage", { author: { "@id": ID.person } }),
    { "@type": "ItemList", "@id": `${U}${path}#list`, itemListElement: guides.map((g, i) => ({ "@type": "ListItem", position: i + 1, url: `${U}/guides/${g.slug}`, name: g.h1 })) },
    breadcrumbs(crumbs),
  );
  return (
    <>
      <XIndex
        crumbs={crumbs}
        eyebrow="Guides"
        h1="Guides: straight answers on leads, ads and GoHighLevel"
        lede="Written from the work I do every week. Each guide answers the question in the first two sentences, then shows the detail."
        items={guides.map((g) => ({ href: `/guides/${g.slug}`, title: g.h1, text: `${g.description} Updated ${fmtDate(g.updated)} · ${g.readMinutes} min read.` }))}
        ld={ld}
      />
      <Script src="/motion/x.js" strategy="afterInteractive" />
    </>
  );
}
