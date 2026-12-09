import { site, projects } from "@/content";
import { JsonLd } from "@/components/JsonLd";
import { Hero } from "@/components/v2/Hero";
import { Proof } from "@/components/v2/Proof";
import { Machine } from "@/components/v2/Machine";
import { Work } from "@/components/v2/Work";
import { Builds } from "@/components/v2/Builds";
import { Services } from "@/components/v2/Services";
import { Statement } from "@/components/v2/Statement";
import { About } from "@/components/v2/About";
import { Process } from "@/components/v2/Process";
import { Voices } from "@/components/v2/Voices";
import { Faq } from "@/components/v2/Faq";
import { Contact } from "@/components/v2/Contact";

const itemList = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: `Projects by ${site.name}`,
  itemListElement: projects.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${site.url}/work/${p.slug}`, name: p.name })),
};

export default function Home() {
  return (
    <main id="main">
      <JsonLd data={[itemList]} />
      <canvas data-machine-canvas aria-hidden="true" className="pointer-events-none fixed inset-0 -z-[1] h-full w-full opacity-0 transition-opacity duration-500" />
      <Hero />
      <Machine />
      <Proof />
      <Work />
      <Builds />
      <Services />
      <Statement />
      <About />
      <Process />
      <Voices />
      <Faq />
      <Contact />
    </main>
  );
}
