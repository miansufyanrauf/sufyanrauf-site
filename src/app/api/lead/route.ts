import { NextResponse, after } from "next/server";
import { put } from "@vercel/blob";

// Receives the site's forms (the free audit request). Every request is saved as a private JSON file
// in the site's own Vercel Blob store (auth set by Vercel: OIDC or BLOB_READ_WRITE_TOKEN), and listed at /leads.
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
  // Works with either Blob auth: the old BLOB_READ_WRITE_TOKEN or Vercel OIDC (no stored token).
  if (process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID || process.env.VERCEL) {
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

// New-lead alert: an email with the full request, sent through Resend (free plan) once RESEND_API_KEY is set.
// To defaults to hello@sufyanrauf.com (LEAD_ALERT_TO overrides it). From must be an address on a domain verified
// in Resend (LEAD_ALERT_FROM overrides the default). The lead is already saved in /leads before this runs,
// so a failed email never loses a lead.
async function alert(l: Rec) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return;
  const to = (process.env.LEAD_ALERT_TO || "hello@sufyanrauf.com").split(",").map((x) => x.trim()).filter(Boolean);
  const rows: [string, string][] = [
    ["Name", l.name], ["Email", l.email], ["Phone", l.phone], ["Business", l.business], ["Website", l.website],
    ["Wants", l.wants], ["Ad spend", l.spend], ["Message", l.message], ["Form", l.form],
    ["Sent from page", l.page], ["Button clicked", l.cta],
    ["UTM (this visit)", [l.utm_source && `source=${l.utm_source}`, l.utm_medium && `medium=${l.utm_medium}`, l.utm_campaign && `campaign=${l.utm_campaign}`].filter(Boolean).join(" ")],
    ["First visit", [l.first_landing, l.first_ref && `via ${l.first_ref}`, l.first_utm && `(${l.first_utm})`, l.first_at && `on ${l.first_at.slice(0, 10)}`].filter(Boolean).join(" ")],
    ["Pages viewed", l.trail], ["Location", [l.city, l.country].filter(Boolean).join(", ")], ["Received", l.at],
  ];
  const filled = rows.filter(([, v]) => v);
  const esc = (v: string) => v.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
  const html = `<table cellpadding="6" style="font:14px system-ui,sans-serif;border-collapse:collapse">${filled.map(([k, v]) => `<tr><td style="color:#777;vertical-align:top;white-space:nowrap">${k}</td><td style="white-space:pre-wrap">${esc(v)}</td></tr>`).join("")}</table><p style="font:13px system-ui,sans-serif;color:#777">Reply to this email to answer the lead directly. All leads: https://sufyanrauf.com/leads</p>`;
  const text = filled.map(([k, v]) => `${k}: ${v}`).join("\n") + "\n\nAll leads: https://sufyanrauf.com/leads";
  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.LEAD_ALERT_FROM || "Website leads <leads@sufyanrauf.com>",
        to,
        reply_to: l.email,
        subject: `New lead: ${l.name}`.slice(0, 150),
        html,
        text,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) console.error("lead email failed", r.status, (await r.text()).slice(0, 300));
  } catch (e) {
    console.error("lead email failed", e);
  }
}
