import { brands } from "@/content";

// Real numbers only (see CLAUDE.md). Each one says where it comes from.
const stats = [
  { n: "$110K+", t: "total earnings in 120 days", s: "Excelerate You, with 200+ clients" },
  { n: "$80K+", t: "total earnings in 90 days", s: "Cabinets Liquidators" },
  { n: "17+", t: "US companies worked with", s: "Ads, CRM, funnels and automation" },
  { n: "5", t: "countries with clients", s: "Australia, US, UK, Canada, Pakistan" },
];

export function Proof() {
  return (
    <section aria-label="Results in numbers" className="relative border-t border-line">
      <ul className="wrap grid grid-cols-2 lg:grid-cols-4">
        {stats.map((x, i) => (
          <li
            key={x.n + x.t}
            className={`fade border-line py-8 pr-4 md:py-12 ${i % 2 ? "border-l pl-4 md:pl-8" : ""} ${i > 1 ? "border-t lg:border-t-0" : ""} ${i === 2 ? "lg:border-l lg:pl-8" : ""}`}
            style={{ "--d": `${i * 90}ms` } as React.CSSProperties}
          >
            <p className="display text-[clamp(48px,6vw,96px)] tabular-nums"><span data-count>{x.n}</span></p>
            <p className="mt-3 text-[17px] font-medium leading-snug">{x.t}</p>
            <p className="mt-1 text-[14px] text-dim">{x.s}</p>
          </li>
        ))}
      </ul>
      <div className="relative overflow-hidden border-y border-line py-5" aria-label="Brands I've worked with">
        <p className="sr-only">Brands I&apos;ve worked with: {brands.join(", ")}.</p>
        <div className="ticker flex w-max gap-10 whitespace-nowrap text-[18px] font-medium text-dim" aria-hidden="true">
          {[...brands, ...brands].map((b, i) => (
            <span key={i} className="flex items-center gap-10">{b}<span className="h-1.5 w-1.5 rounded-full bg-cobalt" /></span>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-night" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-night" />
      </div>
    </section>
  );
}
