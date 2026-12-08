import Link from "next/link";
import { Clock, VisitorTime } from "./Clock";
import { bookingHref, site } from "@/content";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line">
      <div data-footer-reveal className="pb-28 pt-16 md:pb-10">
      <div className="wrap grid gap-10 text-[15px] sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-dim">Email</p>
          <a href={`mailto:${site.email}`} className="link mt-2 inline-block">{site.email}</a>
        </div>
        <div>
          <p className="text-dim">Local time in {site.city}</p>
          <p className="mt-2"><Clock zone={site.timeZone} /></p>
          <p className="mt-1 text-dim"><VisitorTime /></p>
        </div>
        <div>
          <p className="text-dim">{site.socials.length ? "Elsewhere" : "Based in"}</p>
          {site.socials.length ? (
            <ul className="mt-2 flex flex-wrap gap-x-4">
              {site.socials.map((s) => <li key={s.href}><a className="link" href={s.href} rel="me noopener">{s.label}</a></li>)}
            </ul>
          ) : (
            <p className="mt-2">{site.city}, {site.country}</p>
          )}
        </div>
        <div className="lg:text-right">
          <a href={bookingHref} data-book="footer" className="link">Book a free call</a>
          <p className="mt-2 text-dim">© {new Date().getFullYear()} {site.fullName}</p>
        </div>
      </div>
      <Link href="/" aria-label={`${site.name}, back to top`} className="wrap mt-16 block">
        <span data-letters className="display flex whitespace-nowrap text-[clamp(56px,18.2vw,330px)] leading-[0.8] text-fg/95" aria-hidden="true">
          {site.name.split("").map((c, i) => (
            <span key={i} className="letter" style={{ "--i": i } as React.CSSProperties}>
              <span>{c === " " ? "\u00a0" : c}</span>
            </span>
          ))}
        </span>
      </Link>
      </div>
    </footer>
  );
}
