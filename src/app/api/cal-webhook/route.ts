import { NextResponse } from "next/server";
import { createHmac, timingSafeEqual } from "node:crypto";
import { CAL_EVENT, CAL_USER } from "@/lib/cal";
import { recordBooking } from "@/lib/crm";

// Cal.com webhook: BOOKING_CREATED, BOOKING_CANCELLED, BOOKING_RESCHEDULED -> the /leads CRM.
// Catches bookings made on cal.com itself, plus cancellations and reschedules from either place.
// If CAL_WEBHOOK_SECRET is set (same value as the webhook's secret in Cal.com), the signature is required.
// Without it, only bookings for this site's own Cal.com user and event are accepted.

export const dynamic = "force-dynamic";

type Person = { name?: string; email?: string; timeZone?: string; username?: string; phoneNumber?: string };
type Payload = {
  uid?: string; type?: string; startTime?: string; rescheduleUid?: string; fromReschedule?: string;
  organizer?: Person; attendees?: Person[]; responses?: Record<string, { value?: unknown } | undefined>; additionalNotes?: string;
};

function signed(raw: string, sig: string | null) {
  const secret = process.env.CAL_WEBHOOK_SECRET;
  if (!secret) return true;
  if (!sig) return false;
  const want = createHmac("sha256", secret).update(raw).digest("hex");
  const a = Buffer.from(want), b = Buffer.from(sig.trim());
  return a.length === b.length && timingSafeEqual(a, b);
}

const val = (p: Payload, k: string) => {
  const v = p.responses?.[k]?.value;
  return typeof v === "string" ? v : "";
};

export async function POST(req: Request) {
  const raw = await req.text();
  if (!signed(raw, req.headers.get("x-cal-signature-256"))) return NextResponse.json({ ok: false }, { status: 401 });
  let body: { triggerEvent?: string; payload?: Payload };
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const p = body.payload || {};
  const ev = body.triggerEvent || "";
  // Cal.com's "Ping test" and events for other users or event types are acknowledged and ignored.
  if (ev === "PING" || !p.uid) return NextResponse.json({ ok: true });
  if (!process.env.CAL_WEBHOOK_SECRET) {
    const mine = (p.organizer?.username || "").toLowerCase() === CAL_USER.toLowerCase() && (!p.type || p.type === CAL_EVENT);
    if (!mine) return NextResponse.json({ ok: true, ignored: true });
  }
  const a = p.attendees?.[0] || {};
  const common = {
    start: p.startTime,
    tz: a.timeZone,
    name: a.name || val(p, "name"),
    email: a.email || val(p, "email"),
    phone: a.phoneNumber || val(p, "attendeePhoneNumber"),
    notes: val(p, "notes") || p.additionalNotes || "",
  };
  try {
    if (ev === "BOOKING_CREATED") {
      await recordBooking({ uid: p.uid, status: "booked", via: "cal.com", ...common });
    } else if (ev === "BOOKING_CANCELLED") {
      await recordBooking({ uid: p.uid, status: "cancelled", via: "cal.com", ...common });
    } else if (ev === "BOOKING_RESCHEDULED") {
      const from = p.rescheduleUid || p.fromReschedule;
      if (from) await recordBooking({ uid: from, status: "rescheduled", via: "cal.com", ...common });
      await recordBooking({ uid: p.uid, status: "booked", via: "cal.com (rescheduled)", ...common });
    }
  } catch (e) {
    console.error("cal webhook", e);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
