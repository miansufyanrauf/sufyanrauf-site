import type { Metadata } from "next";
import { services } from "@/seo/content";
import { Arrow, Foot, Mono, Nav } from "@/components/x/XPage";

export const metadata: Metadata = { title: { absolute: "Page not found | Mian Sufyan Rauf" }, robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <div className="x x-doc">
      <Nav />
      <main id="main">
        <header className="x-doc-hero x-dark">
          <div className="x-doc-hero-in">
            <Mono className="x-doc-eyebrow">404 · Page not found</Mono>
            <h1 id="x-title" className="x-doc-h1">This page leaked. The rest of the site didn&apos;t.</h1>
            <p className="x-doc-lede">The link may be old or mistyped. Try one of these instead, or go back to the <a href="/">home page</a>.</p>
          </div>
        </header>
        <div className="x-doc-body x-light x-doc-body-wide">
          <div className="x-doc-article x-doc-article-wide">
            <ul className="x-idx">
              {services.map((s) => (
                <li key={s.slug}><a href={`/services/${s.slug}`}><b>{s.name}</b><span>{s.short}</span><Arrow /></a></li>
              ))}
              <li><a href="/guides"><b>Guides</b><span>Straight answers on leads, ads and GoHighLevel.</span><Arrow /></a></li>
              <li><a href="/about"><b>About Mian Sufyan Rauf</b><span>Who you&apos;d work with.</span><Arrow /></a></li>
            </ul>
          </div>
        </div>
      </main>
      <Foot />
    </div>
  );
}
