import Link from "next/link";
import Image from "next/image";
import { projects } from "@/content";
import { Words } from "./Words";
import { SystemVisual } from "./SystemVisual";

// Flagship builds first (real screenshots, biggest numbers), then the lead systems for
// service businesses, then everything else as a list. Order comes from content.ts.
export function Work() {
  const flagship = projects.filter((p) => p.shot && p.result);
  const systems = projects.filter((p) => !p.shot && p.result);
  const rest = projects.filter((p) => !p.result);
  return (
    <section id="work" className="relative py-[clamp(90px,12vw,180px)]" aria-labelledby="work-title">
      <div className="wrap flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="eyebrow fade">Selected work</p>
          <Words id="work-title" className="h2 mt-5 max-w-[12ch]" parts={["Work that ", { em: "paid off." }]} />
        </div>
        <p className="lede fade max-w-[40ch]">Funnels, ads, CRMs and automation for coaching brands, e-commerce, SaaS and service businesses. Every number is real and comes from the client.</p>
      </div>

      <div className="wrap mt-[clamp(56px,7vw,110px)] space-y-[clamp(90px,11vw,180px)]">
        {flagship.map((p, i) => (
          <Link
            key={p.slug}
            href={`/work/${p.slug}`}
            data-cursor="view"
            className={`group grid items-center gap-8 md:gap-16 ${i % 2 ? "md:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)]" : "md:grid-cols-[minmax(0,1.2fr)_minmax(0,.8fr)]"}`}
          >
            <div className={`relative ${i % 2 ? "md:order-2" : ""}`}>
              <div className="absolute inset-[8%] rounded-full opacity-35 blur-[90px] transition-opacity duration-700 group-hover:opacity-70" style={{ background: p.accent }} aria-hidden="true" />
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
              <p className="fade flex items-center gap-4 text-[15px] text-dim">
                <span className="tabular-nums text-cobalt-2">{String(i + 1).padStart(2, "0")}</span>
                <span className="h-px w-10 bg-line" aria-hidden="true" />
                <span>{p.dek}{p.graydots ? " · with Graydots" : ""}</span>
              </p>
              <h3 className="fade mt-5 text-[clamp(34px,4vw,64px)] font-semibold leading-[1.0] tracking-[-0.035em]">{p.name}</h3>
              {p.result && (
                <p className="fade mt-6">
                  <span className="display block text-[clamp(84px,10vw,170px)] tabular-nums" style={{ color: p.accent }}><span data-count>{p.result.big}</span></span>
                  <span className="mt-2 block max-w-[30ch] text-[18px] leading-snug">{p.result.small}</span>
                </p>
              )}
              <span className="fade mt-8 inline-flex items-center gap-2 text-[16px] font-medium text-cobalt-2">Read the case study <span aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-1.5">→</span></span>
            </div>
          </Link>
        ))}
      </div>

      {systems.length > 0 && (
        <>
          <div className="wrap mt-[clamp(110px,13vw,200px)] flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow fade">For local service businesses</p>
              <Words className="h2 mt-5 max-w-[14ch]" parts={["Lead systems that ", { em: "fill the calendar." }]} />
            </div>
            <p className="lede fade max-w-[38ch]">Ads, a form that actually delivers, a CRM pipeline and instant follow-up, run every month.</p>
          </div>
          <div className="wrap mt-[clamp(40px,5vw,72px)] grid gap-5 md:grid-cols-2">
            {systems.map((p, i) => (
              <Link
                key={p.slug}
                href={`/work/${p.slug}`}
                data-cursor="view"
                className="fade group relative flex flex-col overflow-hidden rounded-[24px] border border-line bg-night-2 p-5 md:p-7"
                style={{ "--d": `${i * 140}ms` } as React.CSSProperties}
              >
                <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-25 blur-3xl transition-opacity duration-700 group-hover:opacity-60" style={{ background: p.accent }} aria-hidden="true" />
                <div className="relative"><SystemVisual p={p} size="sm" /></div>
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
        </>
      )}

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
