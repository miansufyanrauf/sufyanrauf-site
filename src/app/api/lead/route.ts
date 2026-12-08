import { NextResponse } from "next/server";

// Receives the enquiry form and forwards it to the CRM webhook.
// Set LEAD_WEBHOOK_URL (any URL that accepts a JSON POST) in Vercel's environment variables. Without it the form tells the visitor to email instead.
const fields = ["name", "email", "phone", "business", "website", "spend", "message"] as const;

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

  const url = process.env.LEAD_WEBHOOK_URL;
  if (!url) return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });

  const [first, ...rest] = lead.name.split(/\s+/);
  try {
    const r = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...lead,
        first_name: first,
        last_name: rest.join(" "),
        source: "sufyanrauf.com lead-leak check",
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) throw new Error(String(r.status));
  } catch {
    return NextResponse.json({ ok: false, error: "upstream" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
