import { bookingHref, services } from "@/content";
import { Magnetic } from "../motion/Magnetic";
import { Words } from "./Words";

const tones = ["bg-[#f3f1ec]", "bg-[#e9e6de]", "bg-[#dfdbd1]", "bg-night text-fg"];

// A light panel that rises into place; the four services stack on top of each other as you scroll.
export function Services() {
  return (
    <section id="services" className="relative py-6" aria-labelledby="services-title">
      <div data-rise className="on-light origin-top overflow-hidden bg-bone py-[clamp(90px,12vw,170px)] text-night">
        <div className="wrap flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="eyebrow fade">Services</p>
            <Words id="services-title" className="h2 mt-5 max-w-[12ch]" parts={["One system, ", { em: "four parts." }]} />
          </div>
          <div className="max-w-[40ch]">
            <p className="lede fade">You can hire me for one part. It works best when the same person builds all four, because that&apos;s where leads usually leak: in the gaps between them.</p>
            <div className="fade mt-7">
              <Magnetic>
                <a href={bookingHref} data-book="services" className="btn"><span className="lbl"><span className="roll">Book a free call</span></span> <span className="arrow" aria-hidden="true">→</span></a>
              </Magnetic>
            </div>
          </div>
        </div>

        <ol data-stack className="wrap mt-[clamp(50px,7vw,110px)]">
          {services.map((s, i) => (
            <li
              key={s.name}
              data-stack-card
              className={`sticky mb-6 origin-top overflow-hidden rounded-[28px] border border-black/10 p-7 shadow-[0_-20px_60px_-30px_rgba(0,0,0,.35)] md:p-12 ${tones[i] ?? tones[0]} ${i === 3 ? "on-dark" : ""}`}
              style={{ top: `calc(12vh + ${i * 22}px)` }}
            >
              <div className="grid gap-8 md:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] md:gap-14">
                <div>
                  <span className={`display block text-[clamp(80px,10vw,170px)] leading-[0.8] ${i === 3 ? "text-cobalt-2" : "text-cobalt"}`}>0{i + 1}</span>
                  <h3 className="mt-6 text-[clamp(30px,3.4vw,54px)] font-semibold leading-[1.02] tracking-[-0.035em]">{s.name}</h3>
                </div>
                <div className="md:pt-4">
                  <p className={`max-w-[44ch] text-[clamp(17px,1.4vw,21px)] leading-relaxed ${i === 3 ? "text-dim" : "text-[#3d424b]"}`}>{s.body}</p>
                  <ul className="mt-7 flex flex-wrap gap-2">
                    {s.items.map((it) => (
                      <li key={it} className={`inline-flex rounded-full border px-3.5 py-1.5 text-[14px] ${i === 3 ? "border-white/15 text-dim" : "border-black/15 text-[#3d424b]"}`}>{it}</li>
                    ))}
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
