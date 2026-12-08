import { bookingHref, services } from "@/content";
import { Words } from "./Words";

// Light section for contrast. Heading stays put on the left while the four services scroll by.
export function Services() {
  return (
    <section id="services" className="on-light relative bg-bone py-[clamp(90px,12vw,180px)] text-night" aria-labelledby="services-title">
      <div className="wrap grid gap-x-[6vw] gap-y-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div className="lg:sticky lg:top-[14vh] lg:self-start">
          <p className="eyebrow fade">Services</p>
          <Words id="services-title" className="h2 mt-5 max-w-[10ch]" parts={["One system, ", { em: "four parts." }]} />
          <p className="lede fade mt-6 max-w-[36ch]">You can hire me for one part. It works best when the same person builds all four, because that&apos;s where leads usually leak: in the gaps between them.</p>
          <a href={bookingHref} data-book="services" className="btn fade mt-8">Book a free call <span className="arrow" aria-hidden="true">→</span></a>
        </div>
        <ol className="border-t border-black/15">
          {services.map((s, i) => (
            <li key={s.name} className="fade group border-b border-black/15 py-8 md:py-10">
              <div className="flex items-baseline gap-5">
                <span className="text-[15px] font-medium tabular-nums text-dim-dark transition-colors group-hover:text-cobalt">0{i + 1}</span>
                <div>
                  <h3 className="text-[clamp(28px,3vw,44px)] font-semibold leading-[1.05] tracking-[-0.03em]">{s.name}</h3>
                  <p className="mt-3 max-w-[48ch] text-[17px] leading-relaxed text-[#3d424b]">{s.body}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {s.items.map((it) => <li key={it} className="chip">{it}</li>)}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
