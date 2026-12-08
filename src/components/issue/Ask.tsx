import { faq } from "@/content";
import { Folio } from "./Bits";
import { JsonLd } from "../JsonLd";

export function Ask() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <section id="ask" data-build className="page" aria-labelledby="ask-title">
      <JsonLd data={[ld]} />
      <Folio left="Ask Sufyan" page="20" />
      <h2 id="ask-title" className="pc head head-l" style={{ "--x": "-120px" } as React.CSSProperties}>Ask Sufyan.</h2>
      <div className="pc mt-7 gap-[var(--pad)] [column-rule:1px_solid_var(--color-rule)] md:columns-2" style={{ "--y": "160px" } as React.CSSProperties}>
        {faq.map((f) => (
          <div key={f.q} className="mb-6 break-inside-avoid">
            <h3 className="serif text-[24px] font-extrabold italic leading-tight">{f.q}</h3>
            <p className="mt-2 text-[16px] leading-relaxed">{f.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
