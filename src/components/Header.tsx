import Link from "next/link";
import { Logo } from "./Logo";
import { HeaderState } from "./HeaderState";
import { bookingHref, site } from "@/content";

// Desktop: a bar across the top that turns into a compact pill once you scroll.
// Phones: a pill at the bottom, within thumb reach.
export function Header() {
  return (
    <header id="site-nav" data-scrolled="false" data-hidden="false" className="group/nav fixed inset-x-0 z-50 max-[767px]:bottom-3 md:top-0">
      <HeaderState />
      <div className="mx-auto flex items-center justify-between transition-all duration-700 ease-[var(--ease-out-expo)] max-[767px]:w-fit max-[767px]:translate-y-0 max-[767px]:group-data-[hidden=true]/nav:translate-y-24 md:px-[var(--pad)] md:py-5 md:group-data-[scrolled=true]/nav:py-3">
        <Link href="/" className="hidden items-center gap-3 md:flex" aria-label={`${site.name}, home`}>
          <Logo className="h-5 w-auto text-fg" title="" />
          <span className="text-[16px] font-semibold tracking-[-0.01em]">{site.name}</span>
        </Link>
        <nav aria-label="Main" className="flex items-center gap-1 rounded-full border border-white/10 bg-night/70 p-1.5 text-[15px] font-medium backdrop-blur-xl max-[767px]:shadow-[0_12px_40px_-12px_rgba(0,0,0,.8)]">
          <Link href="/" className="grid h-10 w-11 place-items-center rounded-full hover:bg-white/10 md:hidden" aria-label={`${site.name}, home`}>
            <Logo className="h-4 w-auto text-fg" title="" />
          </Link>
          <Link href="/#work" className="rounded-full px-4 py-2.5 hover:bg-white/10">Work</Link>
          <Link href="/#services" className="hidden rounded-full px-4 py-2.5 hover:bg-white/10 sm:block">Services</Link>
          <Link href="/#about" className="hidden rounded-full px-4 py-2.5 hover:bg-white/10 sm:block">About</Link>
          <a href={bookingHref} data-book="header" className="whitespace-nowrap rounded-full bg-cobalt px-4 py-2.5 text-white transition-colors hover:bg-cobalt-2">Book a call</a>
        </nav>
      </div>
    </header>
  );
}
