"use client";

import { track } from "@/lib/track";
import { useState } from "react";
import { offer, site } from "@/content";

const spend = ["Not running ads yet", "Under $1,000 a month", "$1,000 to $5,000 a month", "$5,000 to $20,000 a month", "Over $20,000 a month"];

type State = "idle" | "sending" | "done" | "fallback" | "error";

// The enquiry form: posts to /api/lead, which forwards it to the CRM webhook.
export function LeadForm() {
  const [state, setState] = useState<State>("idle");
  const [mailto, setMailto] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setState("sending");
    const text = [
      `Name: ${data.name}`, `Email: ${data.email}`, `Phone: ${data.phone}`, `Business: ${data.business}`,
      `Website: ${data.website}`, `Ad spend: ${data.spend}`, "", data.message,
    ].join("\n");
    const mail = `mailto:${site.email}?subject=${encodeURIComponent(offer.short)}&body=${encodeURIComponent(text)}`;
    try {
      const r = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (r.ok) {
        setState("done");
        form.reset();
        track("generate_lead");
        (window as unknown as { rampify?: { trackConversion?: (e: { label: string }) => void } }).rampify?.trackConversion?.({ label: "contact" });
        (window as { fbq?: (...a: unknown[]) => void }).fbq?.("track", "Lead");
        return;
      }
      if (r.status === 422) return setState("error");
      throw new Error();
    } catch {
      setMailto(mail);
      setState("fallback");
    }
  }

  if (state === "done") {
    return (
      <div className="rounded-2xl border border-go/40 bg-go/10 p-6" role="status">
        <b className="block text-[24px] font-semibold tracking-[-0.02em]">Got it, thank you.</b>
        <p className="mt-2 text-dim">You&apos;ll hear back from me shortly, by text or email.</p>
      </div>
    );
  }

  const input = "mt-1.5 block w-full rounded-xl border border-line bg-night px-3.5 py-3 text-[16px] text-fg placeholder:text-dim-dark focus:border-cobalt focus:outline-none";
  const label = "block text-[14px] font-medium text-fg/90";
  return (
    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2" aria-describedby="form-note">
      <label className={label}>Your name<input name="name" required autoComplete="name" className={input} /></label>
      <label className={label}>Email<input name="email" type="email" required autoComplete="email" className={input} /></label>
      <label className={label}>Mobile <span className="font-normal text-dim">(for a quick text back)</span><input name="phone" type="tel" autoComplete="tel" className={input} /></label>
      <label className={label}>Business name<input name="business" autoComplete="organization" className={input} /></label>
      <label className={label}>Website<input name="website" type="text" inputMode="url" placeholder="yourbusiness.com" className={input} /></label>
      <label className={label}>Monthly ad spend
        <select name="spend" className={input} defaultValue="">
          <option value="" disabled>Choose one</option>
          {spend.map((s) => <option key={s}>{s}</option>)}
        </select>
      </label>
      <label className={`${label} sm:col-span-2`}>Where do you think leads are slipping? <span className="font-normal text-dim">(optional)</span>
        <textarea name="message" rows={3} className={input} />
      </label>
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 opacity-0" />
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button type="submit" className="btn" disabled={state === "sending"}>
          {state === "sending" ? "Sending…" : <>Send my details <span className="arrow" aria-hidden="true">→</span></>}
        </button>
        <p id="form-note" className="text-[14px] text-dim">No spam. I reply personally.</p>
      </div>
      {state === "error" && <p role="alert" className="text-[15px] text-[#ff8a8a] sm:col-span-2">Please add your name and a valid email.</p>}
      {state === "fallback" && (
        <p role="alert" className="text-[15px] text-fg/90 sm:col-span-2">
          The form couldn&apos;t send just now. <a href={mailto} className="link text-fg">Send it by email instead</a>, or write to {site.email}.
        </p>
      )}
    </form>
  );
}
