import { bookingHref, site } from "@/content";
import { Magnetic } from "../motion/Magnetic";

// Big closing call to action. When a Calendly link is set the booking widget is embedded
// (lazily, in an iframe); until then the button opens an email.
export function Cta() {
  const embed = site.calendlyUrl
    ? `${site.calendlyUrl}${site.calendlyUrl.includes("?") ? "&" : "?"}hide_gdpr_banner=1&background_color=0c1230&text_color=ffffff&primary_color=ffb238`
    : null;
  return (
    <section id="book" aria-labelledby="book-title" className="relative overflow-hidden bg-cobalt py-[clamp(90px,14vw,210px)] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[10vw] -top-[20vw] h-[60vw] w-[60vw] rounded-full bg-[radial-gradient(circle,rgba(255,178,56,.35),transparent_65%)]"
      />
      <div className="wrap relative">
        <h2 id="book-title" className="display text-[clamp(56px,11vw,190px)]">
          Stop losing
          <br />
          <span className="text-lamp">good leads.</span>
        </h2>
        <p className="lede mt-8 text-white/85">
          Book a free call. We&apos;ll look at where your leads come from and where they leak, and you&apos;ll leave with a
          clear first fix.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-5">
          <Magnetic>
            <a href={bookingHref} className="btn btn-lamp text-[19px]" {...(site.calendlyUrl ? { target: "_blank", rel: "noopener" } : {})}>
              Book a free call <span aria-hidden="true">→</span>
            </a>
          </Magnetic>
          <a href={`mailto:${site.email}`} className="link text-[17px] font-semibold">
            {site.email}
          </a>
        </div>
        {embed && (
          <iframe
            src={embed}
            title="Book a call with Sufyan Rauf"
            loading="lazy"
            className="mt-14 h-[720px] w-full rounded-[24px] bg-night-2"
          />
        )}
      </div>
    </section>
  );
}
