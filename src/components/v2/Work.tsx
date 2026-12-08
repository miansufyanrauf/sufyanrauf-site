import Link from "next/link";
import Image from "next/image";
import { projects } from "@/content";
import { Words } from "./Words";
import { Placeholder } from "./Placeholder";

// Two headline results, then the Graydots builds with real screenshots, then the rest as a list.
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

      <div className="wrap mt-[clamp(40px,5vw,72px)] grid gap-5 md:grid-cols-2">
        {[a, b].map((p, i) => (
          <Link
            key={p.slug}
            href={`/work/${p.slug}`}
            data-cursor="view"
            className="fade group relative flex flex-col overflow-hidden rounded-[24px] border border-line bg-night-2 p-5 md:p-7"
            style={{ "--d": `${i * 140}ms` } as React.CSSProperties}
          >
            <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-25 blur-3xl transition-opacity duration-700 group-hover:opacity-60" style={{ background: p.accent }} aria-hidden="true" />
            <div data-img className="relative overflow-hidden rounded-[14px]">
              {p.shot ? (
                <Image src={p.shot.src} alt={p.shot.alt} width={p.shot.w} height={p.shot.h} sizes="(min-width: 768px) 46vw, 90vw" className="w-full" />
              ) : (
                <Placeholder label={`${p.name} website or ads screenshot`} />
              )}
            </div>
            <div className="relative mt-7 flex flex-wrap gap-2">
              {[p.sector, p.where].filter(Boolean).map((t) => <span key={t} className="chip">{t}</span>)}
            </div>
            <h3 className="relative mt-5 text-[clamp(30px,3.2vw,48px)] font-semibold leading-[1.02] tracking-[-0.03em]">{p.name}</h3>
            <p className="relative mt-2 max-w-[38ch] text-[17px] leading-relaxed text-dim">{p.dek}</p>
            {p.result && (
              <p className="relative mt-8 flex flex-wrap items-end gap-x-5 gap-y-1">
                <span className="display text-[clamp(84px,9vw,150px)] tabular-nums"><span data-count>{p.result.big}</span></span>
                <span className="max-w-[16ch] pb-3 text-[18px] font-medium leading-snug">{p.result.small}</span>
              </p>
            )}
            <span className="relative mt-5 inline-flex items-center gap-2 text-[16px] font-medium text-cobalt-2">Read the case study <span aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-1.5">→</span></span>
          </Link>
        ))}
      </div>

      <div className="wrap mt-[clamp(90px,11vw,170px)]">
        <p className="eyebrow fade">With Graydots, the team I co-founded</p>
        <Words className="h2 mt-5 max-w-[14ch]" parts={["Bigger builds, ", { em: "bigger numbers." }]} />
      </div>
      <div className="wrap mt-[clamp(40px,5vw,80px)] space-y-[clamp(80px,10vw,160px)]">
        {shown.map((p, i) => (
          <Link
            key={p.slug}
            href={`/work/${p.slug}`}
            data-cursor="view"
            className={`group grid items-center gap-8 md:gap-16 ${i % 2 ? "md:grid-cols-[minmax(0,.75fr)_minmax(0,1.25fr)]" : "md:grid-cols-[minmax(0,1.25fr)_minmax(0,.75fr)]"}`}
          >
            <div className={`relative ${i % 2 ? "md:order-2" : ""}`}>
              <div className="absolute inset-[8%] rounded-full opacity-35 blur-[90px] transition-opacity duration-700 group-hover:opacity-60" style={{ background: p.accent }} aria-hidden="true" />
              <div data-img className="relative overflow-hidden rounded-[14px] bg-night-2">
                {p.shot!.frame && (
                  <div className="flex items-center gap-1.5 bg-[#15171d] px-3.5 py-2.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" /><span className="h-2.5 w-2.5 rounded-full bg-white/15" /><span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="ml-3 h-5 flex-1 rounded-md bg-white/[.06]" />
                  </div>
                )}
                <div className="overflow-hidden">
                  <Image src={p.shot!.src} alt={p.shot!.alt} width={p.shot!.w} height={p.shot!.h} sizes="(min-width: 768px) 60vw, 92vw" className="w-full transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]" />
                </div>
              </div>
            </div>
            <div data-speed="0.08">
              <span className="chip fade">{p.dek}</span>
              <h3 className="fade mt-5 text-[clamp(32px,3.6vw,56px)] font-semibold leading-[1.02] tracking-[-0.035em]">{p.name}</h3>
              {p.result && (
                <p className="fade mt-6">
                  <span className="display block text-[clamp(76px,8.5vw,140px)] tabular-nums"><span data-count>{p.result.big}</span></span>
                  <span className="mt-2 block max-w-[30ch] text-[17px] leading-snug text-dim">{p.result.small}</span>
                </p>
              )}
              <span className="fade mt-7 inline-flex items-center gap-2 text-[16px] font-medium text-cobalt-2">Read the case study <span aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-1.5">→</span></span>
            </div>
          </Link>
        ))}
      </div>

      <ul className="group/list wrap mt-[clamp(90px,11vw,170px)] border-t border-line">
        {rest.map((p) => (
          <li key={p.slug} className="fade border-b border-line transition-opacity duration-300 group-hover/list:opacity-45 hover:!opacity-100">
            <Link href={`/work/${p.slug}`} data-cursor="view" className="group grid items-baseline gap-x-8 gap-y-1 py-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.3fr)_auto] md:py-9">
              <h3 className="text-[clamp(26px,3vw,46px)] font-semibold tracking-[-0.035em] transition-transform duration-700 ease-[var(--ease-out-expo)] md:group-hover:translate-x-4">{p.name}</h3>
              <p className="text-[16px] leading-snug text-dim md:text-[17px]">{p.dek}</p>
              <p className="flex items-center gap-3 text-[15px] md:justify-end">
                <span className="text-dim">{p.where ?? p.sector}</span>
                <span aria-hidden="true" className="text-cobalt-2 transition-transform duration-500 group-hover:translate-x-1">→</span>
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
