import Script from "next/script";
import { cities, countries } from "@/seo/content";
import { XIndex } from "@/components/x/XIndex";
import { pageMeta } from "@/seo/meta";
import { U, breadcrumbs, graph, webPage } from "@/seo/schema";

const path = "/locations";
const title = "Countries I Work With | Mian Sufyan Rauf";
const description = "Mian Sufyan Rauf works from Islamabad with businesses in the US, Canada, the UK, Australia, the Netherlands, the UAE and Pakistan. Time zones and invoicing.";
export const metadata = pageMeta(path, title, description);

export default function Locations() {
  const crumbs = [{ name: "Locations", path }];
  const all = [...countries.map((c) => ({ href: `/locations/${c.slug}`, title: c.name, text: c.short })), ...cities.map((c) => ({ href: `/locations/${c.parent}/${c.slug}`, title: `${c.name}, Australia`, text: c.short }))];
  const ld = graph(
    webPage(path, title, description, "CollectionPage"),
    { "@type": "ItemList", "@id": `${U}${path}#list`, itemListElement: all.map((s, i) => ({ "@type": "ListItem", position: i + 1, url: `${U}${s.href}`, name: s.title })) },
    breadcrumbs(crumbs),
  );
  return (
    <>
      <XIndex
        crumbs={crumbs}
        eyebrow="Locations"
        h1="Seven countries, one time zone: working with me from abroad"
        lede="I work from Islamabad, Pakistan (UTC+5) with businesses in seven countries. Each page covers the time difference, how invoicing works there and the case studies that fit that market."
        items={all}
        ld={ld}
      />
      <Script src="/motion/x.js" strategy="afterInteractive" />
    </>
  );
}
