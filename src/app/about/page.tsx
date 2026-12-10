import Script from "next/script";
import { about } from "@/seo/content/about";
import { XDoc } from "@/components/x/XDoc";
import { Mono } from "@/components/x/XPage";
import { pageMeta } from "@/seo/meta";
import { ID, U, breadcrumbs, faqPage, graph, webPage } from "@/seo/schema";

const path = "/about";
export const metadata = pageMeta(path, about.title, about.description, { type: "profile" });

export default function About() {
  const crumbs = [{ name: "About", path }];
  const ld = graph(
    webPage(path, about.title, about.description, "ProfilePage", {
      mainEntity: { "@id": ID.person },
      about: { "@id": ID.person },
      primaryImageOfPage: { "@type": "ImageObject", url: `${U}/images/me.jpg`, width: 900, height: 900 },
      dateModified: "2026-12-10",
    }),
    faqPage(path, about.faq),
    breadcrumbs(crumbs),
  );
  const photo = (
    <figure className="x-doc-photo">
      <img src="/x/me-900.webp" width={900} height={900} alt="Mian Sufyan Rauf" fetchPriority="high" decoding="async" />
      <figcaption><Mono>Mian Sufyan Rauf</Mono><Mono>Islamabad, Pakistan</Mono></figcaption>
    </figure>
  );
  return (
    <>
      <XDoc crumbs={crumbs} eyebrow={about.eyebrow} h1={about.h1} lede={about.lede} sections={about.sections} faq={about.faq} faqTitle="About me: questions" ld={ld} book="x_about" photo={photo} />
      <Script src="/motion/x.js" strategy="afterInteractive" />
    </>
  );
}
