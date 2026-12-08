import { faq } from "@/content";
import { JsonLd } from "@/components/JsonLd";

export function Faq() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <section id="faq" className="relative border-t border-line py-[clamp(90px,12vw,180px)]" aria-labelledby="faq-title">
      <JsonLd data={ld} />
      <div className="wrap grid gap-x-[6vw] gap-y-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div>
          <p className="eyebrow fade">Questions</p>
          <h2 id="faq-title" className="h2 fade mt-5">Good <span className="em">questions.</span></h2>
        </div>
        <div className="border-t border-line">
          {faq.map((f) => (
            <details key={f.q} className="group border-b border-line">
              <summary className="flex items-center justify-between gap-6 py-6 text-[clamp(19px,1.6vw,24px)] font-medium tracking-[-0.01em]">
                {f.q}
                <span className="plus grid size-9 flex-none place-items-center rounded-full border border-line text-[20px] transition-transform duration-500 ease-[var(--ease-out-expo)]" aria-hidden="true">+</span>
              </summary>
              <p className="max-w-[58ch] pb-7 text-[17px] leading-relaxed text-dim">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
