"use client";
import { useId, useState } from "react";
import { Folio } from "./Bits";

// The cost of slow replies, worked out only from the visitor's own numbers.
// Starting values are placeholders for the sliders, not claims about anyone's business.
const fields = [
  { key: "leads", label: "Enquiries you get a month", min: 5, max: 300, step: 5, start: 40, fmt: (v: number) => `${v}` },
  { key: "missed", label: "Share that wait too long or get no reply", min: 0, max: 80, step: 5, start: 30, fmt: (v: number) => `${v}%` },
  { key: "close", label: "Of the ones you answer, how many buy", min: 5, max: 80, step: 5, start: 25, fmt: (v: number) => `${v}%` },
  { key: "value", label: "What one customer is worth", min: 100, max: 50000, step: 100, start: 2000, fmt: (v: number) => `$${v.toLocaleString("en-US")}` },
] as const;
type Key = (typeof fields)[number]["key"];

export function Worksheet() {
  const id = useId();
  const [v, setV] = useState<Record<Key, number>>(Object.fromEntries(fields.map((f) => [f.key, f.start])) as Record<Key, number>);
  const lost = v.leads * (v.missed / 100) * (v.close / 100);
  const money = lost * v.value;
  return (
    <section id="worksheet" data-build className="page bg-card" aria-labelledby={`${id}-t`}>
      <Folio left="The worksheet" page="14" />
      <div className="grid gap-[var(--pad)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="pc" style={{ "--x": "-120px" } as React.CSSProperties}>
          <h2 id={`${id}-t`} className="head head-l">What slow replies cost you.</h2>
          <p className="serif mt-5 max-w-[34ch] text-[clamp(19px,1.6vw,24px)] italic leading-snug">Leads that wait go cold or buy from someone else. Fill in your own numbers.</p>
          <div className="mt-8 space-y-6">
            {fields.map((f, i) => (
              <div key={f.key} className="border-b border-ink pb-1">
                <div className="flex items-baseline justify-between gap-4">
                  <label htmlFor={`${id}-${f.key}`} className="text-[15px]"><span className="mono mr-2 text-red">Q{i + 1}</span>{f.label}</label>
                  <output htmlFor={`${id}-${f.key}`} className="serif text-[24px] font-bold italic tabular-nums text-red">{f.fmt(v[f.key])}</output>
                </div>
                <input
                  id={`${id}-${f.key}`}
                  type="range"
                  min={f.min}
                  max={f.max}
                  step={f.step}
                  value={v[f.key]}
                  style={{ "--p": `${((v[f.key] - f.min) / (f.max - f.min)) * 100}%` } as React.CSSProperties}
                  onChange={(e) => setV((o) => ({ ...o, [f.key]: Number(e.target.value) }))}
                />
              </div>
            ))}
          </div>
        </div>
        <div className="pc flex flex-col justify-center border-[3px] border-double border-ink bg-paper p-[clamp(22px,3.4vw,48px)]" style={{ "--x": "140px", "--r": "3deg" } as React.CSSProperties} aria-live="polite">
          <p className="mono">Answer</p>
          <p className="mt-3 text-[17px]">Customers you could be missing each month</p>
          <p className="serif text-[clamp(72px,8vw,136px)] font-black leading-[0.9] tabular-nums">{lost < 10 ? lost.toFixed(1) : Math.round(lost)}</p>
          <p className="mt-6 text-[17px]">Worth, in sales you never made</p>
          <p className="serif text-[clamp(56px,7vw,120px)] font-black leading-[0.9] tabular-nums text-red">${Math.round(money).toLocaleString("en-US")}</p>
          <p className="mt-6 border-t border-rule pt-4 text-[14px] leading-relaxed text-soft">
            Enquiries × share left waiting × close rate × customer value. Your arithmetic, not a promise: replying in seconds gives those leads a chance, it doesn&apos;t guarantee them.
          </p>
        </div>
      </div>
    </section>
  );
}
