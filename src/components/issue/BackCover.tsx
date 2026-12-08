import { offer, site } from "@/content";
import { Folio } from "./Bits";
import { LeadForm } from "./LeadForm";

export function BackCover() {
  return (
    <section id="book" className="page bg-ink text-paper" aria-labelledby="back-title">
      <Folio left="Back cover" dark />
      <div className="grid items-start gap-x-[var(--pad)] gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div>
          <h2 id="back-title" className="head text-[clamp(56px,6.6vw,124px)] leading-[0.86]">
            Stop losing <i className="text-red-bright">good</i> leads.
          </h2>
          <div className="relative mt-[clamp(30px,4vw,50px)] max-w-[560px] border-[3px] border-dashed border-paper p-[clamp(18px,2.6vw,30px)]">
            <span className="absolute -top-[19px] left-6 bg-ink px-1.5 text-[24px]" aria-hidden="true">✂</span>
            <span className="mono text-[#9d968a]">Coupon · valid any time</span>
            <b className="block text-[clamp(24px,2.4vw,34px)] font-black uppercase leading-tight [font-stretch:75%]">{offer.short}.</b>
            <span className="mt-2 block text-[16px] leading-relaxed text-[#c9c2b5]">{offer.body}</span>
          </div>
          <p className="mt-6 text-[15px] text-[#c9c2b5]">
            Prefer email? <a href={`mailto:${site.email}`} className="ul text-paper">{site.email}</a>
          </p>
        </div>
        <div>
          <p className="mono mb-4 text-[#9d968a]">Pick a time that suits you</p>
          <div id="cal-inline" className="relative mb-12 min-h-[640px] overflow-hidden bg-paper text-ink">
            <p className="cal-fallback absolute inset-0 grid place-content-center gap-4 p-6 text-center">
              <span className="text-[17px]">The calendar is loading.</span>
              <a href={site.cal.url} target="_blank" rel="noopener" className="ul font-semibold">Not showing? Open it on Cal.com</a>
            </p>
          </div>
          <p className="mono mb-4 text-[#9d968a]">Or send me your details</p>
          <LeadForm />
        </div>
      </div>
    </section>
  );
}
