import Image from "next/image";
import hero from "../../../public/images/hero.jpg";
import heroCut from "../../../public/images/hero-cut.webp";
import { bookingHref, offer, site } from "@/content";
import { Clock } from "../Clock";
import { Magnetic } from "../motion/Magnetic";
import { NameMarquee } from "./NameMarquee";

// Full-bleed photo, the headline on the left, the name running along the bottom.
// No JavaScript is needed for the first paint: the entrance is plain CSS.
export function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden" aria-labelledby="hero-title">
      <div className="hero-photo absolute inset-x-0 top-0 -z-10 h-[62svh] md:inset-0 md:h-auto">
        <Image
          src={hero}
          alt="Sufyan Rauf at his desk, with CRM pipeline and ad dashboards on two monitors"
          priority
          placeholder="blur"
          sizes="100vw"
          className="h-full w-full object-cover object-[74%_30%] md:object-[70%_center]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,8,11,.55)_0%,rgba(7,8,11,0)_30%,rgba(7,8,11,.2)_60%,#07080b_100%)] md:bg-[linear-gradient(90deg,#07080b_0%,rgba(7,8,11,.88)_30%,rgba(7,8,11,.2)_62%,rgba(7,8,11,0)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 hidden h-[22%] bg-[linear-gradient(180deg,rgba(7,8,11,0),#07080b)] md:block" />
      </div>

      {/* Depth: the same photo with only Sufyan cut out, stacked above the running name, so the name passes behind him. */}
      <div className="hero-photo pointer-events-none absolute inset-0 z-[1] hidden md:block" aria-hidden="true">
        <Image
          src={heroCut}
          alt=""
          loading="lazy"
          sizes="100vw"
          className="h-full w-full object-cover object-[70%_center] [mask-image:linear-gradient(180deg,#000_78%,transparent_100%)]"
        />
      </div>

      <div className="wrap relative z-[2] mt-auto pb-6 pt-[58svh] md:mt-0 md:flex md:flex-1 md:flex-col md:justify-center md:pb-[clamp(150px,15vw,260px)] md:pt-28">
        <h1 id="hero-title" className="hero-in max-w-[640px] md:max-w-[min(820px,54vw)]">
          <span className="eyebrow mb-5 flex">{site.name} · Lead generation specialist</span>
          <span className="display block text-[clamp(44px,6.2vw,104px)]">
            Your ads are working. Your <span className="em whitespace-nowrap text-cobalt-2">follow-up</span> isn&apos;t.
          </span>
        </h1>
        <p className="hero-in lede mt-6 max-w-[44ch] text-fg/80 [--d:120ms]">
          I build the whole system that turns ad clicks into booked jobs: Google and Meta ads, the website, the CRM and instant follow-up. You work with me directly.
        </p>
        <div className="hero-in mt-8 flex flex-wrap items-center gap-3 [--d:220ms]">
          <Magnetic>
            <a href={bookingHref} data-book="cover_button" className="btn">
              {offer.cta} <span className="arrow" aria-hidden="true">→</span>
            </a>
          </Magnetic>
          <a href="#work" className="btn-ghost">See the results</a>
        </div>
        <p className="hero-in mt-6 flex items-center gap-2 text-[14px] text-dim [--d:300ms]">
          <span className="relative inline-flex h-2 w-2"><span className="absolute inset-0 animate-ping rounded-full bg-go opacity-60" /><span className="relative h-2 w-2 rounded-full bg-go" /></span>
          {site.city}, <Clock zone={site.timeZone} className="min-w-[6ch]" /> · working with clients in Australia, the US, the UK and Canada
        </p>
      </div>

      <div className="relative mt-10 select-none overflow-hidden pb-4 md:absolute md:inset-x-0 md:bottom-[clamp(16px,3vh,40px)] md:z-0 md:mt-0 md:pb-0" aria-hidden="true">
        <div className="hero-in display whitespace-nowrap text-[clamp(84px,15.5vw,280px)] leading-[0.86] text-fg [--d:380ms]">
          <NameMarquee text={site.name} />
        </div>
      </div>
    </section>
  );
}
