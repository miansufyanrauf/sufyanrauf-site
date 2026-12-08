import { services } from "@/content";
import { Reveal } from "../motion/Reveal";

// Four services as an editorial list, not a grid of identical cards.
export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="curve-top bg-paper py-[clamp(90px,14vw,200px)] text-ink">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
          <Reveal lines={["One system,", "four parts"]} className="display h2" id="services-title" />
          <p className="lede text-[#3a4370]">
            Most businesses buy these separately and the leads fall through the gaps between them. I build them as one
            system, so a click can be followed all the way to a booked job.
          </p>
        </div>
        <ol className="mt-[clamp(48px,7vw,100px)] border-t-2 border-ink">
          {services.map((s, i) => (
            <li key={s.name} className="group grid gap-x-10 gap-y-4 border-b border-[#c9d0ea] py-[clamp(28px,4vw,52px)] md:grid-cols-[80px_minmax(0,1.1fr)_minmax(0,1fr)]">
              <span className="text-[15px] font-bold tabular-nums text-cobalt">0{i + 1}</span>
              <div>
                <h3 className="display text-[clamp(34px,4.2vw,64px)] transition-[font-stretch] duration-700 ease-[var(--ease-out-expo)] group-hover:[font-stretch:85%]">
                  {s.name}
                </h3>
                <p className="mt-4 max-w-[46ch] text-[17px] leading-relaxed text-[#3a4370]">{s.body}</p>
              </div>
              <ul className="flex flex-wrap content-start gap-2 md:pt-3">
                {s.items.map((it) => (
                  <li key={it} className="rounded-full border border-[#b9c2e6] px-3.5 py-1.5 text-[14px] font-medium">
                    {it}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
