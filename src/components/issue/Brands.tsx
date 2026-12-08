import { brands } from "@/content";

// A wire-service style ticker of brand names, set in type rather than logos.
export function Brands() {
  const row = (hidden: boolean) => (
    <ul className="ticker-row" aria-hidden={hidden || undefined}>
      {brands.map((b, i) => (
        <li key={b} className={i % 3 === 1 ? "serif italic font-semibold" : "font-extrabold uppercase [font-stretch:70%]"}>
          {b}
          <span className="mx-[0.6em] text-red-bright" aria-hidden="true">✶</span>
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label="Brands I've worked with" className="relative z-[1] overflow-hidden border-y-[1.5px] border-ink bg-ink py-4 text-paper">
      <p className="mono mb-2 px-[var(--pad)] text-[#a59d90]">Brands I&apos;ve worked with, directly and through Graydots</p>
      <div className="ticker text-[clamp(22px,2.6vw,38px)] leading-none">
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}
