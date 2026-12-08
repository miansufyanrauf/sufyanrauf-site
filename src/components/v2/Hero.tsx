import Image from "next/image";
import hero from "../../../public/images/hero.jpg";
import heroCut from "../../../public/images/hero-cut.webp";
import { bookingHref, offer, site } from "@/content";
import { Clock } from "../Clock";
import { Magnetic } from "../motion/Magnetic";
import { NameMarquee } from "./NameMarquee";

// Full-bleed photo with Sufyan cut out on a layer above the running name, so the name passes behind him.
// Entrance is CSS (runs before any script); the scroll-away is the motion engine ([data-hero-*]).
export function Hero() {
  return (
    <section data-hero className="relative isolate flex min-h-[100svh] flex-col overflow-hidden" aria-labelledby="hero-title">
      <div data-hero-media className="absolute inset-x-0 top-0 -z-10 h-[64svh] origin-[70%_40%] md:inset-0 md:h-auto">
        <div data-gl className="hero-photo absolute inset-0">
          <Image
            src={hero}
            alt="Sufyan Rauf at his desk, with CRM pipeline and ad dashboards on two monitors"
            priority
            placeholder="blur"
            sizes="100vw"
            className="h-full w-full object-cover object-[74%_30%] md:object-[70%_center]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,8,11,.5)_0%,rgba(7,8,11,0)_30%,rgba(7,8,11,.25)_62%,#07080b_100%)] md:bg-[linear-gradient(90deg,#07080b_0%,rgba(7,8,11,.86)_30%,rgba(7,8,11,.15)_62%,rgba(7,8,11,0)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 hidden h-[22%] bg-[linear-gradient(180deg,rgba(7,8,11,0),#07080b)] md:block" />
        </div>
      </div>

      <div data-hero-name className="relative mt-10 select-none overflow-hidden pb-4 md:absolute md:inset-x-0 md:bottom-[clamp(16px,3vh,40px)] md:z-0 md:mt-0 md:pb-0" aria-hidden="true">
        <div className="hero-name display whitespace-nowrap text-[clamp(84px,15.5vw,280px)] leading-[0.86] text-fg">
          <NameMarquee text={site.name} />
        </div>
      </div>

      {/* Depth layer: same photo, only Sufyan, above the name. */}
      <div data-hero-media className="pointer-events-none absolute inset-0 z-[1] hidden origin-[70%_40%] md:block" aria-hidden="true">
        <div data-gl-cut className="hero-photo absolute inset-0">
          <Image src={heroCut} alt="" loading="lazy" sizes="100vw" className="h-full w-full object-cover object-[70%_center] [mask-image:linear-gradient(180deg,#000_80%,transparent_100%)]" />
        </div>
      </div>

      <div data-hero-copy className="wrap relative z-[2] order-first mt-auto pb-6 pt-[60svh] md:order-none md:mt-0 md:flex md:flex-1 md:flex-col md:justify-center md:pb-[clamp(150px,15vw,260px)] md:pt-28">
        <h1 id="hero-title" className="max-w-[640px] md:max-w-[min(860px,56vw)]">
          <span className="hero-in eyebrow mb-6 flex">{site.name} · Lead generation specialist</span>
          <span className="hero-lines display block text-[clamp(46px,6.4vw,108px)]">
            <span className="hl"><span style={{ "--i": 0 } as React.CSSProperties}>Your ads are</span></span>
            <span className="hl"><span style={{ "--i": 1 } as React.CSSProperties}>working. Your</span></span>
            <span className="hl"><span style={{ "--i": 2 } as React.CSSProperties}><span className="em whitespace-nowrap text-cobalt-2">follow-up</span> isn&apos;t.</span></span>
          </span>
        </h1>
        <p className="hero-in lede mt-7 max-w-[44ch] text-fg/80 [--d:420ms]">
          I build the whole system that turns ad clicks into booked jobs: Google and Meta ads, the website, the CRM and instant follow-up. You work with me directly.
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
    </section>
  );
}
