import Image from "next/image";
import me from "../../../public/images/me.jpg";
import { bookingHref, offer, site } from "@/content";
import { Clock } from "../Clock";
import { Magnetic } from "../motion/Magnetic";
import { NameMarquee } from "./NameMarquee";

// The hero is the first stage of the lead machine: the particle core (machine.js, on the fixed canvas)
// sits to the right on desktop and above the copy on phones. Until it starts, a soft glow holds its place.
// Entrance is CSS (runs before any script); the scroll-away is the motion engine ([data-hero-*]).
export function Hero() {
  return (
    <section data-hero className="relative isolate flex min-h-[100svh] flex-col overflow-hidden" aria-labelledby="hero-title">
      <div className="core-glow pointer-events-none absolute left-1/2 top-[28svh] -z-10 size-[80vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(61,90,254,.35),rgba(61,90,254,0)_65%)] md:left-[74%] md:top-1/2 md:size-[46vw]" aria-hidden="true" />

      <div data-hero-name className="relative order-last select-none overflow-hidden pb-4 md:absolute md:inset-x-0 md:bottom-[clamp(16px,3vh,40px)] md:z-0 md:pb-0" aria-hidden="true">
        <div className="hero-name display whitespace-nowrap text-[clamp(84px,15.5vw,280px)] leading-[0.86] text-fg/90">
          <NameMarquee text={site.name} />
        </div>
      </div>

      <div data-hero-copy className="wrap relative z-[2] mt-auto pb-6 pt-[50svh] md:mt-0 md:flex md:flex-1 md:flex-col md:justify-center md:pb-[clamp(150px,15vw,260px)] md:pt-28">
        <h1 id="hero-title" className="max-w-[640px] md:max-w-[min(860px,56vw)]">
          <span className="hero-in mb-6 flex items-center gap-3">
            <Image src={me} alt="Sufyan Rauf" width={40} height={40} priority className="size-10 rounded-full object-cover object-top ring-1 ring-white/20" />
            <span className="eyebrow">{site.name} · Lead generation specialist</span>
          </span>
          <span className="hero-lines display block text-[clamp(46px,6.4vw,108px)]">
            <span className="hl"><span style={{ "--i": 0 } as React.CSSProperties}>Your ads are</span></span>
            <span className="hl"><span style={{ "--i": 1 } as React.CSSProperties}>working. Your</span></span>
            <span className="hl"><span style={{ "--i": 2 } as React.CSSProperties}><span className="em whitespace-nowrap text-cobalt-2">follow-up</span> isn&apos;t.</span></span>
          </span>
        </h1>
        <p className="hero-in lede mt-7 max-w-[44ch] text-fg/80 [--d:420ms]">
          I build the whole system that turns ad clicks into customers: Google and Meta ads, websites and funnels, the CRM and instant follow-up. You work with me directly.
        </p>
        <div className="hero-in mt-8 flex flex-wrap items-center gap-3 [--d:520ms]">
          <Magnetic>
            <a href={bookingHref} data-book="cover_button" className="btn">
              <span className="lbl"><span className="roll">{offer.cta}</span></span> <span className="arrow" aria-hidden="true">→</span>
            </a>
          </Magnetic>
          <Magnetic>
            <a href="#work" className="btn-ghost"><span className="lbl"><span className="roll">See the results</span></span></a>
          </Magnetic>
        </div>
        <p className="hero-in mt-6 flex items-center gap-2 text-[14px] text-dim [--d:620ms]">
          <span className="relative inline-flex h-2 w-2"><span className="absolute inset-0 animate-ping rounded-full bg-go opacity-60" /><span className="relative h-2 w-2 rounded-full bg-go" /></span>
          <span>{site.city}, <Clock zone={site.timeZone} className="min-w-[6ch]" /> · working with clients in Australia, the US, the UK and Canada</span>
        </p>
      </div>
      <p className="pointer-events-none absolute bottom-[clamp(140px,17vw,300px)] right-[var(--pad)] hidden text-right text-[13px] leading-snug text-dim md:block" aria-hidden="true">
        Every dot is a lead.<br />Scroll to run the machine.
      </p>
    </section>
  );
}
