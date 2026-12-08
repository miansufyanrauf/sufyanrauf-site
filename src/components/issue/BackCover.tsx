import { offer, site } from "@/content";
import { Folio } from "./Bits";
import { LeadForm } from "./LeadForm";

export function BackCover() {
  const embed = site.calendlyUrl
    ? `${site.calendlyUrl}${site.calendlyUrl.includes("?") ? "&" : "?"}hide_gdpr_banner=1&background_color=efe9dd&text_color=121110&primary_color=7d1426`
    : null;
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
          <p className="mono mb-4 text-[#9d968a]">{embed ? "Pick a time, or send the form" : "Tell me about your business"}</p>
          {embed && <iframe src={embed} title="Book a lead-leak check with Sufyan Rauf" loading="lazy" className="mb-10 h-[700px] w-full bg-paper" />}
          <LeadForm />
        </div>
      </div>
    </section>
  );
}
