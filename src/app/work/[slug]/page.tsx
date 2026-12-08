import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { bookingHref, offer, projects, site } from "@/content";
import { JsonLd } from "@/components/JsonLd";
import { Magnetic } from "@/components/motion/Magnetic";
import { Shot } from "@/components/v2/Shot";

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
  const meta = [p.sector, p.where, p.graydots ? "Graydots project" : null].filter(Boolean) as string[];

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

  const Flow = ({ flow, label, bad }: { flow: NonNullable<typeof p.before>; label: string; bad?: boolean }) => (
    <figure>
      <figcaption className="eyebrow">{label}</figcaption>
      <ol className="mt-4 flex flex-wrap items-center gap-y-3">
        {flow.map((s, k) => (
          <li key={k} className="flex items-center">
            <span className={`rounded-full border px-4 py-2 text-[15px] font-medium ${s.bad ? "border-[#ff6b6b]/50 text-[#ff8f8f] line-through" : k === flow.length - 1 && !bad ? "border-cobalt bg-cobalt text-white" : "border-line bg-night"}`}>{s.label}</span>
            {k < flow.length - 1 && <span className={`mx-2 ${flow[k + 1].bad ? "text-[#ff8f8f]" : "text-dim"}`} aria-hidden="true">→</span>}
          </li>
        ))}
      </ol>
    </figure>
  );

  return (
    <main id="main">
      <JsonLd data={[ld, crumbs]} />
      <article>
        <header className="wrap pb-[clamp(48px,7vw,100px)] pt-[clamp(120px,14vw,200px)]">
          <div className="flex flex-wrap items-center justify-between gap-4 text-[15px] text-dim">
            <Link href="/#work" className="link">← All work</Link>
            <span>Case study {i + 1} of {projects.length}</span>
          </div>
          {meta.length > 0 && (
            <ul className="mt-10 flex flex-wrap gap-2">{meta.map((m) => <li key={m} className="chip">{m}</li>)}</ul>
          )}
          <h1 id="cs-title" className="display mt-6 text-[clamp(52px,9vw,150px)]"><span className="hl"><span style={{ "--i": 0 } as React.CSSProperties}>{p.name}</span></span></h1>
          <p className="hero-in lede mt-6 max-w-[46ch] [--d:250ms]">{p.summary}</p>
          {p.result && (
            <p className="mt-12 flex flex-wrap items-end gap-x-6 gap-y-2 border-t border-line pt-8">
              <span className="display text-[clamp(88px,13vw,210px)] tabular-nums" style={{ color: p.accent }}><span data-count>{p.result.big}</span></span>
              <span className="max-w-[26ch] pb-3 text-[clamp(18px,1.6vw,22px)] font-medium leading-snug">{p.result.small}</span>
            </p>
          )}
        </header>

        {p.shot && (
          <div className="wrap relative pb-[clamp(60px,8vw,120px)]">
            <div className="absolute inset-x-[20%] inset-y-[15%] rounded-full opacity-25 blur-[100px]" style={{ background: p.accent }} aria-hidden="true" />
            <div data-img className="relative mx-auto max-w-[1100px] overflow-hidden rounded-[12px]"><Shot shot={p.shot} sizes="(min-width: 1200px) 1100px, 92vw" /></div>
          </div>
        )}

        <section className="bg-night-2 py-[clamp(70px,10vw,140px)]" aria-labelledby="sys">
          <div className="wrap">
            <h2 id="sys" className="h2 fade">What was <span className="em">built.</span></h2>
            <div className="mt-10 space-y-8 rounded-[22px] border border-line bg-night p-[clamp(20px,3vw,40px)]">
              {p.before && <Flow flow={p.before} label="Before" bad />}
              <Flow flow={p.after} label={p.before ? "After" : "The setup"} />
            </div>
            <div className="mt-[clamp(48px,6vw,90px)] grid gap-12 lg:grid-cols-2">
              {p.problem && (
                <div>
                  <h2 className="eyebrow">The problem</h2>
                  <p className="mt-5 text-[clamp(20px,1.9vw,26px)] leading-snug">{p.problem}</p>
                </div>
              )}
              <div className={p.problem ? "" : "lg:col-span-2"}>
                <h2 className="eyebrow">What I did</h2>
                <ol className="mt-5 border-t border-line">
                  {p.work.map((w, k) => (
                    <li key={w} className="grid grid-cols-[48px_1fr] items-baseline border-b border-line py-4 text-[18px]">
                      <span className="text-[15px] tabular-nums text-cobalt-2">{String(k + 1).padStart(2, "0")}</span>
                      {w}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
            <ul className="mt-12 flex flex-wrap gap-2" aria-label="Tools and skills">
              {p.tags.map((t) => <li key={t} className="chip">{t}</li>)}
            </ul>
            {p.graydots && <p className="mt-6 text-[15px] text-dim">Delivered with Graydots, the team I co-founded.</p>}
          </div>
        </section>
      </article>

      <section className="wrap py-[clamp(70px,10vw,140px)]" aria-label="Next steps">
        <div className="flex flex-wrap items-center justify-between gap-8 border-b border-line pb-[clamp(48px,6vw,90px)]">
          <p className="h2 fade">Want this for <span className="em">your</span> business?</p>
          <Magnetic>
            <a href={bookingHref} data-book="case_study" className="btn"><span className="lbl"><span className="roll">{offer.cta}</span></span> <span aria-hidden="true">→</span></a>
          </Magnetic>
        </div>
        <Link href={`/work/${next.slug}`} className="group mt-10 block" data-cursor="view">
          <span className="text-[15px] text-dim">Next case study</span>
          <span className="display mt-3 block text-[clamp(44px,8vw,130px)] transition-colors duration-500 group-hover:text-cobalt-2">
            {next.name} <span aria-hidden="true">→</span>
          </span>
        </Link>
      </section>
    </main>
  );
}
