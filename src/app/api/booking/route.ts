import { NextResponse, after } from "next/server";
import { recordBooking } from "@/lib/crm";
import { CAL_API, CAL_EVENT, CAL_USER, calHeaders, validTimeZone } from "@/lib/cal";

// Books a slot on the Cal.com event. Cal.com sends the Google Meet invite and the
// confirmation emails, exactly as if the visitor had booked on cal.com.
export async function POST(req: Request) {
  let b: Record<string, unknown>;
  try {
    b = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
  }
  // Honeypot: real people never fill this hidden field.
  if (typeof b.company === "string" && b.company.trim()) return NextResponse.json({ ok: true, start: b.start });

  const str = (v: unknown, n: number) => (typeof v === "string" ? v.trim().slice(0, n) : "");
  const name = str(b.name, 120);
  const email = str(b.email, 200);
  const notes = str(b.notes, 1500);
  const start = str(b.start, 40);
  const tz = b.tz;
  const when = new Date(start);
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || isNaN(when.getTime()) || when.getTime() < Date.now() || !validTimeZone(tz)) {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 422 });
  }

  try {
    const r = await fetch(`${CAL_API}/bookings`, {
      method: "POST",
      headers: calHeaders("2024-08-13"),
      body: JSON.stringify({
        start: when.toISOString(),
        eventTypeSlug: CAL_EVENT,
        username: CAL_USER,
        attendee: { name, email, timeZone: tz, language: "en" },
        ...(notes ? { bookingFieldsResponses: { notes } } : {}),
        metadata: { source: "sufyanrauf.com" },
      }),
      signal: AbortSignal.timeout(15000),
    });
    const j = (await r.json().catch(() => ({}))) as { data?: { uid?: string; start?: string; meetingUrl?: string; location?: string }; error?: { message?: string } };
    if (!r.ok || !j.data) {
      console.error("booking", r.status, JSON.stringify(j).slice(0, 400));
      // 400 from Cal.com almost always means the slot was just taken.
      return NextResponse.json({ ok: false, error: r.status === 400 || r.status === 409 ? "taken" : "failed" }, { status: 502 });
    }
    // Keep the booking in the /leads CRM. Runs after the answer, so a storage problem never blocks the visitor.
    const uid = j.data.uid;
    if (uid) {
      const extra: Record<string, string> = {};
      for (const k of ["page", "first_landing", "first_ref", "first_utm", "first_at", "cta", "trail"]) {
        const v = str(b[k], k === "trail" ? 600 : 200);
        if (v) extra[k] = v;
      }
      extra.country = req.headers.get("x-vercel-ip-country") || "";
      extra.city = decodeURIComponent(req.headers.get("x-vercel-ip-city") || "");
      after(() =>
        recordBooking({ uid, status: "booked", start: j.data!.start || when.toISOString(), tz, name, email, notes, via: "website calendar", extra }).catch((e) =>
          console.error("booking to crm", e),
        ),
      );
    }
    return NextResponse.json({ ok: true, uid: j.data.uid, start: j.data.start || when.toISOString() });
  } catch (e) {
    console.error("booking", e);
    return NextResponse.json({ ok: false, error: "failed" }, { status: 502 });
  }
}
