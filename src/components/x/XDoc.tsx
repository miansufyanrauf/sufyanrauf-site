import { bookingHref, projects, site } from "@/content";
import { JsonLd } from "@/components/JsonLd";
import type { Block, Faq, Section } from "@/seo/types";
import type { Crumb } from "@/seo/schema";
import { Arrow, Foot, Line, Mono, Nav } from "./XPage";

/*
 * The reading pages (about, services, industries, locations, guides) in the site's design:
 * a dark title chapter, a light reading chapter with a contents rail, dark questions, then the call.
 * Everything is server-rendered and visible without JavaScript: no reveal animations hide text here.
 */

const css = (o: Record<string, string | number>) => o as React.CSSProperties;

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60);

// [anchor](href) inside plain strings. External links open in a new tab.
export function Rich({ text }: { text: string }) {
  const out: React.ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const ext = /^https?:\/\//.test(m[2]);
    out.push(
      <a key={k++} href={m[2]} {...(ext ? { target: "_blank", rel: "noopener" } : {})}>
        {m[1]}
      </a>,
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.t) {
          case "p":
            return <p key={i}><Rich text={b.text} /></p>;
          case "h3":
            return <h3 key={i}><Rich text={b.text} /></h3>;
          case "ul":
            return <ul key={i}>{b.items.map((t) => <li key={t}><Rich text={t} /></li>)}</ul>;
          case "ol":
            return <ol key={i}>{b.items.map((t) => <li key={t}><Rich text={t} /></li>)}</ol>;
          case "note":
            return <aside key={i} className="x-doc-note"><Rich text={b.text} /></aside>;
          case "steps":
            return (
              <ol key={i} className="x-doc-steps">
                {b.items.map((s, n) => (
                  <li key={s.name}>
                    <span className="x-doc-step-n" aria-hidden="true">{String(n + 1).padStart(2, "0")}</span>
                    <div>
                      <h3>{s.name}</h3>
                      <p><Rich text={s.body} /></p>
                    </div>
                  </li>
                ))}
              </ol>
            );
          case "table":
            return (
              <div key={i} className="x-doc-table" role="region" aria-label={b.caption} tabIndex={0}>
                <table>
                  <caption>{b.caption}</caption>
                  <thead>
                    <tr>{b.head.map((h, j) => <th key={j} scope="col">{h || <span className="x-sr">Compared</span>}</th>)}</tr>
                  </thead>
                  <tbody>
                    {b.rows.map((r, n) => (
                      <tr key={n}>
                        {r.map((c, j) => (j === 0 ? <th key={j} scope="row"><Rich text={c} /></th> : <td key={j} data-label={b.head[j]}><Rich text={c} /></td>))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
        }
      })}
    </>
  );
}

export function Crumbs({ items }: { items: Crumb[] }) {
  const all = [{ name: "Home", path: "/" }, ...items];
  return (
    <nav className="x-crumbs" aria-label="Breadcrumb">
      <ol>
        {all.map((c, i) =>
          i === all.length - 1 ? (
            <li key={c.path} aria-current="page">{c.name}</li>
          ) : (
            <li key={c.path}><a href={c.path}>{c.name}</a></li>
          ),
        )}
      </ol>
    </nav>
  );
}

// Case study cards with the real result line from content.ts.
const niche: Record<string, string> = {
  "excelerate-you": "Coaching",
  "cabinets-liquidators": "Retail",
  "done-by-one": "SaaS",
  "monash-demolition": "Demolition",
  "forge-demolition": "Demolition",
  "smog-king": "Automotive education",
  "rouge-ink-ora-studios": "Beauty studio",
  "next-lvl-peptides": "E-commerce",
  "pro-elite-service": "Legal documents",
};
export function CaseCards({ slugs, title = "Case studies" }: { slugs: string[]; title?: string }) {
  const list = slugs.map((s) => projects.find((p) => p.slug === s)).filter((p): p is (typeof projects)[number] => !!p);
  if (!list.length) return null;
  return (
    <section className="x-doc-rel" aria-labelledby="x-doc-cases">
      <h2 id="x-doc-cases" className="x-doc-rel-h">{title}</h2>
      <ul className="x-doc-cases">
        {list.map((p) => (
          <li key={p.slug} style={css({ "--ac": p.accent })}>
            <a href={`/work/${p.slug}`}>
              <Mono className="x-dim">{niche[p.slug] ?? p.sector}{p.where ? ` · ${p.where}` : ""}{p.graydots ? " · With Graydots" : ""}</Mono>
              <span className="x-doc-case-n">{p.name} case study</span>
              <span className="x-doc-case-r">{p.result ? `${p.result.big} ${p.result.small}` : p.dek}</span>
              <Arrow />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function LinkGrid({ title, id, links }: { title: string; id: string; links: { href: string; label: string; note?: string }[] }) {
  return (
    <section className="x-doc-rel" aria-labelledby={id}>
      <h2 id={id} className="x-doc-rel-h">{title}</h2>
      <ul className="x-doc-links">
        {links.map((l) => (
          <li key={l.href}>
            <a href={l.href}>
              <span>{l.label}</span>
              {l.note && <em>{l.note}</em>}
              <Arrow />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function AuthorBox({ updated }: { updated?: string }) {
  return (
    <aside className="x-doc-author" aria-label="About the author">
      <img src="/x/me-480.webp" width={96} height={96} alt="Mian Sufyan Rauf" loading="lazy" decoding="async" />
      <div>
        <p className="x-doc-author-n">
          Written by <a href="/about" rel="author">Mian Sufyan Rauf</a>
        </p>
        <p>
          Lead generation and GoHighLevel CRM specialist in {site.city}. HubSpot Digital Marketing and Social Media Marketing certified, Upwork Rising Talent with 100% Job Success.
        </p>
        {updated && (
          <p className="x-mono x-dim">
            Last updated <time dateTime={updated}>{fmtDate(updated)}</time>
          </p>
        )}
      </div>
    </aside>
  );
}

export const fmtDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export function XDoc({
  crumbs,
  eyebrow,
  h1,
  lede,
  sections,
  faq,
  faqTitle = "Questions",
  meta,
  before,
  after,
  ld,
  book = "x_doc",
  photo,
  visual,
  intro,
  cta,
}: {
  crumbs: Crumb[];
  eyebrow: string;
  h1: string;
  lede: string;
  sections: Section[];
  faq?: Faq[];
  faqTitle?: string;
  meta?: React.ReactNode;
  before?: React.ReactNode;
  after?: React.ReactNode;
  ld: object;
  book?: string;
  photo?: React.ReactNode;
  /* a service's 3D object (public/motion/svc3d.js): in the hero, and small beside the contents */
  visual?: string;
  /* a short band between the hero and the reading chapter */
  intro?: React.ReactNode;
  /* replaces the hero's booking button, e.g. a jump to the page's own form */
  cta?: { label: string; href: string };
}) {
  const toc = sections.map((s) => ({ id: slugify(s.h2), h: s.h2 }));
  return (
    <div className="x x-doc">
      <JsonLd data={ld} />
      <Nav />
      <main id="main">
        <header className={`x-doc-hero x-dark${photo || visual ? " has-photo" : ""}${visual ? " has-3d" : ""}`}>
          <div className="x-doc-hero-in">
            <Crumbs items={crumbs} />
            <Mono className="x-doc-eyebrow">{eyebrow}</Mono>
            <h1 id="x-title" className="x-doc-h1">{h1}</h1>
            <p className="x-doc-lede"><Rich text={lede} /></p>
            {meta}
            <div className="x-doc-cta">
              {cta ? (
                <a href={cta.href} className="x-hero-btn" data-x-mag>
                  <span>{cta.label}</span>
                  <Arrow />
                </a>
              ) : (
                <a href={bookingHref} target="_blank" rel="noopener" data-book={book} className="x-hero-btn" data-x-mag>
                  <span>Book a free call</span>
                  <Arrow />
                </a>
              )}
              <Line href="/#work">See the case studies</Line>
            </div>
          </div>
          {photo}
          {visual && (
            <div className="x-svc3d" aria-hidden="true">
              <canvas data-svc3d={visual} data-svc3d-theme="dark" />
            </div>
          )}
        </header>
        {intro}

        <div className="x-doc-body x-light">
          {toc.length > 2 && (
            <nav className="x-doc-toc" aria-label="On this page">
              <p className="x-mono">On this page</p>
              <ol>
                {toc.map((t) => <li key={t.id}><a href={`#${t.id}`}>{t.h}</a></li>)}
                {faq && faq.length > 0 && <li><a href="#faq">{faqTitle}</a></li>}
              </ol>
              {visual && <canvas className="x-svc3d-mini" data-svc3d={visual} data-svc3d-theme="light" data-svc3d-scroll aria-hidden="true" />}
            </nav>
          )}
          <article className="x-doc-article">
            {before}
            {sections.map((s, i) => (
              <section key={i} aria-labelledby={toc[i].id}>
                <h2 id={toc[i].id}>{s.h2}</h2>
                <Blocks blocks={s.blocks} />
              </section>
            ))}
            {after}
          </article>
        </div>

        {faq && faq.length > 0 && (
          <section id="faq" className="x-faq x-dark" aria-labelledby="x-faq-title">
            <div className="x-faq-head">
              <h2 id="x-faq-title" className="x-doc-h2">{faqTitle}</h2>
              <p className="x-lede x-dim">Anything else, ask me on the call.</p>
            </div>
            <div className="x-faq-list">
              {faq.map((f) => (
                <details key={f.q} className="x-qa">
                  <summary><span>{f.q}</span><i aria-hidden="true" /></summary>
                  <div className="x-qa-a"><p><Rich text={f.a} /></p></div>
                </details>
              ))}
            </div>
          </section>
        )}

        <section className="x-cs-cta x-dark x-doc-end" aria-labelledby="x-doc-end">
          <h2 id="x-doc-end" className="x-ct-title">Want this for <em className="x-it">your</em> business?</h2>
          <p className="x-lede x-dim">Start with a free 15-minute call. I&apos;ll look at your ads, site and follow-up and show you where enquiries are slipping away. You keep the plan either way.</p>
          <div className="x-cs-cta-row">
            <a href={bookingHref} target="_blank" rel="noopener" data-book={`${book}_end`} className="x-hero-btn" data-x-mag>
              <span>Book a free call</span>
              <Arrow />
            </a>
            <Line href="/about">More about me</Line>
          </div>
        </section>
      </main>
      <Foot />
    </div>
  );
}
