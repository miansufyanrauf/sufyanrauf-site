import Link from "next/link";
import { Logo } from "./Logo";
import { Clock } from "./Clock";
import { bookingHref, site } from "@/content";

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-6 px-[var(--pad)] py-5 text-[15px] text-white mix-blend-difference">
      <Link href="/" className="flex items-center gap-3 font-bold" aria-label={`${site.name}, home`}>
        <Logo className="h-7 w-auto" title="" />
        <span className="hidden [font-stretch:80%] text-[17px] sm:inline">{site.name}</span>
      </Link>
      <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
        <Link href="/#work" className="opacity-80 hover:opacity-100">Work</Link>
        <Link href="/#how" className="opacity-80 hover:opacity-100">How it works</Link>
        <Link href="/#about" className="opacity-80 hover:opacity-100">About</Link>
      </nav>
      <div className="flex items-center gap-5">
        <span className="hidden items-center gap-2 text-[13px] lg:flex">
          <i className="h-2 w-2 rounded-full bg-white" aria-hidden="true" />
          {site.city} <Clock zone={site.timeZone} />
        </span>
        <a href={bookingHref} className="rounded-full border border-white/60 px-4 py-2 text-[14px] font-semibold hover:bg-white hover:text-black">
          Book a call
        </a>
      </div>
    </header>
  );
}
