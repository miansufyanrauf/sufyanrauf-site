import Link from "next/link";
import { projects } from "@/content";
import { Folio } from "./Bits";

const css = (v: Record<string, string>) => v as React.CSSProperties;

export function Feature() {
  const p = projects[0];
  return (
    <section id="feature" data-build className="page" aria-labelledby="feature-title">
      <Folio left="Feature · Case study" page="04" />
      <span className="pc mono inline-block bg-ink px-2.5 py-1.5 text-paper" style={css({ "--x": "-80px" })}>
        {p.name} · {p.where}
      </span>
      <h2 id="feature-title" className="pc head head-xl mt-4 max-w-[12ch]" style={css({ "--y": "140px", "--r": "-2deg" })}>
        The form that <i className="text-red">stopped</i> talking.
      </h2>
      <p className="pc serif mt-6 max-w-[36ch] text-[clamp(21px,2vw,30px)] italic leading-[1.25]" style={css({ "--x": "120px" })}>
        The website looked fine. The form looked fine. Nobody knew the enquiries had stopped arriving.
      </p>

      <div className="mt-[clamp(30px,5vw,70px)] grid items-start gap-[var(--pad)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,.9fr)]">
        <div className="pc text-[16.5px] leading-relaxed" style={css({ "--y": "160px" })}>
          <p className="drop">{p.problem} People filled it in, pressed send, and their enquiry went nowhere.</p>
          <p className="mt-4">I found it, fixed it, and connected the form straight into GoHighLevel by webhook, so every enquiry lands in the pipeline the moment it&apos;s sent.</p>
        </div>
        <div className="pc text-[16.5px] leading-relaxed" style={css({ "--y": "220px" })}>
          <p>Then the ads: I relaunched Google Ads and added Meta Ads, so there was traffic worth catching. And every Monday, a lead report: what came in, from where, and what happened to it.</p>
          <div className="mt-6 border-[1.5px] border-ink bg-paper p-5">
            <span className="mono">What I did</span>
            <ol className="mt-2.5 list-decimal pl-5 text-[15.5px] leading-normal">
              {p.work.map((w) => <li key={w}>{w}</li>)}
            </ol>
          </div>
        </div>
        <div className="pc" style={css({ "--x": "160px", "--r": "5deg" })}>
          {p.result && (
            <div className="border-t-[6px] border-ink pt-3.5">
              <b className="serif block text-[clamp(110px,13vw,220px)] font-black leading-[0.8] tracking-[-0.05em] text-red">{p.result.big}</b>
              <span className="mt-2.5 block text-[20px] font-bold leading-tight [font-stretch:85%]">{p.result.small}</span>
            </div>
          )}
          <figure className="mt-6">
            <svg viewBox="0 0 300 200" className="block h-auto w-full" role="img" aria-label="Sketch of the website form with the broken reCAPTCHA crossed out">
              <rect x="8" y="8" width="284" height="184" fill="#f6f1e6" stroke="#121110" strokeWidth="2.5" />
              <rect x="24" y="26" width="252" height="26" fill="none" stroke="#121110" strokeWidth="2" />
              <rect x="24" y="62" width="252" height="26" fill="none" stroke="#121110" strokeWidth="2" />
              <rect x="24" y="100" width="130" height="38" fill="url(#ht)" stroke="#121110" strokeWidth="2" />
              <text x="34" y="124" fontFamily="var(--font-mono)" fontSize="11" fontWeight="700" fill="#121110">reCAPTCHA</text>
              <rect x="24" y="150" width="252" height="28" fill="#121110" />
              <text x="150" y="169" textAnchor="middle" fontFamily="var(--font-archivo)" fontWeight="800" fontSize="13" fill="#efe9dd">SEND ENQUIRY</text>
              <path d="M18 96 L170 146 M170 96 L18 146" stroke="#7d1426" strokeWidth="7" strokeLinecap="round" />
            </svg>
            <figcaption className="mono mt-2">Fig. 1: the form, before. Every enquiry stopped here.</figcaption>
          </figure>
          <Link href={`/work/${p.slug}`} className="btn mt-8" data-cursor="view">Read the case study <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </section>
  );
}
