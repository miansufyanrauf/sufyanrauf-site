"use client";
/* Free audit request: website, business and contact details, plus which free things they want.
   Posts to /api/lead (forwarded to the CRM webhook). If the webhook isn't set up, or fails,
   it falls back to a pre-filled email so a lead is never lost. Offers elsewhere on the page
   can pre-tick a box: <a href="#free-audit" data-offer="mockup">. */
import { useEffect, useRef, useState } from "react";
import { site } from "@/content";
import { readTouch } from "@/components/Touch";

export const auditOffers = [
  { k: "audit", t: "Lead-leak audit", d: "Where buyers slip away: ads, site, forms and follow-up" },
  { k: "mockup", t: "Homepage mockup", d: "How your site could turn more visits into enquiries" },
  { k: "flow", t: "Lead-flow map", d: "A flowchart of how every enquiry should move, from first click to booked call" },
  { k: "crm", t: "CRM review", d: "Your pipeline checked stage by stage" },
  { k: "auto", t: "Automation plan", d: "Which follow-ups to automate first and what they should say" },
] as const;

type State = "idle" | "sending" | "done" | "fallback" | "error";

export function AuditForm({ id = "free-audit", tone = "dark" }: { id?: string; tone?: "dark" | "light" }) {
  const form = useRef<HTMLFormElement>(null);
  const [state, setState] = useState<State>("idle");
  const [mail, setMail] = useState("");
  const [wants, setWants] = useState<string[]>(["audit"]);

  // "Claim it" links elsewhere on the page tick their box before scrolling here
  useEffect(() => {
    const on = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.("[data-offer]") as HTMLElement | null;
      const k = a?.getAttribute("data-offer");
      if (k) setWants((w) => (w.includes(k) ? w : [...w, k]));
    };
    // window, capture: the site-wide link handler stops propagation before the document sees the click
    window.addEventListener("click", on, true);
    const q = new URLSearchParams(location.search).get("offer");
    if (q && auditOffers.some((o) => o.k === q)) setWants((w) => (w.includes(q) ? w : [...w, q]));
    return () => window.removeEventListener("click", on, true);
  }, []);

  const toggle = (k: string) => setWants((w) => (w.includes(k) ? w.filter((x) => x !== k) : [...w, k]));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const f = form.current!;
    if (!f.reportValidity()) return;
    const d = Object.fromEntries(new FormData(f).entries()) as Record<string, string>;
    const q = new URLSearchParams(location.search);
    const picked = auditOffers.filter((o) => wants.includes(o.k)).map((o) => o.t).join(", ") || "Lead-leak audit";
    const body = {
      ...d,
      form: "free-audit",
      wants: picked,
      page: location.pathname,
      utm_source: q.get("utm_source") || "",
      utm_medium: q.get("utm_medium") || "",
      utm_campaign: q.get("utm_campaign") || "",
      ...readTouch(),
    };
    const text = `Free audit request\n\nName: ${d.name}\nBusiness: ${d.business}\nWebsite: ${d.website || "-"}\nEmail: ${d.email}\nPhone: ${d.phone || "-"}\nWants: ${picked}\n\n${d.message || ""}`;
    const mailto = `mailto:${site.email}?subject=${encodeURIComponent(`Free audit: ${d.business || d.name}`)}&body=${encodeURIComponent(text)}`;
    setState("sending");
    try {
      const r = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      if (r.ok) {
        setState("done");
        const w = window as unknown as { gtag?: (...a: unknown[]) => void };
        w.gtag?.("event", "generate_lead", { form: "free_audit", wants: picked });
        (window as unknown as { rampify?: { trackConversion?: (e: { label: string }) => void } }).rampify?.trackConversion?.({ label: "contact_free_audit" });
        // Then the thank-you page: it says when to expect a reply, and its page view counts as the conversion.
        setTimeout(() => location.assign("/thanks"), 350);
        return;
      }
      if (r.status === 422) { setState("error"); return; }
      setMail(mailto);
      setState("fallback");
    } catch {
      setMail(mailto);
      setState("fallback");
    }
  }

  if (state === "done") {
    return (
      <div id={id} className={`x-af x-af-${tone} x-af-done`} role="status">
        <p className="x-mono x-af-k">Received</p>
        <h3>Thanks. Your request is in.</h3>
        <p>I&apos;ll reply within 24 hours, usually sooner.</p>
      </div>
    );
  }

  return (
    <form id={id} ref={form} data-clarity-mask="true" className={`x-af x-af-${tone}`} onSubmit={submit} noValidate={false}>
      <fieldset className="x-af-wants">
        <legend className="x-mono">What would help most? Pick any</legend>
        {auditOffers.map((o) => (
          <label key={o.k} className={wants.includes(o.k) ? "is-on" : ""}>
            <input type="checkbox" checked={wants.includes(o.k)} onChange={() => toggle(o.k)} />
            <span className="x-af-box" aria-hidden="true" />
            <span><b>{o.t}</b><em>{o.d}</em></span>
          </label>
        ))}
      </fieldset>
      <div className="x-af-grid">
        <label><span className="x-mono">Your name *</span><input name="name" required autoComplete="name" maxLength={120} /></label>
        <label><span className="x-mono">Business name *</span><input name="business" required autoComplete="organization" maxLength={160} /></label>
        <label><span className="x-mono">Website</span><input name="website" type="url" inputMode="url" placeholder="https://" autoComplete="url" maxLength={200} /></label>
        <label><span className="x-mono">Email *</span><input name="email" type="email" required autoComplete="email" maxLength={160} /></label>
        <label><span className="x-mono">Phone</span><input name="phone" type="tel" autoComplete="tel" maxLength={40} /></label>
        <label className="x-af-wide"><span className="x-mono">Anything I should know?</span><textarea name="message" rows={3} maxLength={2000} placeholder="What you sell, where your leads come from, what's not working" /></label>
        {/* honeypot: hidden from people, bots fill it */}
        <input name="company" tabIndex={-1} autoComplete="off" className="x-af-hp" aria-hidden="true" />
      </div>
      <div className="x-af-foot">
        <button type="submit" className="x-hero-btn" disabled={state === "sending"}>
          <span>{state === "sending" ? "Sending…" : "Get my free audit"}</span>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
        </button>
        <p className="x-af-note">Free, no strings. You keep everything I send, even if we never work together. <a href="/privacy">How I handle your details</a>.</p>
      </div>
      {state === "error" && <p className="x-af-msg" role="alert">Please check your name and email, then try again.</p>}
      {state === "fallback" && (
        <p className="x-af-msg" role="alert">
          The form couldn&apos;t send just now. <a href={mail}>Send it by email instead</a>: everything you typed is already filled in.
        </p>
      )}
    </form>
  );
}
