import { site, projects } from "@/content";
import { JsonLd } from "@/components/JsonLd";
import { HalftoneDefs } from "@/components/issue/Bits";
import { Cover } from "@/components/issue/Cover";
import { Contents } from "@/components/issue/Contents";
import { Feature } from "@/components/issue/Feature";
import { Comic } from "@/components/issue/Comic";
import { Brands } from "@/components/issue/Brands";
import { Gallery } from "@/components/issue/Gallery";
import { Videos } from "@/components/issue/Videos";
import { WorkIndex } from "@/components/issue/WorkIndex";
import { Worksheet } from "@/components/issue/Worksheet";
import { Classifieds } from "@/components/issue/Classifieds";
import { Editor } from "@/components/issue/Editor";
import { Ask } from "@/components/issue/Ask";
import { BackCover } from "@/components/issue/BackCover";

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
      <HalftoneDefs />
      <Cover />
      <Brands />
      <Contents />
      <Feature />
      <Comic />
      <WorkIndex />
      <Gallery />
      <Worksheet />
      <Classifieds />
      <Videos />
      <Editor />
      <Ask />
      <BackCover />
    </main>
  );
}
