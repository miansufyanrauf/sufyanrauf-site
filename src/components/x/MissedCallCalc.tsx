"use client";

import { useState } from "react";
import { QUOTE_HREF } from "@/seo/pricing";

const money = (n: number) => "$" + Math.round(n).toLocaleString("en-US");

// Missed-call cost calculator: an estimate from the visitor's own numbers, nothing stored.
export function MissedCallCalc() {
  const [calls, setCalls] = useState(5);
  const [rate, setRate] = useState(30);
  const [value, setValue] = useState(500);
  const weekly = calls * (rate / 100) * value;
  const jobsMonth = (calls * (rate / 100) * 52) / 12;
  const field = (label: string, v: number, set: (n: number) => void, min: number, max: number, step: number, suffix: string, help: string) => (
    <label className="x-calc-field">
      <span className="x-calc-label">{label}</span>
      <span className="x-calc-row">
        <input type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(Number(e.target.value))} aria-label={label} />
        <input type="number" min={0} step={step} value={v} onChange={(e) => set(Math.max(0, Number(e.target.value) || 0))} aria-label={`${label} (number)`} />
        <span className="x-calc-suffix">{suffix}</span>
      </span>
      <span className="x-calc-help">{help}</span>
    </label>
  );
  return (
    <section className="x-calc" id="calculator" aria-label="Missed call cost calculator">
      <div className="x-calc-inputs">
        {field("Missed calls per week", calls, setCalls, 0, 50, 1, "calls", "Check your phone's call log for a normal week.")}
        {field("Missed callers who would have booked", rate, setRate, 0, 100, 5, "%", "Be honest. Not every caller is a real job.")}
        {field("Average job or customer value", value, setValue, 0, 20000, 50, "USD", "What one booked customer is worth to you.")}
      </div>
      <div className="x-calc-out" aria-live="polite">
        <p className="x-mono">Estimated money walking away</p>
        <p className="x-calc-big">{money(weekly * 52 / 12)}<span> a month</span></p>
        <ul className="x-price-list">
          <li><span>Per week</span><span>{money(weekly)}</span></li>
          <li><span>Per year</span><span>{money(weekly * 52)}</span></li>
          <li><span>Lost jobs a month</span><span>{jobsMonth.toFixed(1)}</span></li>
        </ul>
        <p className="x-calc-help">An estimate from your numbers only. Missed-call text-back won&apos;t win every one back, but every caller hears from you within seconds instead of ringing the next business.</p>
        <a href={QUOTE_HREF} className="x-fa-btn">Stop the leak: text-back from $149 <span aria-hidden="true">→</span></a>
      </div>
    </section>
  );
}
