"use client";
import { useId, useState } from "react";

// The cost of slow replies, worked out only from the visitor's own numbers.
// Starting values are placeholders for the sliders, not claims about anyone's business.
const fields = [
  { key: "leads", label: "Enquiries a month", min: 5, max: 300, step: 5, start: 40, fmt: (v: number) => `${v}` },
  { key: "missed", label: "Enquiries that wait too long or get no reply", min: 0, max: 80, step: 5, start: 30, fmt: (v: number) => `${v}%` },
  { key: "close", label: "Of the ones you answer, how many become jobs", min: 5, max: 80, step: 5, start: 25, fmt: (v: number) => `${v}%` },
  { key: "value", label: "Average job value", min: 500, max: 50000, step: 500, start: 5000, fmt: (v: number) => `$${v.toLocaleString("en-US")}` },
] as const;

type Key = (typeof fields)[number]["key"];

export function Calculator() {
  const id = useId();
  const [v, setV] = useState<Record<Key, number>>(
    Object.fromEntries(fields.map((f) => [f.key, f.start])) as Record<Key, number>,
  );
  const jobs = v.leads * (v.missed / 100) * (v.close / 100);
  const money = jobs * v.value;

  return (
    <section aria-labelledby={`${id}-t`} className="py-[clamp(90px,12vw,170px)]">
      <div className="wrap grid gap-[clamp(40px,6vw,100px)] lg:grid-cols-[1fr_1fr]">
        <div>
          <h2 id={`${id}-t`} className="display h2 text-white">What slow replies cost you</h2>
          <p className="lede mt-6 text-mist">
            Leads that wait go cold or call someone else. Put in your own numbers and see what the gap is worth each month.
          </p>
          <div className="mt-10 space-y-7">
            {fields.map((f) => {
              const pct = ((v[f.key] - f.min) / (f.max - f.min)) * 100;
              return (
                <div key={f.key}>
                  <div className="flex items-baseline justify-between gap-4">
                    <label htmlFor={`${id}-${f.key}`} className="text-[15px] text-mist">{f.label}</label>
                    <output htmlFor={`${id}-${f.key}`} className="text-[20px] font-bold tabular-nums text-white">{f.fmt(v[f.key])}</output>
                  </div>
                  <input
                    id={`${id}-${f.key}`}
                    type="range"
                    min={f.min}
                    max={f.max}
                    step={f.step}
                    value={v[f.key]}
                    style={{ "--p": `${pct}%` } as React.CSSProperties}
                    onChange={(e) => setV((o) => ({ ...o, [f.key]: Number(e.target.value) }))}
                  />
                </div>
              );
            })}
          </div>
        </div>
        <div className="flex flex-col justify-center rounded-[28px] border border-rule bg-night-2 p-[clamp(24px,4vw,56px)]" aria-live="polite">
          <p className="text-[15px] text-dim">Jobs you could be missing each month</p>
          <p className="mt-2 text-[clamp(56px,7vw,104px)] font-extrabold leading-none tabular-nums text-white [font-stretch:125%]">
            {jobs < 10 ? jobs.toFixed(1) : Math.round(jobs)}
          </p>
          <p className="mt-8 text-[15px] text-dim">Worth, in work you never got</p>
          <p className="mt-2 text-[clamp(56px,7vw,104px)] font-extrabold leading-none tabular-nums text-lamp [font-stretch:125%]">
            ${Math.round(money).toLocaleString("en-US")}
          </p>
          <p className="mt-8 border-t border-rule pt-6 text-[14px] leading-relaxed text-dim">
            Enquiries × share left waiting × your close rate × job value. Your arithmetic, not a promise: an instant reply
            gives those leads a chance, it doesn&apos;t guarantee them.
          </p>
        </div>
      </div>
    </section>
  );
}
