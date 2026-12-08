import { bookingHref, site } from "@/content";
import { Folio } from "./Bits";
import { Magnetic } from "../motion/Magnetic";

export function BackCover() {
  const embed = site.calendlyUrl
    ? `${site.calendlyUrl}${site.calendlyUrl.includes("?") ? "&" : "?"}hide_gdpr_banner=1&background_color=efe9dd&text_color=121110&primary_color=7d1426`
    : null;
  return (
    <section id="back" className="page flex min-h-[100svh] flex-col justify-center bg-ink text-paper" aria-labelledby="back-title">
      <Folio left="Back cover" page="24" dark />
      <h2 id="back-title" className="head text-[clamp(64px,12vw,210px)] leading-[0.8]">
        Stop losing <i className="text-red-bright">good</i> leads.
      </h2>
      <div className="relative mt-[clamp(30px,5vw,60px)] flex max-w-[900px] flex-wrap items-center justify-between gap-5 border-[3px] border-dashed border-paper p-[clamp(18px,3vw,34px)]">
        <span className="absolute -top-[19px] left-6 bg-ink px-1.5 text-[24px]" aria-hidden="true">✂</span>
        <div>
          <span className="mono text-[#9d968a]">Coupon · valid any time</span>
          <b className="block text-[clamp(22px,2.4vw,34px)] font-black uppercase leading-tight [font-stretch:75%]">One free discovery call.</b>
          <span className="mt-1 block text-[15px] text-[#c9c2b5]">We look at your ads, your website and your follow-up together. You leave with a clear plan to grow, even if we never work together.</span>
        </div>
        <Magnetic>
          <a href={bookingHref} className="btn btn-on-dark" {...(site.calendlyUrl ? { target: "_blank", rel: "noopener" } : {})}>
            Book a free discovery call <span aria-hidden="true">→</span>
          </a>
        </Magnetic>
      </div>
      <p className="mt-6 text-[15px] text-[#c9c2b5]">
        Or write to <a href={`mailto:${site.email}`} className="ul text-paper">{site.email}</a>
      </p>
      {embed && <iframe src={embed} title="Book a discovery call with Sufyan Rauf" loading="lazy" className="mt-12 h-[720px] w-full max-w-[900px] bg-paper" />}
    </section>
  );
}
