import { brands } from "@/content";

// A plain, printed list of brand names, like a masthead's "in this issue" strip. No motion.
export function Brands() {
  return (
    <section aria-label="Brands I've worked with" className="relative z-[1] border-y-[1.5px] border-ink bg-ink px-[var(--pad)] py-5 text-paper">
      <p className="mono mb-3 text-[#a59d90]">Brands I&apos;ve worked with, directly and with my team at Graydots</p>
      <ul className="flex flex-wrap items-baseline gap-x-1 gap-y-1.5 text-[clamp(15px,1.7vw,24px)] leading-tight">
        {brands.map((b, i) => (
          <li key={b} className="whitespace-nowrap">
            <span className={i % 4 === 1 ? "serif font-semibold italic" : "font-extrabold uppercase [font-stretch:72%]"}>{b}</span>
            {i < brands.length - 1 && <span className="mx-2 text-red-bright" aria-hidden="true">✶</span>}
          </li>
        ))}
      </ul>
    </section>
  );
}
