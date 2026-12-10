import { JsonLd } from "@/components/JsonLd";
import type { Crumb } from "@/seo/schema";
import { Arrow, Foot, Mono, Nav } from "./XPage";
import { Crumbs, Rich } from "./XDoc";
import { bookingHref } from "@/content";

// Hub pages (/services, /industries, /locations, /guides): a short intro and one big list of links.
export function XIndex({ crumbs, eyebrow, h1, lede, items, ld, extra }: { crumbs: Crumb[]; eyebrow: string; h1: string; lede: string; items: { href: string; title: string; text: string }[]; ld: object; extra?: React.ReactNode }) {
  return (
    <div className="x x-doc">
      <JsonLd data={ld} />
      <Nav />
      <main id="main">
        <header className="x-doc-hero x-dark">
          <div className="x-doc-hero-in">
            <Crumbs items={crumbs} />
            <Mono className="x-doc-eyebrow">{eyebrow}</Mono>
            <h1 id="x-title" className="x-doc-h1">{h1}</h1>
            <p className="x-doc-lede"><Rich text={lede} /></p>
            <div className="x-doc-cta">
              <a href={bookingHref} target="_blank" rel="noopener" data-book="x_index" className="x-hero-btn" data-x-mag><span>Book a free call</span><Arrow /></a>
            </div>
          </div>
        </header>
        <div className="x-doc-body x-light x-doc-body-wide">
          <div className="x-doc-article x-doc-article-wide">
            <ul className="x-idx">
              {items.map((i) => (
                <li key={i.href}>
                  <a href={i.href}>
                    <b>{i.title}</b>
                    <span>{i.text}</span>
                    <Arrow />
                  </a>
                </li>
              ))}
            </ul>
            {extra}
          </div>
        </div>
      </main>
      <Foot />
    </div>
  );
}
