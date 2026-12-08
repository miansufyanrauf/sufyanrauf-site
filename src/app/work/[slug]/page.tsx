import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { bookingHref, offer, projects, site } from "@/content";
import { JsonLd } from "@/components/JsonLd";
import { Magnetic } from "@/components/motion/Magnetic";
import { Shot } from "@/components/v2/Shot";
import { SystemVisual } from "@/components/v2/SystemVisual";
import { Words } from "@/components/v2/Words";
import Image from "next/image";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  const what = p.tags.slice(0, 3).join(", ");
  const title = `${p.name} case study: ${what}`;
  const description = p.result ? `${p.summary} Result: ${p.result.big} ${p.result.small}.` : p.summary;
  return {
    title,
    description,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { title: `${title} | ${site.name}`, description, url: `${site.url}/work/${p.slug}`, type: "article" },
    twitter: { title: `${title} | ${site.name}`, description },
  };
}

export default async function CaseStudy({ params }: Params) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  const facts = [
    { k: "Client", v: p.name },
    p.sector ? { k: "Industry", v: p.sector } : { k: "Scope", v: p.tags.slice(0, 2).join(", ") },
    { k: "Market", v: p.where ?? "International" },
    { k: "Delivered", v: p.graydots ? "With Graydots" : "Directly by me" },
  ];
  const stats = p.stats ?? (p.result ? [{ n: p.result.big, t: p.result.small }] : []);
  const words = p.name.split(" ");
  // Left column of the brief: the problem if there was one, else the outcome, else the job in one line.
  const lead = p.problem
    ? { k: "The problem", v: p.problem }
    : p.result
      ? { k: "The outcome", v: `${p.result.big} ${p.result.small}.` }
      : { k: "The job", v: `${p.dek}.` };

  const ld = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: `${p.name} case study`,
    url: `${site.url}/work/${p.slug}`,
    description: p.summary,
    author: { "@id": `${site.url}/#person` },
    keywords: p.tags.join(", "),
  };
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Work", item: `${site.url}/#work` },
      { "@type": "ListItem", position: 3, name: p.name, item: `${site.url}/work/${p.slug}` },
    ],
  };

  return (
    <main id="main">
      <JsonLd data={[ld, crumbs]} />
      <article>
        {/* Title */}
        <header className="relative overflow-hidden pb-[clamp(56px,8vw,120px)] pt-[clamp(120px,14vw,200px)]">
          <div className="pointer-events-none absolute -right-[10vw] -top-[10vw] h-[50vw] w-[50vw] rounded-full opacity-20 blur-[120px]" style={{ background: p.accent }} aria-hidden="true" />
          <div className="wrap relative">
            <div className="hero-in flex flex-wrap items-center justify-between gap-4 text-[15px] text-dim">
              <Link href="/#work" className="link">← All work</Link>
              <span className="tabular-nums">Case {String(i + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>
            </div>
            <h1 id="cs-title" className="display mt-[clamp(40px,6vw,90px)] text-[clamp(56px,11vw,190px)] leading-[0.9]">
              {words.map((w, k) => (
                <span key={k} className="hl mr-[0.22em] inline-block last:mr-0"><span style={{ "--i": k } as React.CSSProperties}>{w}</span></span>
              ))}
            </h1>
            <div className="mt-[clamp(40px,5vw,72px)] grid gap-10 border-t border-line pt-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
              <dl className="hero-in grid grid-cols-2 gap-x-6 gap-y-6 [--d:200ms]">
                {facts.map((f) => (
                  <div key={f.k}>
                    <dt className="text-[13px] uppercase tracking-[.14em] text-dim">{f.k}</dt>
                    <dd className="mt-2 text-[17px] font-medium">{f.v}</dd>
                  </div>
                ))}
              </dl>
              <p className="hero-in lede [--d:320ms]">{p.summary}</p>
            </div>
          </div>
        </header>

        {/* The work, big */}
        <div className="wrap relative pb-[clamp(70px,9vw,140px)]">
          <div className="absolute inset-x-[15%] inset-y-[10%] rounded-full opacity-30 blur-[110px]" style={{ background: p.accent }} aria-hidden="true" />
          {p.shot ? (
            <div data-img className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[14px]" style={{ maxWidth: Math.min(1240, p.shot.w) }}><Shot shot={p.shot} sizes="(min-width: 1300px) 1240px, 94vw" /></div>
          ) : (
            <div className="fade relative mx-auto max-w-[1240px]"><SystemVisual p={p} /></div>
          )}
        </div>

        {/* Results */}
        {stats.length > 0 && (
          <section className="border-y border-line" aria-labelledby="res">
            <h2 id="res" className="sr-only">Results</h2>
            <ul className={`wrap grid ${stats.length > 1 ? "grid-cols-2" : ""} ${stats.length === 3 ? "lg:grid-cols-3" : stats.length === 4 ? "lg:grid-cols-4" : ""}`}>
              {stats.map((x, k) => (
                <li key={x.t} className={`fade border-line py-[clamp(32px,5vw,72px)] pr-4 ${k % 2 ? "border-l pl-5 md:pl-10" : ""} ${k > 1 ? "border-t lg:border-t-0 lg:border-l lg:pl-10" : ""}`} style={{ "--d": `${k * 110}ms` } as React.CSSProperties}>
                  <p className="display text-[clamp(64px,9vw,170px)] tabular-nums" style={{ color: k === 0 ? p.accent : undefined }}><span data-count>{x.n}</span></p>
                  <p className="mt-3 max-w-[24ch] text-[clamp(16px,1.4vw,20px)] font-medium leading-snug">{x.t}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Brief and work: the heading stays put while the list scrolls */}
        <section className="wrap grid gap-12 py-[clamp(90px,12vw,180px)] lg:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] lg:gap-[6vw]" aria-labelledby="did">
          <div className="lg:sticky lg:top-[16vh] lg:self-start">
            <p className="eyebrow fade">{lead.k}</p>
            <p className="fade mt-6 text-[clamp(24px,2.6vw,40px)] font-medium leading-[1.15] tracking-[-0.02em]">{lead.v}</p>
          </div>
          <div>
            <h2 id="did" className="eyebrow fade">What I did</h2>
            <ol className="mt-6">
              {p.work.map((w, k) => (
                <li key={w} className="fade group relative py-[clamp(18px,2.4vw,30px)]" style={{ "--d": `${(k % 4) * 70}ms` } as React.CSSProperties}>
                  <span data-draw className="absolute inset-x-0 top-0 h-px origin-left bg-line" aria-hidden="true" />
                  <span className="grid grid-cols-[56px_1fr] items-baseline md:grid-cols-[80px_1fr]">
                    <span className="text-[15px] tabular-nums" style={{ color: p.accent }}>{String(k + 1).padStart(2, "0")}</span>
                    <span className="text-[clamp(22px,2.4vw,36px)] font-medium leading-[1.15] tracking-[-0.02em]">{w}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* The system, drawn (only when the screenshot took the big slot above) */}
        {p.shot && (
          <section className="bg-night-2 py-[clamp(80px,10vw,150px)]" aria-labelledby="sys">
            <div className="wrap">
              <p className="eyebrow fade">How it fits together</p>
              <Words id="sys" className="h2 mt-5" parts={["The ", { em: "system." }]} />
              <div className="fade mt-10"><SystemVisual p={p} /></div>
            </div>
          </section>
        )}

        {/* Scope */}
        <section className="overflow-hidden border-b border-line py-[clamp(40px,5vw,70px)]" aria-label="Tools and skills">
          <p className="sr-only">{p.tags.join(", ")}</p>
          <div className="scope-run flex w-max gap-[0.6em] whitespace-nowrap text-[clamp(44px,7vw,110px)] font-semibold leading-none tracking-[-0.04em]" aria-hidden="true">
            {[...p.tags, ...p.tags, ...p.tags, ...p.tags].map((t, k) => (
              <span key={k} className="flex items-center gap-[0.6em]">
                <span className={k % 2 ? "text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,.35)]" : ""}>{t}</span>
                <span className="inline-block size-[0.18em] rounded-full" style={{ background: p.accent }} />
              </span>
            ))}
          </div>
        </section>
      </article>

      <section className="wrap py-[clamp(80px,11vw,160px)]" aria-label="Next steps">
        <div className="flex flex-wrap items-center justify-between gap-8">
          <Words className="h2 max-w-[16ch]" parts={["Want this for ", { em: "your" }, " business?"]} />
          <Magnetic>
            <a href={bookingHref} data-book="case_study" className="btn"><span className="lbl"><span className="roll">{offer.cta}</span></span> <span aria-hidden="true">→</span></a>
          </Magnetic>
        </div>
      </section>

      {/* Next case: the whole block is the link, its picture slides up on hover */}
      <Link href={`/work/${next.slug}`} className="group relative block overflow-hidden border-t border-line" data-cursor="view">
        <div className="wrap relative z-[1] grid items-end gap-8 py-[clamp(60px,9vw,140px)] md:grid-cols-[minmax(0,1.2fr)_minmax(0,.8fr)]">
          <div>
            <span className="text-[15px] text-dim">Next case</span>
            <span className="display mt-4 block text-[clamp(48px,9vw,160px)] leading-[0.92] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:translate-x-3">
              {next.name} <span aria-hidden="true" className="inline-block transition-transform duration-700 group-hover:translate-x-4" style={{ color: next.accent }}>→</span>
            </span>
            {next.result && <span className="mt-5 block text-[17px] text-dim">{next.result.big} {next.result.small}</span>}
          </div>
          {next.shot && (
            <div className="relative hidden overflow-hidden rounded-[12px] md:block">
              <Image src={next.shot.src} alt="" width={next.shot.w} height={next.shot.h} sizes="36vw" className="w-full translate-y-6 scale-[1.04] opacity-60 transition duration-[1.1s] ease-[var(--ease-out-expo)] group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100" />
            </div>
          )}
        </div>
        <div className="absolute inset-0 origin-bottom scale-y-0 transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-y-100" style={{ background: `color-mix(in srgb, ${next.accent} 10%, transparent)` }} aria-hidden="true" />
      </Link>
    </main>
  );
}
