import { site, projects } from "@/content";
import { JsonLd } from "@/components/JsonLd";
import { Hero } from "@/components/sections/Hero";
import { Proof } from "@/components/sections/Proof";
import { LeadStory } from "@/components/sections/LeadStory";
import { Work } from "@/components/sections/Work";
import { Services } from "@/components/sections/Services";
import { Calculator } from "@/components/sections/Calculator";
import { About } from "@/components/sections/About";
import { Process } from "@/components/sections/Process";
import { Faq } from "@/components/sections/Faq";
import { Cta } from "@/components/sections/Cta";

const itemList = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: `Projects by ${site.name}`,
  itemListElement: projects.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    url: `${site.url}/work/${p.slug}`,
    name: p.name,
  })),
};

export default function Home() {
  return (
    <main id="main">
      <JsonLd data={[itemList]} />
      <Hero />
      <Proof />
      <LeadStory />
      <Work />
      <Services />
      <Calculator />
      <About />
      <Process />
      <Faq />
      <Cta />
    </main>
  );
}
