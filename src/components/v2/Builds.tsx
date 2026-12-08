import Image from "next/image";
import { builds } from "@/content";

// Every other build, in one long row. Desktop: the section pins and the row slides sideways as you scroll
// (motion engine: [data-hscroll]). Phones: a swipeable row.
export function Builds() {
  return (
    <section data-hscroll className="relative overflow-hidden border-y border-line bg-night-2 lg:h-[100svh]" aria-labelledby="builds-title">
      <div className="flex h-full flex-col justify-center py-[clamp(70px,9vw,120px)] lg:py-0">
        <div className="wrap flex flex-wrap items-end justify-between gap-4">
          <h2 id="builds-title" className="text-[clamp(34px,4.4vw,68px)] font-semibold leading-[1] tracking-[-0.04em]">
            More things I&apos;ve <span className="em">built.</span>
          </h2>
          <p className="max-w-[36ch] text-[16px] text-dim">Sites, funnels and apps for {builds.length} more brands, delivered with Graydots.</p>
        </div>
        <ul data-track data-cursor="drag" className="mt-10 flex w-max gap-5 px-[var(--pad)] max-lg:w-auto max-lg:snap-x max-lg:snap-mandatory max-lg:overflow-x-auto max-lg:pb-4 lg:mt-14 lg:gap-7">
          {builds.map((b, i) => (
            <li key={b.name} data-hcard className="w-[78vw] flex-none snap-start sm:w-[46vw] lg:w-[clamp(380px,34vw,560px)]">
              <div className="overflow-hidden rounded-[16px] border border-white/10 bg-night">
                <div className="aspect-[16/11] overflow-hidden">
                  <Image src={b.src} alt={b.alt} width={b.w} height={b.h} sizes="(min-width: 1024px) 34vw, 78vw" className="h-full w-full object-cover" />
                </div>
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-4">
                <h3 className="text-[20px] font-semibold tracking-[-0.02em] md:text-[24px]">{b.name}</h3>
                <span className="text-[14px] tabular-nums text-dim">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <p className="mt-1 text-[15px] text-dim">{b.what}</p>
            </li>
          ))}
        </ul>
        <div className="wrap mt-10 hidden lg:block">
          <div className="h-px w-full bg-line"><div data-progress className="h-px origin-left bg-cobalt-2" /></div>
        </div>
      </div>
    </section>
  );
}
