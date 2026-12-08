import { Clock, VisitorTime } from "./Clock";
import { site } from "@/content";

// Colophon, as printed at the back of a magazine.
export function Footer() {
  return (
    <footer className="relative bg-ink px-[var(--pad)] pb-24 pt-10 text-[#9d968a] min-[900px]:pb-10">
      <div className="mono grid gap-6 border-t border-[#3a3633] pt-6 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p>Write to</p>
          <a href={`mailto:${site.email}`} className="ul mt-2 block text-paper normal-case tracking-normal text-[15px] font-sans">{site.email}</a>
        </div>
        <div>
          <p>Printed in {site.city}</p>
          <p className="mt-2 text-paper"><Clock zone={site.timeZone} /> there</p>
          <p className="mt-1"><VisitorTime /></p>
        </div>
        <div>
          <p>{site.socials.length ? "Elsewhere" : "Based in"}</p>
          {site.socials.length ? (
            <ul className="mt-2 flex flex-wrap gap-x-4">
              {site.socials.map((s) => (
                <li key={s.href}><a className="ul text-paper" href={s.href} rel="me noopener">{s.label}</a></li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-paper">{site.city}, {site.country}</p>
          )}
        </div>
        <div className="lg:text-right">
          <p>© {new Date().getFullYear()} {site.fullName}</p>
          <a href="#main" className="ul mt-2 inline-block text-paper">Back to the cover</a>
        </div>
      </div>
    </footer>
  );
}
