import { NextResponse } from "next/server";
import { put } from "@vercel/blob";

// Receives the site's forms (the free audit request). Every request is saved as a private JSON file
// in the site's own Vercel Blob store (BLOB_READ_WRITE_TOKEN, set by Vercel), and listed at /leads.
// Optional: LEAD_WEBHOOK_URL also forwards it to a CRM or automation tool, if one is added later.
// If nothing could store it, the form offers the visitor a pre-filled email instead.

// "wants" = the free things they asked for; "page" and the utm_* fields say where they came from (e.g. a cold email link).
const fields = ["name", "email", "phone", "business", "website", "spend", "message", "wants", "page", "utm_source", "utm_medium", "utm_campaign"] as const;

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
    lead[f] = typeof v === "string" ? v.trim().slice(0, f === "message" ? 2000 : 200) : "";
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
  return NextResponse.json({ ok: true });
}
