/* Under the service hero: a short, service-specific path a lead takes, with an amber lead running through it.
   Each service has its own object (svc3d.js) and its own path; nothing is shared between pages. */
import type { CSSProperties } from "react";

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
