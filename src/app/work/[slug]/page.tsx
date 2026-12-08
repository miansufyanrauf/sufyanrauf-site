import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { bookingHref, projects, site } from "@/content";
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

  const css = (v: Record<string, string>) => v as React.CSSProperties;
  const Flow = ({ flow, label, bad }: { flow: NonNullable<typeof p.before>; label: string; bad?: boolean }) => (
    <figure>
      <figcaption className="mono">{label}</figcaption>
      <ol className="mt-3 flex flex-wrap items-center gap-y-2.5">
        {flow.map((s, k) => (
          <li key={k} className="flex items-center">
            <span className={`border-[1.5px] px-3 py-1.5 text-[15px] font-bold ${s.bad ? "border-red text-red line-through decoration-2" : k === flow.length - 1 && !bad ? "border-red bg-red text-paper" : "border-ink"}`}>{s.label}</span>
            {k < flow.length - 1 && <span className={`mx-1.5 ${flow[k + 1].bad ? "text-red" : ""}`} aria-hidden="true">→</span>}
          </li>
        ))}
      </ol>
    </figure>
  );

  return (
    <main id="main">
      <JsonLd data={[ld, crumbs]} />
      <article>
        <section data-build className="page min-h-[100svh] pt-[clamp(80px,10vw,120px)]" aria-labelledby="cs-title">
          <div className="folio mono">
            <Link href="/#index" className="ul">← All work</Link>
            <span>Case study · {String(i + 1).padStart(2, "0")} of {String(projects.length).padStart(2, "0")}</span>
          </div>
          {meta.length > 0 && <span className="pc mono inline-block bg-ink px-2.5 py-1.5 text-paper" style={css({ "--x": "-80px" })}>{meta.join(" · ")}</span>}
          <h1 id="cs-title" className="pc head head-xl mt-4" style={css({ "--y": "120px", "--r": "-2deg" })}>{p.name}</h1>
          <p className="pc serif mt-6 max-w-[40ch] text-[clamp(21px,2vw,30px)] italic leading-[1.25]" style={css({ "--x": "120px" })}>{p.summary}</p>
          {p.result && (
            <p className="pc mt-10 flex flex-wrap items-baseline gap-x-5 gap-y-2 border-t-[6px] border-ink pt-5" style={css({ "--x": "160px", "--r": "3deg" })}>
              <span className="serif text-[clamp(90px,12vw,200px)] font-black leading-[0.8] tracking-[-0.05em] text-red">{p.result.big}</span>
              <span className="max-w-[22ch] text-[20px] font-bold leading-tight [font-stretch:85%]">{p.result.small}</span>
            </p>
          )}
        </section>

        <section data-build className="page bg-card" aria-labelledby="sys">
          <div className="folio mono"><span>The system</span><span>{p.name}</span></div>
          <h2 id="sys" className="pc head head-l" style={css({ "--x": "-120px" })}>What was built.</h2>
          <div className="pc mt-8 space-y-8 border-[3px] border-double border-ink bg-paper p-[clamp(18px,3vw,36px)]" style={css({ "--y": "120px" })}>
            {p.before && <Flow flow={p.before} label="Before" bad />}
            <Flow flow={p.after} label={p.before ? "After" : "The setup"} />
          </div>
          <div className="mt-[clamp(40px,6vw,80px)] grid gap-[var(--pad)] lg:grid-cols-2">
            {p.problem && (
              <div className="pc" style={css({ "--y": "140px" })}>
                <h2 className="mono">The problem</h2>
                <p className="serif drop mt-4 text-[clamp(21px,2vw,28px)] leading-snug">{p.problem}</p>
              </div>
            )}
            <div className={`pc ${p.problem ? "" : "lg:col-span-2"}`} style={css({ "--y": "200px" })}>
              <h2 className="mono">What I did</h2>
              <ol className="mt-4 border-t-[1.5px] border-ink">
                {p.work.map((w, k) => (
                  <li key={w} className="grid grid-cols-[52px_1fr] items-baseline border-b border-rule py-3.5 text-[18px]">
                    <span className="serif text-[26px] font-black text-red">{k + 1}</span>
                    {w}
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <ul className="mt-10 flex flex-wrap gap-2" aria-label="Tools and skills">
            {p.tags.map((t) => <li key={t} className="rounded-full border-[1.5px] border-ink px-3 py-1.5 text-[13px] font-bold">{t}</li>)}
          </ul>
          {p.graydots && <p className="mono mt-6 text-soft">Delivered as part of the Graydots team and shown with permission.</p>}
        </section>
      </article>

      <section className="page bg-ink text-paper" aria-label="Next steps">
        <div className="flex flex-wrap items-center justify-between gap-8 border-b border-[#3a3633] pb-[clamp(40px,6vw,80px)] pt-6">
          <p className="head text-[clamp(40px,6vw,96px)]">Want this for your business?</p>
          <Magnetic>
            <a href={bookingHref} className="btn btn-on-dark">Book a free discovery call <span aria-hidden="true">→</span></a>
          </Magnetic>
        </div>
        <Link href={`/work/${next.slug}`} className="group mt-8 block pb-6" data-cursor="view">
          <span className="mono text-[#9d968a]">Next case study</span>
          <span className="head mt-2 block text-[clamp(44px,8vw,130px)] transition-colors group-hover:text-red-bright">
            {next.name} <span aria-hidden="true">→</span>
          </span>
        </Link>
      </section>
    </main>
  );
}
