import Link from "next/link";
import cover from "../../../public/images/cover-bw.jpg";
import { bookingHref, offer, projects, proof, site } from "@/content";
import { Masthead } from "./Masthead";
import { Halftone } from "./Halftone";
import { Barcode } from "./Bits";
import { Magnetic } from "../motion/Magnetic";

export function Cover() {
  const monash = projects[0];
  return (
    <section data-cover className="page page-stick grid grid-cols-[minmax(0,1fr)] grid-rows-[auto_auto_1fr_auto]" aria-labelledby="cover-title">
      <div className="mono flex flex-wrap justify-between gap-x-6 gap-y-1">
        <span>Issue No. 01</span>
        <span className="max-sm:hidden">The lead generation issue</span>
        <span>{site.city} · AU · US · UK · CA</span>
      </div>

      <h1 id="cover-title" className="mt-2">
        <Masthead text={site.name} />
        <span className="sr-only">, {site.role.toLowerCase()}</span>
      </h1>

      <div className="mt-4 grid gap-x-[var(--pad)] gap-y-8 md:mt-[clamp(12px,1.6vw,24px)] md:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] md:grid-rows-[auto_1fr]">
        {/* Offer: first thing a cold visitor reads */}
        <div className="rise md:col-start-1" style={{ animationDelay: ".35s" }}>
          <p className="head text-[clamp(44px,5.6vw,98px)]">
            Your ads are working. Your <i className="text-red">follow&#8209;up</i> isn&apos;t.
          </p>
          <p className="mt-5 max-w-[42ch] text-[clamp(16px,1.25vw,19px)] leading-relaxed">{site.subhead}</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Magnetic>
              <a href={bookingHref} data-book="cover_button" className="btn">{offer.cta} <span aria-hidden="true">→</span></a>
            </Magnetic>
            <Link href="#index" className="ul text-[16px] font-semibold">See the work</Link>
          </div>
        </div>

        {/* Photo */}
        <div className="relative md:col-start-2 md:row-span-2 md:row-start-1">
          <Halftone
            image={cover}
            alt="Sufyan Rauf at his desk, with a CRM pipeline and a funnel dashboard on his monitors"
            sizes="(min-width: 768px) 55vw, 100vw"
            priority
            density={230}
            fx={0.35}
            fy={0.1}
            coarsenOnScroll
            className="aspect-[4/3.4] w-full md:aspect-auto md:h-full md:min-h-[52vh]"
          />
          <a
            href={bookingHref} data-book="cover_sticker"
            className="slap absolute right-[5%] top-[6%] z-10 grid aspect-square w-[clamp(100px,10vw,150px)] place-items-center rounded-full bg-red text-center text-[clamp(15px,1.5vw,21px)] font-extrabold uppercase leading-none text-paper [font-stretch:80%] [rotate:12deg] hover:bg-ink"
            style={{ animationDelay: "1.1s" }}
          >
            Free<br />lead-leak<br />check
          </a>
        </div>

        {/* Cover lines */}
        <div className="grid content-end gap-5 sm:grid-cols-2 md:col-start-1 md:row-start-2">
          <Link href="#feature" className="group block">
            <b className="serif block text-[clamp(30px,2.8vw,46px)] font-extrabold italic leading-none tracking-[-0.03em] text-red">{monash.result?.big} a month</b>
            <span className="mt-1.5 block text-[15px] leading-snug">Quote requests and calls for {monash.name}, after a hidden leak was fixed. <span className="font-bold text-red group-hover:underline">Read it ↓</span></span>
          </Link>
          <Link href="#index" className="group block">
            <b className="serif block text-[clamp(30px,2.8vw,46px)] font-extrabold italic leading-none tracking-[-0.03em]">17+ US companies</b>
            <span className="mt-1.5 block text-[15px] leading-snug">Clients in {proof.countries.length} countries. <span className="font-bold text-red group-hover:underline">See the work ↓</span></span>
          </Link>
        </div>
      </div>

      <div className="mt-6 flex items-end justify-between gap-4 border-t-[1.5px] border-ink pt-3">
        <p className="mono max-w-[40ch]">{site.pitch}</p>
        <div className="flex shrink-0 items-end gap-3">
          <Barcode text="sufyanrauf.com" className="h-10 w-auto max-sm:hidden" />
          <span className="mono">sufyanrauf.com</span>
        </div>
      </div>
    </section>
  );
}
