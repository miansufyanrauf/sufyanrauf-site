/* Under the service hero: a short, service-specific path a lead takes, with an amber lead running through it.
   Each service has its own object (svc3d.js) and its own path; nothing is shared between pages. */
import type { CSSProperties } from "react";
import { QUOTE_HREF, priceList, servicePrices } from "@/seo/pricing";

export const svcVisual: Record<string, string> = {
  "google-ads": "radar",
  "meta-ads": "network",
  gohighlevel: "pipeline",
  automation: "helix",
  "ai-solutions": "neural",
  "growth-systems-consulting": "stairs",
  websites: "layers",
  "lead-generation": "funnel",
};

const flows: Record<string, { h: string; steps: string[] }> = {
  "google-ads": { h: "From search to lead", steps: ["Someone searches", "Your ad shows", "Landing page", "Call or form", "Lead in your CRM"] },
  "meta-ads": { h: "From scroll to booked call", steps: ["Scrolling the feed", "Your ad stops them", "Form or landing page", "Instant reply", "Booked call"] },
  gohighlevel: { h: "Every lead, every stage", steps: ["New lead", "Pipeline stage", "Instant SMS and email", "Booked on the calendar", "Won or nurtured"] },
  automation: { h: "Follow-up that never sleeps", steps: ["Enquiry or missed call", "Reply in seconds", "Follow-up over days", "Reminder before the call", "Stops when they book"] },
  "ai-solutions": { h: "A lead at 9pm", steps: ["Message comes in", "AI agent replies", "Asks your questions", "Books the call", "Hands over to you"] },
  "growth-systems-consulting": { h: "How we work together", steps: ["Audit", "Written plan", "Team training", "Review and next priorities"] },
  websites: { h: "From visit to enquiry", steps: ["Visitor lands", "One clear message", "Proof and offer", "A form that delivers", "Lead in your CRM"] },
  "lead-generation": { h: "One system, end to end", steps: ["Ads bring the visitor", "The page converts", "The CRM catches it", "Follow-up replies", "Call booked"] },
};

export function SvcFlow({ slug }: { slug: string }) {
  const f = flows[slug];
  if (!f) return null;
  return (
    <section className="x-sflow x-dark" aria-label={f.h} style={{ "--sn": f.steps.length } as CSSProperties}>
      <p className="x-mono x-sflow-h">{f.h}</p>
      <ol className="x-sflow-track">
        {f.steps.map((s, i) => (
          <li key={s} style={{ "--si": i } as CSSProperties}>
            <span className="x-sflow-node" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            <span className="x-sflow-t">{s}</span>
          </li>
        ))}
        <i className="x-sflow-lead" aria-hidden="true" />
      </ol>
    </section>
  );
}

/* A short "try it free first" card on each service page, pointing to /free-audit with the matching box ticked */
const freeAudit: Record<string, [string, string, string]> = {
  "google-ads": ["audit", "Free Google Ads audit", "I'll check your account, search terms, tracking and landing pages, and list the spend going nowhere."],
  "meta-ads": ["audit", "Free Meta Ads audit", "I'll check your campaigns, audiences, tracking and landing pages, and list what to fix first."],
  gohighlevel: ["crm", "Free GoHighLevel audit", "I'll test your forms, pipeline and workflows stage by stage, and list where leads slip through."],
  automation: ["auto", "Free automation plan", "I'll map which follow-ups to automate first and what they should say."],
  "ai-solutions": ["auto", "Free AI and automation plan", "I'll show where an AI agent or automation would answer leads faster in your business."],
  "growth-systems-consulting": ["flow", "Free lead-flow map", "A one-page flowchart of how every enquiry should move through your business."],
  websites: ["mockup", "Free website audit and homepage mockup", "I'll review your site as a customer meets it, and mock up a homepage built for enquiries."],
  "lead-generation": ["audit", "Free lead generation audit", "Ads, website, forms and follow-up checked end to end, with where enquiries are lost."],
};

export function FreeAuditCard({ slug }: { slug: string }) {
  const f = freeAudit[slug];
  if (!f) return null;
  return (
    <aside className="x-fa-card" aria-label={f[1]}>
      <p className="x-mono">Free, by a person</p>
      <h2>{f[1]}</h2>
      <p>{f[2]} You hear back within 24 hours.</p>
      <a href={`/free-audit?offer=${f[0]}#free-audit`} className="x-fa-btn">Get my free audit <span aria-hidden="true">→</span></a>
    </aside>
  );
}


// Starting price for one service, shown near the top of its page.
export function PriceCard({ slug }: { slug: string }) {
  const p = servicePrices[slug];
  if (!p) return null;
  const full = servicePrices["lead-generation"];
  return (
    <aside className="x-fa-card x-price-card" aria-label={`${p.name} price`}>
      <p className="x-mono">Starting price</p>
      <h2>{p.name}: from ${p.from}</h2>
      <p>
        {p.note ? `${p.note} ` : ""}One-off setup, fixed quote before any work starts.
        {slug !== "lead-generation" ? ` Or get the full system (website, CRM, text-back and Google Ads) for $${full.from}.` : ""}
      </p>
      <a href={QUOTE_HREF} className="x-fa-btn">Get a fixed quote in 24 hours <span aria-hidden="true">→</span></a>
    </aside>
  );
}

// All starting prices, shown at the end of guides.
export function PriceList() {
  return (
    <aside className="x-fa-card x-price-card" aria-label="Prices">
      <p className="x-mono">Prices</p>
      <h2>Want this done for you?</h2>
      <p>
        I&apos;m Sufyan, and this is the work I do every week: 64+ companies across 7 countries over seven years, 100% Job Success on Upwork,
        and Google Ads plus CRM systems that bring two contractor clients 90+ quote requests a month between them. One person builds your whole system, so nothing gets lost between agencies.
      </p>
      <ul className="x-price-list">
        {priceList.map((p) => (
          <li key={p.name}><span>{p.name}</span><span>from ${p.from}</span></li>
        ))}
      </ul>
      <p>One-off setup fees in USD. Ad spend, if any, is paid by you to Google or Meta. You get a fixed quote before any work starts.</p>
      <a href={QUOTE_HREF} className="x-fa-btn">Get a fixed quote in 24 hours <span aria-hidden="true">→</span></a>
    </aside>
  );
}
