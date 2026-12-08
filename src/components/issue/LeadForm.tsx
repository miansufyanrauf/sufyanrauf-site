"use client";
import { useState } from "react";
import { offer, site } from "@/content";

const spend = ["Not running ads yet", "Under $1,000 a month", "$1,000 to $5,000 a month", "$5,000 to $20,000 a month", "Over $20,000 a month"];

type State = "idle" | "sending" | "done" | "fallback" | "error";

// The enquiry form: it goes straight into GoHighLevel, which replies within seconds.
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
        (window as { gtag?: (...a: unknown[]) => void }).gtag?.("event", "generate_lead");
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
      <div className="border-[1.5px] border-paper p-6" role="status">
        <b className="block text-[26px] font-black uppercase leading-tight [font-stretch:75%]">Got it, thank you.</b>
        <p className="mt-2 text-[#c9c2b5]">You&apos;ll hear back from me shortly, by text or email.</p>
      </div>
    );
  }

  const input = "mt-1 block w-full rounded-none border-[1.5px] border-[#5b5650] bg-transparent px-3 py-3 text-[16px] text-paper placeholder:text-[#8a8274] focus:border-paper focus:outline-none";
  const label = "block text-[14px] font-semibold text-[#e6dfd2]";
  return (
    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2" aria-describedby="form-note">
      <label className={label}>Your name<input name="name" required autoComplete="name" className={input} /></label>
      <label className={label}>Email<input name="email" type="email" required autoComplete="email" className={input} /></label>
      <label className={label}>Mobile <span className="font-normal text-[#9d968a]">(for a quick text back)</span><input name="phone" type="tel" autoComplete="tel" className={input} /></label>
      <label className={label}>Business name<input name="business" autoComplete="organization" className={input} /></label>
      <label className={label}>Website<input name="website" type="text" inputMode="url" placeholder="yourbusiness.com" className={input} /></label>
      <label className={label}>Monthly ad spend
        <select name="spend" className={input.replace("bg-transparent", "bg-ink")} defaultValue="">
          <option value="" disabled>Choose one</option>
          {spend.map((s) => <option key={s}>{s}</option>)}
        </select>
      </label>
      <label className={`${label} sm:col-span-2`}>Where do you think leads are slipping? <span className="font-normal text-[#9d968a]">(optional)</span>
        <textarea name="message" rows={3} className={input} />
      </label>
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 opacity-0" />
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button type="submit" className="btn btn-on-dark" disabled={state === "sending"}>
          {state === "sending" ? "Sending…" : <>{offer.cta} <span aria-hidden="true">→</span></>}
        </button>
        <p id="form-note" className="text-[14px] text-[#9d968a]">No spam. I reply personally.</p>
      </div>
      {state === "error" && <p role="alert" className="text-[15px] text-red-bright sm:col-span-2">Please add your name and a valid email.</p>}
      {state === "fallback" && (
        <p role="alert" className="text-[15px] text-[#e6dfd2] sm:col-span-2">
          The form couldn&apos;t send just now. <a href={mailto} className="ul text-paper">Send it by email instead</a>, or write to {site.email}.
        </p>
      )}
    </form>
  );
}
