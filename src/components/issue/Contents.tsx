import Link from "next/link";
import { Folio } from "./Bits";

const items = [
  { n: "04", href: "#feature", t: "The form that stopped talking", d: "Case study: Monash Demolition" },
  { n: "08", href: "#comic", t: "One lead, followed", d: "Ad, form, CRM, text, call, customer" },
  { n: "12", href: "#index", t: "The work, indexed", d: "Eight projects" },
  { n: "13", href: "#sheet", t: "Contact sheet", d: "Pages and funnels I've built" },
  { n: "14", href: "#worksheet", t: "The worksheet", d: "What slow replies cost you" },
  { n: "16", href: "#classifieds", t: "Classifieds", d: "What I do, in four ads" },
  { n: "18", href: "#editor", t: "From the editor", d: "Who I am, and how we'd work" },
  { n: "20", href: "#ask", t: "Ask Sufyan", d: "Questions people ask" },
  { n: "24", href: "#back", t: "Back cover", d: "Book a free discovery call" },
];

export function Contents() {
  return (
    <section id="contents" data-build className="page page-stick" aria-labelledby="contents-title">
      <Folio left="Contents" page="02" />
      <h2 id="contents-title" className="pc serif text-[clamp(64px,12vw,210px)] font-bold italic leading-[0.8] tracking-[-0.04em]" style={{ "--x": "-120px", "--r": "-4deg" } as React.CSSProperties}>
        In this issue
      </h2>
      <nav aria-label="Contents" className="mt-[clamp(24px,4vw,56px)] grid border-t-[1.5px] border-ink md:grid-cols-2 md:gap-x-[var(--pad)]">
        {items.map((it, i) => (
          <Link
            key={it.n}
            href={it.href}
            className="pc grid grid-cols-[auto_1fr] items-baseline gap-5 border-b border-rule py-4 transition-[background,padding] duration-500 hover:bg-paper-2 hover:pl-2.5"
            style={{ "--y": `${120 + i * 50}px`, "--r": `${i % 2 ? -3 : 3}deg` } as React.CSSProperties}
          >
            <span className="serif text-[clamp(42px,4.6vw,72px)] font-black leading-[0.8] text-red">{it.n}</span>
            <span>
              <b className="block text-[clamp(18px,1.5vw,23px)] font-bold [font-stretch:85%]">{it.t}</b>
              <span className="text-[15px] text-soft">{it.d}</span>
            </span>
          </Link>
        ))}
      </nav>
    </section>
  );
}
