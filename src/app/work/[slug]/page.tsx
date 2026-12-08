import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { bookingHref, projects, site } from "@/content";
import { FlowDiagram } from "@/components/FlowDiagram";
import { JsonLd } from "@/components/JsonLd";
import { Magnetic } from "@/components/motion/Magnetic";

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

  return (
    <main id="main" style={{ "--accent": p.accent } as React.CSSProperties}>
      <JsonLd data={[ld, crumbs]} />
      <article>
        <header className="wrap pb-[clamp(50px,8vw,110px)] pt-[clamp(130px,18vw,220px)]">
          <Link href="/#work" className="text-[15px] font-semibold text-dim hover:text-white">
            <span aria-hidden="true">←</span> All work
          </Link>
          {meta.length > 0 && (
            <p className="mt-10 text-[13px] font-semibold uppercase tracking-[0.14em]" style={{ color: p.accent }}>
              {meta.join(" · ")}
            </p>
          )}
          <h1 className="display mt-4 text-[clamp(56px,11vw,180px)] text-white">{p.name}</h1>
          <p className="lede mt-8 max-w-[60ch] text-[clamp(18px,1.6vw,22px)] text-mist">{p.summary}</p>
          {p.result && (
            <p className="mt-12 flex flex-wrap items-baseline gap-x-5 gap-y-2 border-t border-rule pt-10">
              <span className="text-[clamp(72px,10vw,160px)] font-extrabold leading-none [font-stretch:125%]" style={{ color: p.accent }}>
                {p.result.big}
              </span>
              <span className="max-w-[22ch] text-[19px] leading-snug text-white">{p.result.small}</span>
            </p>
          )}
        </header>

        <section className="curve-top bg-paper py-[clamp(70px,10vw,140px)] text-ink" aria-labelledby="sys">
          <div className="wrap">
            <h2 id="sys" className="display text-[clamp(36px,4.6vw,72px)]">The system</h2>
            <div className="mt-10 space-y-10 rounded-[24px] bg-night p-[clamp(22px,4vw,48px)]">
              {p.before && <FlowDiagram flow={p.before} label="Before" accent="#ff5a5a" />}
              <FlowDiagram flow={p.after} label={p.before ? "After" : "What was built"} accent={p.accent} />
            </div>

            <div className="mt-[clamp(50px,7vw,100px)] grid gap-12 lg:grid-cols-2">
              {p.problem && (
                <div>
                  <h2 className="text-[13px] font-bold uppercase tracking-[0.14em] text-cobalt">The problem</h2>
                  <p className="mt-4 text-[clamp(22px,2.2vw,30px)] font-semibold leading-snug">{p.problem}</p>
                </div>
              )}
              <div className={p.problem ? "" : "lg:col-span-2"}>
                <h2 className="text-[13px] font-bold uppercase tracking-[0.14em] text-cobalt">What I did</h2>
                <ol className="mt-4 border-t border-[#c9d0ea]">
                  {p.work.map((w, k) => (
                    <li key={w} className="grid grid-cols-[48px_1fr] border-b border-[#c9d0ea] py-4 text-[18px]">
                      <span className="font-bold tabular-nums text-cobalt">{String(k + 1).padStart(2, "0")}</span>
                      {w}
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <ul className="mt-12 flex flex-wrap gap-2" aria-label="Tools and skills">
              {p.tags.map((t) => (
                <li key={t} className="rounded-full border border-[#b9c2e6] px-3.5 py-1.5 text-[14px] font-medium">{t}</li>
              ))}
            </ul>
            {p.graydots && (
              <p className="mt-8 text-[14px] text-[#4a527c]">Delivered as part of the Graydots team and shown with their permission.</p>
            )}
          </div>
        </section>
      </article>

      <section className="wrap py-[clamp(80px,12vw,160px)]" aria-label="Next steps">
        <div className="flex flex-wrap items-center justify-between gap-8 border-b border-rule pb-[clamp(50px,7vw,90px)]">
          <p className="display text-[clamp(40px,6vw,96px)] text-white">Want this for your business?</p>
          <Magnetic>
            <a href={bookingHref} className="btn btn-lamp">Book a free call <span aria-hidden="true">→</span></a>
          </Magnetic>
        </div>
        <Link href={`/work/${next.slug}`} className="group mt-10 block" data-cursor="view">
          <span className="text-[14px] font-semibold text-dim">Next project</span>
          <span className="display mt-2 block text-[clamp(44px,8vw,130px)] text-white transition-colors duration-300 group-hover:text-[var(--accent-next)]" style={{ "--accent-next": next.accent } as React.CSSProperties}>
            {next.name} <span aria-hidden="true">→</span>
          </span>
        </Link>
      </section>
    </main>
  );
}
