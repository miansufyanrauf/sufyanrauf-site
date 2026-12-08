import { offer, site } from "@/content";
import { LeadForm } from "../issue/LeadForm";
import { Words } from "./Words";

// The booking section every "Book a free call" button falls back to (id="book").
export function Contact() {
  return (
    <section id="book" className="relative overflow-hidden border-t border-line py-[clamp(90px,12vw,180px)]" aria-labelledby="book-title">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cobalt/25 blur-[120px]" aria-hidden="true" />
      <div className="wrap relative">
        <p className="eyebrow fade">Book a call</p>
        <Words id="book-title" className="display mt-5 max-w-[13ch] text-[clamp(52px,8.4vw,150px)]" parts={["Let's find your ", { em: "missing leads." }]} />
        <div className="mt-8 grid gap-x-[6vw] gap-y-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <p className="lede fade">{offer.body}</p>
          <p className="fade text-[17px] text-dim lg:text-right">
            Prefer email? <a href={`mailto:${site.email}`} className="link text-fg">{site.email}</a>
          </p>
        </div>

        <div className="mt-[clamp(40px,5vw,72px)] grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <div className="fade overflow-hidden rounded-[22px] border border-line bg-white text-night">
            <p className="border-b border-black/10 px-6 py-4 text-[15px] font-semibold">Pick a time that suits you</p>
            <div id="cal-inline" className="relative min-h-[620px]">
              <p className="cal-fallback absolute inset-0 grid place-content-center gap-3 p-6 text-center">
                <span className="text-[17px]">The calendar is loading.</span>
                <a href={site.cal.url} target="_blank" rel="noopener" className="link font-semibold">Not showing? Open it on Cal.com</a>
              </p>
            </div>
          </div>
          <div className="fade rounded-[22px] border border-line bg-night-2 p-6 md:p-8" style={{ "--d": "120ms" } as React.CSSProperties}>
            <p className="text-[22px] font-semibold tracking-[-0.02em]">Or send me your details</p>
            <p className="mt-1 text-[15px] text-dim">I reply personally. No sales team.</p>
            <div className="mt-6">
              <LeadForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
