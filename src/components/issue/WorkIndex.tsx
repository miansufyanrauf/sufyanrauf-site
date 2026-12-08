import Link from "next/link";
import { projects } from "@/content";
import { Folio } from "./Bits";

export function WorkIndex() {
  return (
    <section id="index" data-build className="page" aria-labelledby="index-title">
      <Folio left="The work, indexed" page="12" />
      <h2 id="index-title" className="pc head head-xl" style={{ "--x": "-140px" } as React.CSSProperties}>The work.</h2>
      <ul className="mt-[clamp(24px,4vw,56px)] border-t-[1.5px] border-ink">
        {projects.map((p, i) => (
          <li key={p.slug} className="pc border-b border-rule" style={{ "--x": `${200 + i * 40}px` } as React.CSSProperties}>
            <Link href={`/work/${p.slug}`} data-cursor="view" className="row-link flex flex-wrap items-baseline gap-x-3 gap-y-1 py-3.5 transition-colors md:flex-nowrap">
              <span className="row-title whitespace-nowrap text-[clamp(24px,3vw,46px)] font-extrabold tracking-[-0.01em] [font-stretch:72%]">{p.name}</span>
              <span className="hidden min-w-5 flex-1 -translate-y-2 border-b-2 border-dotted border-[#8a8274] md:block" aria-hidden="true" />
              <span className="w-full text-[15px] text-soft md:w-auto md:max-w-[40ch] md:text-right">
                {p.result ? <b className="text-ink">{p.result.big} {p.result.small}</b> : p.dek}
                {" · "}
                {p.graydots ? "Graydots" : p.where ?? p.sector}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mono mt-4 text-soft">Graydots projects were delivered as part of the Graydots team and are shown with permission.</p>
    </section>
  );
}
