import Link from "next/link";
import { Logo } from "./Logo";
import { bookingHref, site } from "@/content";

// A small ink pill that floats at the top (bottom on phones). Hidden while the cover is on screen.
export function Header() {
  return (
    <header
      id="site-nav"
      data-hidden="false"
      className="fixed left-1/2 z-50 -translate-x-1/2 transition-[opacity,translate] duration-500 ease-[var(--ease-out-expo)] max-[899px]:bottom-3 min-[900px]:top-3 data-[hidden=true]:pointer-events-none data-[hidden=true]:opacity-0 max-[899px]:data-[hidden=true]:translate-y-20 min-[900px]:data-[hidden=true]:-translate-y-20"
    >
      <nav aria-label="Main" className="mono flex items-center gap-1 rounded-full border border-[#3a3633] bg-ink p-1.5 text-paper shadow-[0_10px_30px_-10px_rgba(0,0,0,.5)]">
        <Link href="/" className="grid h-9 w-11 place-items-center rounded-full hover:bg-[#2c2a28]" aria-label={`${site.name}, home`}>
          <Logo className="h-4 w-auto" title="" />
        </Link>
        <Link href="/#index" className="rounded-full px-3.5 py-2.5 hover:bg-[#2c2a28]">Work</Link>
        <Link href="/#classifieds" className="hidden rounded-full px-3.5 py-2.5 hover:bg-[#2c2a28] sm:block">Services</Link>
        <Link href="/#editor" className="hidden rounded-full px-3.5 py-2.5 hover:bg-[#2c2a28] sm:block">About</Link>
        <a href={bookingHref} data-book="header" className="whitespace-nowrap rounded-full bg-red px-4 py-2.5 hover:bg-[#93203a]">Free check</a>
      </nav>
    </header>
  );
}
