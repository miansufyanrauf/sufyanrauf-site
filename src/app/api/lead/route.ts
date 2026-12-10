import { NextResponse, after } from "next/server";
import { put } from "@vercel/blob";

// Receives the site's forms (the free audit request). Every request is saved as a private JSON file
// in the site's own Vercel Blob store (BLOB_READ_WRITE_TOKEN, set by Vercel), and listed at /leads.
// Optional: LEAD_WEBHOOK_URL also forwards it to a CRM or automation tool, if one is added later.
// If nothing could store it, the form offers the visitor a pre-filled email instead.

// "wants" = the free things they asked for; "page" and the utm_* fields say where they came from (e.g. a cold email link).
// first_* = how they first found the site (first visit, up to 90 days back); cta = the button that led to the form;
// trail = pages viewed in this visit.
const fields = ["name", "email", "phone", "business", "website", "spend", "message", "wants", "page", "utm_source", "utm_medium", "utm_campaign", "first_landing", "first_ref", "first_utm", "first_at", "cta", "trail"] as const;

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
  }
  // Honeypot: real people never fill this hidden field.
  if (typeof body.company === "string" && body.company.trim()) return NextResponse.json({ ok: true });

  const lead: Record<string, string> = {};
  for (const f of fields) {
    const v = body[f];
    lead[f] = typeof v === "string" ? v.trim().slice(0, f === "message" ? 2000 : f === "trail" ? 600 : 200) : "";
  }
  if (!lead.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 422 });
  }

  const at = new Date();
  const record = {
    ...lead,
    form: typeof body.form === "string" ? body.form.slice(0, 40) : "lead",
    at: at.toISOString(),
    country: req.headers.get("x-vercel-ip-country") || "",
    city: decodeURIComponent(req.headers.get("x-vercel-ip-city") || ""),
  };

  let saved = false;
  if (process.env.BLOB_READ_WRITE_TOKEN) {
    try {
      const id = `${at.toISOString().replace(/[:.]/g, "-")}-${Math.random().toString(36).slice(2, 8)}`;
      const ctl = new AbortController();
      // The blob client retries on its own; cap the whole save at 9s so a visitor never waits on a spinner.
      await Promise.race([
        put(`leads/${id}.json`, JSON.stringify(record, null, 2), {
          access: "private",
          contentType: "application/json",
          addRandomSuffix: false,
          abortSignal: ctl.signal,
        }),
        new Promise((_, no) => setTimeout(() => { ctl.abort(); no(new Error("timeout")); }, 9000)),
      ]);
      saved = true;
    } catch {
      saved = false;
    }
  }

  const url = process.env.LEAD_WEBHOOK_URL;
  if (url) {
    const [first, ...rest] = lead.name.split(/\s+/);
    try {
      const r = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...record, first_name: first, last_name: rest.join(" "), source: "sufyanrauf.com " + record.form }),
        signal: AbortSignal.timeout(8000),
      });
      if (r.ok) saved = true;
    } catch {
      /* the stored copy is enough */
    }
  }

  if (!saved) return NextResponse.json({ ok: false, error: "not_stored" }, { status: 503 });
  // Alerts go out after the visitor already has their answer, so a slow or failing alert never affects the form.
  after(() => alert(record));
  return NextResponse.json({ ok: true });
}

type Rec = Record<string, string>;

// New-lead alerts. Each one is optional and switches on with its environment variable:
// - LEAD_NTFY_TOPIC: a push to the ntfy app on your phone (topic = a long random name only you know).
//   Carries name, business and what they asked for, never their email or phone.
// - RESEND_API_KEY + LEAD_ALERT_TO: an email with the full request (LEAD_ALERT_FROM once a domain is verified in Resend).
async function alert(l: Rec) {
  const how = l.cta || l.page || "";
  const src = [l.first_ref && l.first_ref !== "direct" ? l.first_ref : "", l.first_utm || [l.utm_source, l.utm_campaign].filter(Boolean).join(" / ")].filter(Boolean).join(", ");
  const jobs: Promise<unknown>[] = [];
  const topic = process.env.LEAD_NTFY_TOPIC;
  if (topic) {
    const body = [`${l.name}, ${l.business}`, l.website, `Wants: ${l.wants || "-"}`, how && `Via: ${how}`, src && `Source: ${src}`].filter(Boolean).join("\n");
    jobs.push(fetch(`https://ntfy.sh/${encodeURIComponent(topic)}`, {
      method: "POST",
      headers: { Title: "New free audit request", Priority: "high", Tags: "rotating_light", Click: "https://sufyanrauf.com/leads" },
      body,
      signal: AbortSignal.timeout(6000),
    }));
  }
  const key = process.env.RESEND_API_KEY, to = process.env.LEAD_ALERT_TO;
  if (key && to) {
    const rows: [string, string][] = [
      ["Name", l.name], ["Business", l.business], ["Website", l.website], ["Email", l.email], ["Phone", l.phone],
      ["Wants", l.wants], ["Message", l.message], ["Clicked", l.cta], ["Sent from", l.page],
      ["First visit", [l.first_landing, l.first_ref && `via ${l.first_ref}`, l.first_utm && `(${l.first_utm})`].filter(Boolean).join(" ")],
      ["This visit", [l.utm_source, l.utm_medium, l.utm_campaign].filter(Boolean).join(" / ")], ["Pages", l.trail],
      ["Location", [l.city, l.country].filter(Boolean).join(", ")], ["When", l.at],
    ];
    const esc = (v: string) => v.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
    const html = `<table cellpadding="6" style="font:14px system-ui,sans-serif;border-collapse:collapse">${rows.filter(([, v]) => v).map(([k, v]) => `<tr><td style="color:#777;vertical-align:top">${k}</td><td style="white-space:pre-wrap">${esc(v)}</td></tr>`).join("")}</table><p style="font:13px system-ui,sans-serif;color:#777">Reply within 24 hours: the site promised it.</p>`;
    jobs.push(fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.LEAD_ALERT_FROM || "sufyanrauf.com <onboarding@resend.dev>",
        to: to.split(",").map((x) => x.trim()),
        reply_to: l.email,
        subject: `New audit request: ${l.business || l.name}${l.wants ? ` (${l.wants})` : ""}`,
        html,
      }),
      signal: AbortSignal.timeout(8000),
    }));
  }
  await Promise.allSettled(jobs);
}
