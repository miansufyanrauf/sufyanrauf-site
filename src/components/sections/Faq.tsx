import { faq } from "@/content";
import { Reveal } from "../motion/Reveal";
import { JsonLd } from "../JsonLd";

export function Faq() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <section id="faq" aria-labelledby="faq-title" className="py-[clamp(90px,12vw,170px)]">
      <JsonLd data={[ld]} />
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <Reveal lines={["Questions"]} className="display h2 text-white" id="faq-title" />
        <div className="border-t border-rule">
          {faq.map((f) => (
            <details key={f.q} className="group border-b border-rule">
              <summary className="flex items-center justify-between gap-6 py-6 text-[clamp(19px,1.8vw,24px)] font-semibold text-white">
                {f.q}
                <span className="faq-plus grid h-10 w-10 shrink-0 place-items-center rounded-full border border-rule text-[22px] text-lamp transition-transform duration-500" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="max-w-[62ch] pb-7 text-[17px] leading-relaxed text-mist">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
