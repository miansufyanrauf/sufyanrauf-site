import { Clock, VisitorTime } from "./Clock";
import { Logo } from "./Logo";
import { site } from "@/content";

export function Footer() {
  const year = 2026;
  return (
    <footer className="overflow-hidden border-t border-rule bg-night pt-16">
      <div className="wrap grid gap-10 pb-10 text-[15px] md:grid-cols-3">
        <div>
          <p className="text-dim">Email</p>
          <a className="link mt-2 inline-block text-white" href={`mailto:${site.email}`}>{site.email}</a>
        </div>
        <div>
          <p className="text-dim">Local time</p>
          <p className="mt-2 text-white">
            <Clock zone={site.timeZone} /> in {site.city}
          </p>
          <p className="mt-1 text-mist"><VisitorTime /></p>
        </div>
        <div>
          <p className="text-dim">{site.socials.length ? "Elsewhere" : "Based in"}</p>
          {site.socials.length ? (
            <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
              {site.socials.map((s) => (
                <li key={s.href}><a className="link text-white" href={s.href} rel="me noopener">{s.label}</a></li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-white">{site.city}, {site.country}</p>
          )}
        </div>
      </div>
      <div className="relative select-none px-[var(--pad)]" aria-hidden="true">
        <p className="display whitespace-nowrap text-[min(20vw,288px)] leading-[0.78] text-white [font-stretch:62%]">Sufyan Rauf</p>
      </div>
      <div className="wrap flex items-center justify-between gap-4 py-6 text-[13px] text-dim">
        <span className="flex items-center gap-3"><Logo className="h-4 w-auto text-mist" title="" />© {year} {site.fullName}</span>
        <a href="#main" className="link">Back to top</a>
      </div>
    </footer>
  );
}
