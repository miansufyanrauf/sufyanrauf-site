"use client";
import { useEffect, useRef, useState } from "react";
import { getGsap } from "@/lib/motion";
import { Reveal } from "../motion/Reveal";

// Illustration only. Names and times are examples, labelled as such on the page.
const stages = [
  { key: "Ad", name: "Clicks an ad", body: 'Searches "house demolition quote" and taps your Google ad.', clock: "0:00:00" },
  { key: "Form", name: "Fills the form", body: "Name, phone, the job. And the form actually delivers.", clock: "0:00:12" },
  { key: "CRM", name: "Lands in GoHighLevel", body: "A webhook drops the lead straight into your pipeline.", clock: "0:00:13" },
  { key: "SMS", name: "Gets a reply in seconds", body: "A text and an email go out before they've closed the tab.", clock: "0:00:47" },
  { key: "Call", name: "Books a call", body: "They pick a time on your calendar. No phone tag.", clock: "Thu 10:30 am" },
  { key: "Won", name: "Becomes a job", body: "The quote is won and shows up in Monday's lead report.", clock: "Booked" },
];

function Panel({ i }: { i: number }) {
  const card = "rounded-2xl bg-white p-5 text-ink shadow-[0_30px_60px_-30px_rgba(13,19,48,.45)] md:p-7";
  switch (i) {
    case 0:
      return (
        <div className={card}>
          <div className="flex items-center gap-3 rounded-full border border-[#dfe3f0] px-4 py-2.5 text-[15px] text-[#3a4370]">
            <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" strokeWidth="2.5" /><path d="M15 15l6 6" stroke="currentColor" strokeWidth="2.5" /></svg>
            house demolition quote near me
          </div>
          <div className="mt-5 rounded-xl border-2 border-cobalt/80 p-4">
            <p className="text-[13px] font-bold">Sponsored</p>
            <p className="mt-1 text-[13px] text-[#4a527c]">exampledemolition.com.au</p>
            <p className="mt-1 text-[20px] font-semibold leading-tight text-[#1a3bd6]">Free demolition quotes, fast | Example Demolition</p>
            <p className="mt-1 text-[14px] leading-snug text-[#4a527c]">Licensed, insured, fully cleared sites. Get a quote today.</p>
          </div>
          <div className="mt-3 space-y-2 opacity-50" aria-hidden="true">
            <div className="h-3 w-2/3 rounded bg-[#e3e7f3]" />
            <div className="h-3 w-1/2 rounded bg-[#e3e7f3]" />
          </div>
        </div>
      );
    case 1:
      return (
        <div className={card}>
          <p className="text-[22px] font-bold [font-stretch:85%]">Get a free quote</p>
          {[["Name", "Jason"], ["Phone", "04•• ••• 218"], ["Job", "House demolition"]].map(([l, v]) => (
            <div key={l} className="mt-3">
              <p className="text-[13px] text-[#6a729a]">{l}</p>
              <p className="mt-1 rounded-lg border border-[#d5dbee] px-3 py-2.5 text-[16px]">{v}</p>
            </div>
          ))}
          <p className="mt-5 rounded-lg bg-cobalt px-4 py-3 text-center font-bold text-white">Get my quote</p>
        </div>
      );
    case 2:
      return (
        <div className={`${card} grid grid-cols-2 gap-2.5 text-[12px] sm:grid-cols-4`}>
          {["New lead", "Contacted", "Booked", "Won"].map((c, k) => (
            <div key={c} className="rounded-lg bg-[#eef1f9] p-2">
              <p className="mb-2 font-bold text-[#3a4370]">{c}</p>
              {k === 0 && (
                <div className="mb-2 rounded-md border-2 border-lamp bg-white p-2 shadow-sm">
                  <p className="font-bold">Jason</p>
                  <p className="text-[#6a729a]">Google Ads · just now</p>
                </div>
              )}
              {Array.from({ length: [1, 2, 1, 2][k] }).map((_, n) => (
                <div key={n} className="mb-2 h-10 rounded-md bg-white/70" aria-hidden="true" />
              ))}
            </div>
          ))}
        </div>
      );
    case 3:
      return (
        <div className={`${card} mx-auto max-w-[380px]`}>
          <p className="text-center text-[13px] text-[#6a729a]">Text message · now</p>
          <p className="mt-3 max-w-[85%] rounded-2xl rounded-bl-md bg-[#e9ecf8] px-4 py-3 text-[15px] leading-snug">
            Hi Jason, thanks for your demolition quote request. When&apos;s a good time for a quick call today?
          </p>
          <p className="ml-auto mt-2 w-fit rounded-2xl rounded-br-md bg-cobalt px-4 py-3 text-[15px] text-white">After 2 works</p>
          <p className="mt-4 rounded-lg border border-[#d5dbee] px-3 py-2 text-[13px] text-[#4a527c]">
            Email sent: &ldquo;We got your quote request&rdquo;
          </p>
        </div>
      );
    case 4:
      return (
        <div className={card}>
          <p className="text-[18px] font-bold">Calendar</p>
          <div className="mt-3 grid grid-cols-5 gap-1.5 text-center text-[12px]">
            {["Mon", "Tue", "Wed", "Thu", "Fri"].map((d, k) => (
              <div key={d}>
                <p className="mb-1.5 font-semibold text-[#4a527c]">{d}</p>
                {[0, 1, 2, 3].map((r) =>
                  k === 3 && r === 1 ? (
                    <p key={r} className="mb-1.5 flex h-12 flex-col justify-center rounded-md bg-lamp px-1 font-bold leading-tight text-night">
                      10:30<span className="font-medium">Jason</span>
                    </p>
                  ) : (
                    <p key={r} className={`mb-1.5 h-12 rounded-md ${(k + r) % 3 === 0 ? "bg-[#dfe4f5]" : "bg-[#f1f3fa]"}`} />
                  ),
                )}
              </div>
            ))}
          </div>
        </div>
      );
    default:
      return (
        <div className={`${card} relative overflow-hidden`}>
          <p className="text-[18px] font-bold">Monday lead report</p>
          <div className="mt-3 divide-y divide-[#e3e7f3] text-[14px]">
            {[["Jason", "Google Ads", "Won"], ["Lead", "Meta Ads", "Booked"], ["Lead", "Google Ads", "Contacted"]].map(([a, b, c], k) => (
              <div key={k} className={`grid grid-cols-3 py-2.5 ${k ? "opacity-40" : "font-semibold"}`}>
                <span>{a}</span><span>{b}</span><span className="text-right">{c}</span>
              </div>
            ))}
          </div>
          <span className="stamp absolute bottom-5 right-5 rounded-lg border-4 border-cobalt px-3 py-0.5 text-[34px] font-extrabold uppercase text-cobalt [font-stretch:70%] mix-blend-multiply">
            Booked
          </span>
        </div>
      );
  }
}

export function LeadStory() {
  const root = useRef<HTMLElement>(null);
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mq = window.matchMedia("(min-width: 900px)");
    if (!mq.matches) return;
    const { ScrollTrigger } = getGsap();
    const st = ScrollTrigger.create({
      trigger: el.querySelector("[data-pin-area]"),
      start: "top top",
      end: "bottom bottom",
      onUpdate: (s) => {
        el.style.setProperty("--story-p", String(s.progress));
        setStage(Math.min(stages.length - 1, Math.floor(s.progress * stages.length)));
      },
    });
    return () => st.kill();
  }, []);

  return (
    <section ref={root} id="story" aria-labelledby="story-title" className="curve-top relative bg-paper text-ink">
      {/* Desktop: pinned while the lead travels */}
      <div data-pin-area className="hidden h-[460vh] min-[900px]:block">
        <div className="sticky top-0 flex h-[100svh] flex-col justify-center">
          <div className="wrap grid w-full grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-center gap-[clamp(32px,5vw,90px)]">
            <div>
              <Reveal lines={["Watch a lead", "become a job"]} className="display h2 text-ink" id="story-title" />
              <p className="lede mt-6 text-[#3a4370]">One enquiry, followed from the first click to the job on the calendar. Keep scrolling to move it along.</p>
              <p className="mt-10 text-[13px] text-[#6a729a]">Time since the click</p>
              <p className="mt-1 text-[clamp(40px,4.4vw,72px)] font-extrabold tabular-nums leading-none text-cobalt [font-stretch:125%]" aria-live="polite">
                {stages[stage].clock}
              </p>
            </div>
            <div className="relative aspect-[5/4] w-full">
              {stages.map((s, i) => (
                <div key={s.key} className="story-panel flex items-center" data-on={i === stage} aria-hidden={i !== stage}>
                  <div className="w-full"><Panel i={i} /></div>
                </div>
              ))}
            </div>
          </div>
          <ol className="wrap mt-[clamp(20px,4vh,48px)] grid w-full grid-cols-6 gap-4">
            {stages.map((s, i) => (
              <li key={s.key} className="story-stage relative" data-state={i < stage ? "done" : i === stage ? "now" : "todo"}>
                <span className="story-dot relative z-10 grid h-11 w-11 place-items-center rounded-full border-2 border-cobalt bg-paper text-[12px] font-bold text-cobalt transition-colors duration-300">
                  {s.key}
                </span>
                <p className="mt-3 text-[16px] font-bold [font-stretch:90%]">{s.name}</p>
                <p className="mt-1 text-[14px] leading-snug text-[#4a527c]">{s.body}</p>
              </li>
            ))}
          </ol>
          <p className="wrap mt-6 w-full text-[13px] text-[#6a729a]">Illustration of the flow. Names and times are examples, not client data.</p>
        </div>
      </div>

      {/* Phones and tablets: a simple sequence, no pinning */}
      <div className="wrap py-[clamp(70px,12vw,120px)] min-[900px]:hidden">
        <Reveal lines={["Watch a lead", "become a job"]} className="display h2 text-ink" />
        <p className="lede mt-5 text-[#3a4370]">One enquiry, followed from the first click to the job on the calendar.</p>
        <ol className="mt-12 space-y-12">
          {stages.map((s, i) => (
            <li key={s.key} className="grid grid-cols-[44px_minmax(0,1fr)] gap-x-4">
              <span className={`grid h-11 w-11 place-items-center rounded-full text-[12px] font-bold ${i === stages.length - 1 ? "bg-lamp text-night" : "bg-cobalt text-white"}`}>{s.key}</span>
              <div>
                <p className="text-[18px] font-bold [font-stretch:90%]">{s.name}</p>
                <p className="mt-1 text-[15px] leading-snug text-[#4a527c]">{s.body}</p>
                <p className="mt-1 text-[13px] font-semibold tabular-nums text-cobalt">{s.clock}</p>
              </div>
              <div className="story-panel col-span-2 mt-5" data-on="true" style={{ position: "relative" }}>
                <Panel i={i} />
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-10 text-[13px] text-[#6a729a]">Illustration of the flow. Names and times are examples, not client data.</p>
      </div>
    </section>
  );
}
