import { NextResponse } from "next/server";
import { CAL_API, CAL_EVENT, CAL_USER, calHeaders, validTimeZone } from "@/lib/cal";

// Free 15-minute slots for one month, as start times (ISO) grouped by the visitor's local date.
// GET /api/booking/slots?month=2026-12&tz=Australia/Melbourne
export async function GET(req: Request) {
  const q = new URL(req.url).searchParams;
  const month = q.get("month") || "";
  const tz = q.get("tz");
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month) || !validTimeZone(tz)) {
    return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
  }
  const [y, m] = month.split("-").map(Number);
  const first = new Date(Date.UTC(y, m - 1, 1));
  const last = new Date(Date.UTC(y, m, 0));
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  // A few days either side, so dates at the edges are right in every time zone.
  const start = new Date(Math.max(first.getTime() - 86400000, today.getTime() - 86400000));
  const end = new Date(last.getTime() + 2 * 86400000);
  if (end < today) return NextResponse.json({ ok: true, days: {} });

  const url =
    `${CAL_API}/slots?eventTypeSlug=${encodeURIComponent(CAL_EVENT)}&username=${encodeURIComponent(CAL_USER)}` +
    `&start=${start.toISOString().slice(0, 10)}&end=${end.toISOString().slice(0, 10)}&timeZone=${encodeURIComponent(tz)}`;
  try {
    const r = await fetch(url, { headers: calHeaders("2024-09-04"), next: { revalidate: 60 }, signal: AbortSignal.timeout(9000) });
    if (!r.ok) throw new Error(`cal ${r.status}`);
    const j = (await r.json()) as { data?: Record<string, { start: string }[]> };
    const days: Record<string, string[]> = {};
    for (const [date, list] of Object.entries(j.data || {})) {
      if (!date.startsWith(month)) continue;
      days[date] = list.map((s) => s.start);
    }
    return NextResponse.json({ ok: true, days }, { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=120" } });
  } catch (e) {
    console.error("slots", e);
    return NextResponse.json({ ok: false, error: "unavailable" }, { status: 502 });
  }
}
