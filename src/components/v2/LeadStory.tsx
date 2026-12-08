"use client";

import { useEffect, useRef, useState } from "react";
import { Words } from "./Words";

// "Watch one lead become a job". The steps scroll past; the panel beside them (above them on
// phones) stays put and plays each step as it reaches the middle of the screen.
// The panel is an illustration of the system, not client data: it says so on the panel.

const steps = [
  { t: "0:00", title: "Someone searches and clicks your ad.", body: "Google and Meta ads aimed at people who want the job done now, not window shoppers." },
  { t: "0:18", title: "They fill in your form, and it actually arrives.", body: "Monash Demolition's form had silently stopped sending enquiries. Checking that is always step one." },
  { t: "0:19", title: "The lead lands in your CRM.", body: "Every enquiry in one pipeline, tagged with where it came from. Nothing sits in an inbox." },
  { t: "0:24", title: "They get a text within seconds.", body: "An instant SMS and email while they're still holding their phone, before they ring the next business." },
  { t: "2:10", title: "The call books itself.", body: "They pick a time that suits them. You get the booking in your calendar." },
  { t: "Mon", title: "You win the job, and see what it cost.", body: "A Monday lead report shows every lead, where it came from and how far it got." },
];

const cols = ["New lead", "Contacted", "Booked", "Won"];

export function LeadStory() {
  const [step, setStep] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setStep(Number((e.target as HTMLElement).dataset.i));
      },
      // Desktop: the middle of the screen. Phones: the middle of the space left under the panel.
      { rootMargin: matchMedia("(min-width: 1024px)").matches ? "-48% 0px -48% 0px" : "-72% 0px -24% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const on = (from: number, to = 99) => (step >= from && step <= to ? "on" : "");
  const col = step <= 2 ? 0 : step === 3 ? 1 : step === 4 ? 2 : 3;

  return (
    <section id="system" className="relative py-[clamp(90px,12vw,180px)]" aria-labelledby="story-title">
      <div className="wrap">
        <p className="eyebrow fade">How it works</p>
        <Words id="story-title" className="h2 mt-5 max-w-[14ch]" parts={["Watch one lead become a ", { em: "booked job." }]} />
        <p className="lede fade mt-6">Most businesses don&apos;t have a lead problem. They lose leads between the click and the call. This is the system I build to close that gap.</p>
      </div>

      <div className="wrap mt-[clamp(40px,6vw,90px)] grid gap-x-[6vw] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        {/* Panel: sticky. On phones it sits at the top while the steps scroll underneath. */}
        <div className="sticky top-0 z-10 -mx-[var(--pad)] self-start bg-night px-[var(--pad)] pb-2 pt-3 after:pointer-events-none after:absolute after:inset-x-0 after:top-full after:h-14 after:bg-[linear-gradient(#07080b,rgba(7,8,11,0))] lg:order-2 lg:top-[12vh] lg:mx-0 lg:bg-transparent lg:p-0 lg:after:hidden">
          <div className="stage relative overflow-hidden rounded-[22px] border border-line bg-night-2 shadow-[0_40px_120px_-40px_rgba(61,90,254,.35)]" data-step={step} aria-hidden="true">
            <div className="flex items-center justify-between border-b border-line px-4 py-3 text-[13px] text-dim md:px-5">
              <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-cobalt" />Lead timeline</span>
              <span className="tabular-nums text-fg">{steps[step].t}</span>
            </div>

            <div className="relative h-[clamp(150px,24svh,250px)] md:h-[260px]">
              {/* 0: the ad */}
              <div data-at className={`absolute inset-4 md:inset-6 ${on(0, 0)}`}>
                <div className="rounded-xl bg-white p-4 text-[#202124] md:p-5">
                  <p className="text-[12px]"><b>Sponsored</b> · yourbusiness.com.au</p>
                  <p className="mt-1 text-[17px] leading-snug text-[#1a0dab] md:text-[20px]">Demolition Quotes, Melbourne | Free Quote in 24 Hours</p>
                  <p className="mt-1 text-[13px] text-[#4d5156] md:text-[14px]">Licensed and insured. Garages, houses and strip-outs. Get your quote today.</p>
                </div>
                <div className="ml-auto mt-3 w-fit rounded-full bg-cobalt px-3 py-1.5 text-[12px] font-semibold text-white">Clicked</div>
              </div>
              {/* 1: the form */}
              <div data-at className={`absolute inset-4 md:inset-6 ${on(1, 1)}`}>
                <div className="rounded-xl bg-white p-4 text-[#111] md:p-5">
                  <p className="text-[15px] font-semibold md:text-[17px]">Get a free quote</p>
                  <div className="mt-3 grid grid-cols-2 gap-2 text-[13px]">
                    <span className="rounded-md border border-[#ddd] px-2.5 py-2">Jane M.</span>
                    <span className="rounded-md border border-[#ddd] px-2.5 py-2">04•• ••• 218</span>
                    <span className="col-span-2 rounded-md border border-[#ddd] px-2.5 py-2">Garage removal, back of the block</span>
                  </div>
                  <p className="mt-3 flex items-center justify-between text-[13px]"><span className="text-[#1e8e4f]">✓ Delivered</span><span className="rounded-md bg-[#111] px-3 py-1.5 font-semibold text-white">Send</span></p>
                </div>
              </div>
              {/* 2-5: the pipeline */}
              <div data-at className={`absolute inset-4 md:inset-6 ${on(2)}`}>
                <div className="grid h-full grid-cols-4 gap-1.5 md:gap-2.5">
                  {cols.map((c, i) => (
                    <div key={c} className={`rounded-lg border p-1.5 transition-colors duration-500 md:p-2 ${i === col ? "border-cobalt/60 bg-cobalt/10" : "border-line bg-night"}`}>
                      <p className="truncate text-[10px] font-medium text-dim md:text-[12px]">{c}</p>
                    </div>
                  ))}
                </div>
                <div
                  className="absolute top-[34px] w-[calc(25%-6px)] transition-[left] duration-700 ease-[var(--ease-out-expo)] md:top-[40px] md:w-[calc(25%-8px)]"
                  style={{ left: `calc(${col * 25}% + ${col === 0 ? 0 : 2}px)` }}
                >
                  <div className={`rounded-md p-2 text-[11px] leading-tight shadow-lg md:text-[13px] ${col === 3 ? "bg-go text-night" : "bg-white text-night"}`}>
                    <b className="block">Jane M.</b>
                    <span className="opacity-70">Garage removal</span>
                    <span className="mt-1 block text-[10px] opacity-60 md:text-[11px]">Google Ads</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom strip: SMS, calendar, won */}
            <div className="relative h-[clamp(92px,13svh,130px)] border-t border-line md:h-[150px]">
              <div data-at className={`absolute inset-3 flex flex-col justify-center gap-2 md:inset-5 ${on(3, 3)}`}>
                <p className="max-w-[85%] rounded-2xl rounded-bl-sm bg-[#2a2f3a] px-3 py-2 text-[13px] leading-snug md:text-[14px]">Hi Jane, thanks for your quote request for the garage removal. When suits you for a quick call?</p>
                <p className="ml-auto max-w-[70%] rounded-2xl rounded-br-sm bg-cobalt px-3 py-2 text-[13px] text-white md:text-[14px]">Tomorrow after 3 works</p>
              </div>
              <div data-at className={`absolute inset-3 flex items-center gap-4 md:inset-5 ${on(4, 4)}`}>
                <div className="grid h-16 w-16 flex-none place-items-center rounded-xl bg-white text-night md:h-20 md:w-20">
                  <span className="text-center leading-none"><span className="block text-[11px] font-semibold uppercase text-[#d93025]">Thu</span><span className="text-[26px] font-semibold md:text-[32px]">14</span></span>
                </div>
                <div>
                  <p className="text-[15px] font-semibold md:text-[17px]">Call booked: Thu, 3:30 pm</p>
                  <p className="text-[13px] text-dim">Added to your calendar. Reminder sent to Jane.</p>
                </div>
              </div>
              <div data-at className={`absolute inset-3 flex items-center justify-between gap-4 md:inset-5 ${on(5)}`}>
                <div>
                  <p className="text-[15px] font-semibold md:text-[17px]">Monday lead report</p>
                  <p className="text-[13px] text-dim">Every lead, its source and how far it got.</p>
                </div>
                <span className="rounded-full bg-go px-3 py-1.5 text-[13px] font-bold text-night md:text-[15px]">Job won</span>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-line px-4 py-2.5 text-[12px] text-dim md:px-5">
              <span>Illustration of the system, not client data</span>
              <span className="flex gap-1">{steps.map((_, i) => <span key={i} className={`h-1 w-4 rounded-full transition-colors ${i <= step ? "bg-cobalt" : "bg-line"}`} />)}</span>
            </div>
          </div>
        </div>

        {/* Steps */}
        <ol className="relative mt-6 lg:order-1 lg:mt-0">
          {steps.map((s, i) => (
            <li
              key={s.title}
              ref={(el) => {
                refs.current[i] = el;
              }}
              data-i={i}
              className={`flex min-h-[62svh] flex-col justify-center transition-opacity duration-500 lg:min-h-[78svh] ${i === step ? "opacity-100" : "opacity-75"}`}
            >
              <span className="text-[15px] font-medium tabular-nums text-[#8fa0ff]">{String(i + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}</span>
              <h3 className="mt-3 text-[clamp(28px,3.2vw,48px)] font-semibold leading-[1.05] tracking-[-0.03em]">{s.title}</h3>
              <p className="mt-4 max-w-[42ch] text-[18px] leading-relaxed text-dim">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
