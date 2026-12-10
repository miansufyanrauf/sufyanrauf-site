import { bookingHref, projects, type Project } from "@/content";
import { Arrow, Foot, Line, Mono, Nav } from "./XPage";
import { caseSeo } from "@/seo/cases";
import { countryNames, serviceNames } from "@/seo/routes";
import { industries } from "@/seo/content";

/*
 * A case study in the new design. Same chapters as the homepage: dark title, light results,
 * dark system, light next step. Every number comes from content.ts.
 */

const css = (o: Record<string, string | number>) => o as React.CSSProperties;

// The niche each client sells in, shown as the chip under the name.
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

function Wipe({ to }: { to: "light" | "dark" }) {
  return (
    <div className={`x-wipe x-wipe-${to}`} data-x-wipe aria-hidden="true">
      {Array.from({ length: 9 }, (_, i) => <i key={i} style={css({ "--i": i })} />)}
    </div>
  );
}

function Media({ p }: { p: Project }) {
  // Desktop and phone screenshots of the client's live site, on a transparent background.
  if (p.shot?.caption) {
    return (
      <figure className="x-cs-mock" style={css({ "--ac": p.accent })}>
        <img src={p.shot.src} width={p.shot.w} height={p.shot.h} alt={p.shot.alt} fetchPriority="high" decoding="async" />
        <figcaption className="x-mono">{p.shot.caption}</figcaption>
      </figure>
    );
  }
  if (p.shot) {
    return (
      <div className="x-cs-stage x-wm-browser" style={css({ "--ac": p.accent })}>
        {p.shot.frame ? (
          <span className="x-bw">
            <span className="x-bw-bar"><i /><i /><i /><em>{p.name}</em></span>
            <img src={p.shot.src} width={p.shot.w} height={p.shot.h} alt={p.shot.alt} decoding="async" />
          </span>
        ) : (
          <img className="x-cs-photo" src={p.shot.src} width={p.shot.w} height={p.shot.h} alt={p.shot.alt} decoding="async" />
        )}
      </div>
    );
  }
  return null;
}

export function XCase({ slug }: { slug: string }) {
  const i = projects.findIndex((x) => x.slug === slug);
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  const seo = caseSeo[p.slug];
  const stats = p.stats ?? (p.result ? [{ n: p.result.big, t: p.result.small }] : []);
  const words = p.name.split(" ");
  const lead = p.problem ? { k: "The problem", v: p.problem } : p.result ? { k: "The outcome", v: `${p.result.big} ${p.result.small}.` } : { k: "The job", v: `${p.dek}.` };
  const facts = [
    ["Niche", niche[p.slug] ?? p.sector ?? "Business"],
    ["Market", p.where ?? "International"],
    ["Delivered", p.graydots ? "With the Graydots team" : "Directly by me"],
    ["Case", `${String(i + 1).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")}`],
  ];

  return (
    <div className="x x-case">
      <Nav />
      <main id="main">
        {/* Title */}
        <section className="x-cs-hero x-dark" aria-labelledby="x-title">
          <div className="x-cs-top">
            <a href="/#work" className="x-cs-back"><Arrow /> All work</a>
            <Mono className="x-note-niche x-cs-niche">{niche[p.slug] ?? p.sector}</Mono>
          </div>
          <h1 id="x-title" className="x-cs-h1" data-x-split>
            {words.slice(0, -1).join(" ")}{words.length > 1 ? " " : ""}<em className="x-it">{words[words.length - 1]}</em>
          </h1>
          <div className="x-cs-intro">
            <dl className="x-cs-facts">
              {facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
            <p className="x-cs-sum">{p.summary}</p>
          </div>
          {p.shot && <div className="x-cs-media" data-x-reveal-img><Media p={p} /></div>}
        </section>

        {/* Results */}
        <Wipe to="light" />
        <section className="x-cs-res x-light" aria-labelledby="x-cs-res">
          <Mono className="x-dim">The result</Mono>
          <h2 id="x-cs-res" className="x-sr">Results</h2>
          {stats.length > 0 ? (
            <ul className="x-cs-stats" data-x-cards>
              {stats.map((s, k) => (
                <li key={s.t} style={css({ "--i": k, "--ac": p.accent })}>
                  <b data-count>{s.n}</b>
                  <span>{s.t}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="x-cs-nores">No headline number on this one. The win was a system that runs cleanly, every day.</p>
          )}
          <div className="x-cs-did">
            <div className="x-cs-lead">
              <Mono className="x-dim">{lead.k}</Mono>
              <p>{lead.v}</p>
            </div>
            <div>
              <Mono className="x-dim">What I did</Mono>
              <ol className="x-cs-list" data-x-cards>
                {p.work.map((w, k) => (
                  <li key={w} style={css({ "--i": k })}><span>{String(k + 1).padStart(2, "0")}</span>{w}</li>
                ))}
              </ol>
            </div>
          </div>
          {p.proof && (
            <figure className="x-cs-proof">
              <img src={p.proof.src} width={p.proof.w} height={p.proof.h} alt={p.proof.alt} loading="lazy" decoding="async" />
              <figcaption className="x-mono">{p.proof.caption}</figcaption>
            </figure>
          )}
        </section>

        {/* The system */}
        <Wipe to="dark" />
        <section className="x-cs-sys x-dark" aria-labelledby="x-cs-sys">
          <Mono className="x-dim">How it fits together</Mono>
          <h2 id="x-cs-sys" className="x-h2" data-x-split>The <em className="x-it">system.</em></h2>
          {p.before && (
            <ol className="x-cs-flow is-before" aria-label="Before">
              <li className="x-cs-flow-k">Before</li>
              {p.before.map((f) => <li key={f.label} className={f.bad ? "is-bad" : ""}>{f.label}</li>)}
            </ol>
          )}
          <ol className="x-cs-flow" aria-label="After">
            <li className="x-cs-flow-k">{p.before ? "After" : "Built"}</li>
            {p.after.map((f, k) => <li key={f.label} style={css({ "--i": k })}>{f.label}</li>)}
            <i className="x-cs-flow-dot" aria-hidden="true" />
          </ol>
          <ul className="x-cs-tags" aria-label="Tools and skills">
            {p.tags.map((t) => <li key={t}>{t}</li>)}
          </ul>
          {seo && (
            <nav className="x-cs-links" aria-label="Related pages">
              <div>
                <Mono className="x-dim">Services used</Mono>
                <ul>{seo.services.map((s) => <li key={s}><a href={`/services/${s}`}>{serviceNames[s as keyof typeof serviceNames]}</a></li>)}</ul>
              </div>
              <div>
                <Mono className="x-dim">Industry</Mono>
                <ul><li><a href={`/industries/${seo.industry}`}>{industries.find((x) => x.slug === seo.industry)?.name}</a></li></ul>
              </div>
              {seo.country && (
                <div>
                  <Mono className="x-dim">Where</Mono>
                  <ul>
                    <li><a href={`/locations/${seo.country}`}>{countryNames[seo.country as keyof typeof countryNames]}</a></li>
                    {seo.city && <li><a href={`/locations/${seo.country}/${seo.city}`}>{seo.city[0].toUpperCase() + seo.city.slice(1)}</a></li>}
                  </ul>
                </div>
              )}
            </nav>
          )}
        </section>

        {/* Next step */}
        <section className="x-cs-cta x-dark" aria-labelledby="x-cs-cta">
          <h2 id="x-cs-cta" className="x-ct-title" data-x-split>Want this for <em className="x-it">your</em> business?</h2>
          <p className="x-lede x-dim">Start with a free lead-leak audit, website mockup, CRM review or automation plan. You keep it either way.</p>
          <div className="x-cs-cta-row">
            <a href={bookingHref} target="_blank" rel="noopener" data-book="x_case" className="x-hero-btn" data-x-mag><span>Book a free call</span><Arrow /></a>
            <Line href="/#contact">See the free starting points</Line>
          </div>
        </section>

        <a href={`/work/${next.slug}`} className="x-cs-next x-dark" data-x-cursor="Next">
          <Mono className="x-dim">Next case · {niche[next.slug] ?? next.sector}</Mono>
          <span className="x-cs-next-n">{next.name} <Arrow /></span>
          {next.result && <span className="x-cs-next-r">{next.result.big} {next.result.small}</span>}
        </a>
      </main>
      <Foot />
    </div>
  );
}
