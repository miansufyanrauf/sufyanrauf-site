import Link from "next/link";
import { projects } from "@/content";
import { Words } from "./Words";
import { Shot } from "./Shot";

// Two featured case studies with their numbers, then every other project as a list.
export function Work() {
  const [a, b, ...others] = projects;
  const shown = others.filter((p) => p.shot);
  const rest = others.filter((p) => !p.shot);
  return (
    <section id="work" className="relative py-[clamp(90px,12vw,180px)]" aria-labelledby="work-title">
      <div className="wrap flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="eyebrow fade">Results</p>
          <Words id="work-title" className="h2 mt-5" parts={["Work that ", { em: "paid off." }]} />
        </div>
        <p className="lede fade max-w-[40ch]">Every number here is real and comes from the client. Each project has its own page.</p>
      </div>

      <div className="wrap mt-[clamp(40px,5vw,72px)] grid gap-4 md:grid-cols-2">
        {[a, b].map((p, i) => (
          <Link
            key={p.slug}
            href={`/work/${p.slug}`}
            data-cursor="view"
            className="fade group relative flex min-h-[440px] flex-col overflow-hidden rounded-[22px] border border-line bg-night-2 p-6 md:min-h-[560px] md:p-9"
            style={{ "--d": `${i * 120}ms` } as React.CSSProperties}
          >
            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-25 blur-3xl transition-opacity duration-700 group-hover:opacity-50" style={{ background: p.accent }} />
            <div className="relative flex flex-wrap gap-2">
              {[p.sector, p.where].filter(Boolean).map((t) => <span key={t} className="chip">{t}</span>)}
            </div>
            <h3 className="relative mt-6 text-[clamp(30px,3.2vw,48px)] font-semibold leading-[1.02] tracking-[-0.03em]">{p.name}</h3>
            <p className="relative mt-3 max-w-[38ch] text-[17px] leading-relaxed text-dim">{p.dek}</p>
            {p.result && (
              <p className="relative mt-auto pt-10">
                <span className="display block text-[clamp(96px,11vw,180px)] tabular-nums transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-1">{p.result.big}</span>
                <span className="mt-2 block text-[18px] font-medium">{p.result.small}</span>
              </p>
            )}
            <span className="relative mt-6 inline-flex items-center gap-2 text-[16px] font-medium text-cobalt-2">Read the case study <span aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-1">→</span></span>
          </Link>
        ))}
      </div>

      <div className="wrap mt-[clamp(70px,9vw,140px)]">
        <p className="eyebrow fade">With Graydots, the team I co-founded</p>
        <p className="lede fade mt-4 max-w-[46ch]">Bigger builds: brand, funnels, ads and CRM for the whole business. Screenshots of the live work.</p>
      </div>
      <div className="wrap mt-[clamp(32px,4vw,56px)] space-y-[clamp(56px,8vw,120px)]">
        {shown.map((p, i) => (
          <Link
            key={p.slug}
            href={`/work/${p.slug}`}
            data-cursor="view"
            className={`fade group grid items-center gap-8 md:gap-14 ${i % 2 ? "md:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)]" : "md:grid-cols-[minmax(0,1.2fr)_minmax(0,.8fr)]"}`}
          >
            <div className={`relative ${i % 2 ? "md:order-2" : ""}`}>
              <div className="absolute inset-[10%] rounded-full opacity-30 blur-[80px] transition-opacity duration-700 group-hover:opacity-55" style={{ background: p.accent }} aria-hidden="true" />
              <Shot shot={p.shot!} sizes="(min-width: 768px) 58vw, 92vw" className="relative transition-transform duration-[900ms] ease-[var(--ease-out-expo)] md:group-hover:-translate-y-2 md:group-hover:rotate-[-.6deg]" />
            </div>
            <div>
              <span className="chip">{p.dek}</span>
              <h3 className="mt-5 text-[clamp(30px,3.4vw,52px)] font-semibold leading-[1.02] tracking-[-0.03em]">{p.name}</h3>
              {p.result && (
                <p className="mt-6">
                  <span className="display block text-[clamp(72px,8vw,132px)] tabular-nums">{p.result.big}</span>
                  <span className="mt-2 block max-w-[30ch] text-[17px] leading-snug text-dim">{p.result.small}</span>
                </p>
              )}
              <span className="mt-7 inline-flex items-center gap-2 text-[16px] font-medium text-cobalt-2">Read the case study <span aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-1">→</span></span>
            </div>
          </Link>
        ))}
      </div>

      <ul className="group/list wrap mt-[clamp(70px,9vw,140px)] border-t border-line">
        {rest.map((p) => (
          <li key={p.slug} className="border-b border-line transition-opacity duration-300 group-hover/list:opacity-45 hover:!opacity-100">
            <Link href={`/work/${p.slug}`} data-cursor="view" className="group grid items-baseline gap-x-8 gap-y-1 py-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.3fr)_auto] md:py-8">
              <h3 className="text-[clamp(24px,2.6vw,40px)] font-semibold tracking-[-0.03em] transition-transform duration-500 ease-[var(--ease-out-expo)] md:group-hover:translate-x-3">{p.name}</h3>
              <p className="text-[16px] leading-snug text-dim md:text-[17px]">{p.dek}</p>
              <p className="flex items-center gap-3 text-[15px] md:justify-end">
                {p.result ? <span className="font-semibold tabular-nums">{p.result.big}</span> : <span className="text-dim">{p.where ?? p.sector}</span>}
                {p.graydots && <span className="chip !py-1 !text-[13px]">With Graydots</span>}
                <span aria-hidden="true" className="text-cobalt-2 transition-transform duration-500 group-hover:translate-x-1">→</span>
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
