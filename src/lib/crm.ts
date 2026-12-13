import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { del, get, list, put } from "@vercel/blob";

// Private lead CRM at /leads.
// - Password: CRM_PASSWORD, or LEADS_KEY when that is not set (so the existing key keeps working with no new setup).
// - Session: an httpOnly cookie holding an expiry and an HMAC of it, keyed on the password. Changing the password
//   signs everyone out. Every read and every save checks it on the server.
// - Leads: leads/<id>.json, written by /api/lead (unchanged). CRM fields (status, notes, follow-up) live next to them
//   in crm/<id>.json, so the lead record itself is never rewritten.

export const COOKIE = "sr_crm";
export const SESSION_DAYS = 30;
// Pipeline order. Older records with only new/contacted/won/lost stay valid.
export const STATUSES = ["new", "contacted", "booked", "proposal", "won", "lost"] as const;
export type Status = (typeof STATUSES)[number];

export type Lead = Record<string, string> & { id: string };
export type LogEntry = { at: string; outcome: string; note: string };
export type CallInfo = { uid: string; start: string; tz: string; status: "booked" | "cancelled" | "rescheduled" };
export type Meta = { status: Status; notes: string; follow_up: string; updated: string; log: LogEntry[]; call?: CallInfo };
export type Row = Lead & { meta: Meta };

const password = () => process.env.CRM_PASSWORD || process.env.LEADS_KEY || "";

function same(a: string, b: string) {
  // hash first so lengths never leak and timingSafeEqual always gets equal-length input
  const x = createHash("sha256").update(a).digest(), y = createHash("sha256").update(b).digest();
  return timingSafeEqual(x, y);
}

export function passwordOk(given: string | undefined | null) {
  const want = password();
  return !!want && !!given && same(given, want);
}

const sign = (exp: string) => createHmac("sha256", "sr-crm-session:" + password()).update(exp).digest("base64url");

export function newSession() {
  const exp = String(Date.now() + SESSION_DAYS * 864e5);
  return `${exp}.${sign(exp)}`;
}

export function sessionOk(value: string | undefined) {
  if (!password() || !value) return false;
  const [exp, mac] = value.split(".");
  if (!exp || !mac || !/^\d+$/.test(exp) || Number(exp) < Date.now()) return false;
  return same(mac, sign(exp));
}

export const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/leads",
  maxAge: SESSION_DAYS * 86400,
};

export async function readJson<T>(pathname: string): Promise<T | null> {
  try {
    const g = await get(pathname, { access: "private", useCache: false });
    if (!g || !g.stream) return null;
    return JSON.parse(await new Response(g.stream).text()) as T;
  } catch {
    return null;
  }
}

async function listAll(prefix: string) {
  const out: string[] = [];
  let cursor: string | undefined;
  do {
    const r = await list({ prefix, cursor, limit: 1000 });
    out.push(...r.blobs.map((b) => b.pathname));
    cursor = r.hasMore ? r.cursor : undefined;
  } while (cursor);
  return out;
}

async function inBatches<T, R>(items: T[], size: number, fn: (t: T) => Promise<R>) {
  const out: R[] = [];
  for (let i = 0; i < items.length; i += size) out.push(...(await Promise.all(items.slice(i, i + size).map(fn))));
  return out;
}

const idOf = (pathname: string, prefix: string) => pathname.slice(prefix.length).replace(/\.json$/, "");
export const validId = (id: string) => /^[A-Za-z0-9_-]{1,120}$/.test(id);

export async function loadRows(): Promise<Row[]> {
  const [leadPaths, metaPaths] = await Promise.all([listAll("leads/"), listAll("crm/")]);
  const metaSet = new Set(metaPaths);
  const rows = await inBatches(leadPaths, 25, async (p) => {
    const id = idOf(p, "leads/");
    const [lead, meta] = await Promise.all([
      readJson<Record<string, string>>(p),
      metaSet.has(`crm/${id}.json`) ? readJson<Partial<Meta>>(`crm/${id}.json`) : null,
    ]);
    if (!lead) return null;
    return { ...lead, id, meta: cleanMeta(meta) } as Row;
  });
  return rows.filter((r): r is Row => !!r).sort((x, y) => (y.at || "").localeCompare(x.at || ""));
}

export function cleanMeta(m: Partial<Meta> | null | undefined): Meta {
  const status = STATUSES.includes(m?.status as Status) ? (m!.status as Status) : "new";
  return {
    status,
    notes: typeof m?.notes === "string" ? m.notes.slice(0, 10000) : "",
    follow_up: typeof m?.follow_up === "string" && /^\d{4}-\d{2}-\d{2}$/.test(m.follow_up) ? m.follow_up : "",
    updated: typeof m?.updated === "string" ? m.updated : "",
    log: Array.isArray(m?.log)
      ? m!.log
          .filter((e) => e && typeof e.at === "string" && typeof e.outcome === "string")
          .slice(-200)
          .map((e) => ({ at: e.at.slice(0, 40), outcome: e.outcome.slice(0, 60), note: typeof e.note === "string" ? e.note.slice(0, 2000) : "" }))
      : [],
    ...(m?.call && typeof m.call.uid === "string" && typeof m.call.start === "string"
      ? { call: { uid: m.call.uid.slice(0, 100), start: m.call.start.slice(0, 40), tz: String(m.call.tz || "").slice(0, 64), status: (["booked", "cancelled", "rescheduled"].includes(m.call.status) ? m.call.status : "booked") as CallInfo["status"] } }
      : {}),
  };
}

// A lead added by hand in the CRM (a phone call, a cold-email reply, a referral). Stored like a form lead.
export async function addManualLead(l: Record<string, string>) {
  const at = new Date();
  const id = `${at.toISOString().replace(/[:.]/g, "-")}-${Math.random().toString(36).slice(2, 8)}`;
  const record = { ...l, form: "manual", at: at.toISOString() };
  await put(`leads/${id}.json`, JSON.stringify(record, null, 2), { access: "private", contentType: "application/json", addRandomSuffix: false });
  return { ...record, id, meta: cleanMeta(null) } as unknown as Row;
}

export async function saveMeta(id: string, m: Partial<Meta>) {
  const meta = cleanMeta({ ...m, updated: new Date().toISOString() });
  await put(`crm/${id}.json`, JSON.stringify(meta, null, 2), {
    access: "private",
    contentType: "application/json",
    addRandomSuffix: false,
    allowOverwrite: true,
    cacheControlMaxAge: 60,
  });
  return meta;
}

// Calls booked on Cal.com (through the site's calendar or on cal.com itself) are kept as leads too, with form "booking",
// in leads/booking-<uid>.json. A new booking moves the lead to "Call booked"; a cancellation is noted in its log.
export type BookingInput = {
  uid: string; status: "booked" | "cancelled" | "rescheduled"; start?: string; tz?: string;
  name?: string; email?: string; phone?: string; notes?: string; via: string; extra?: Record<string, string>;
};

const cut = (v: unknown, n: number) => (typeof v === "string" ? v.trim().slice(0, n) : "");

export async function recordBooking(b: BookingInput) {
  const uid = cut(b.uid, 100).replace(/[^A-Za-z0-9_-]/g, "");
  if (!uid) return;
  // A call you booked for an existing lead from the CRM stays on that lead (bookmap/<uid>.json points to it)
  const link = await readJson<{ lead: string }>(`bookmap/${uid}.json`);
  if (link?.lead && validId(link.lead)) return updateLinkedCall(link.lead, uid, b);
  const id = `booking-${uid}`;
  const path = `leads/${id}.json`;
  const old = (await readJson<Record<string, string>>(path)) || {};
  const now = new Date().toISOString();
  const rec: Record<string, string> = {
    ...old,
    form: "booking",
    at: old.at || now,
    name: cut(b.name, 120) || old.name || "",
    email: cut(b.email, 200) || old.email || "",
    phone: cut(b.phone, 60) || old.phone || "",
    message: cut(b.notes, 1500) || old.message || "",
    booking_uid: uid,
    booking_start: cut(b.start, 40) || old.booking_start || "",
    booking_tz: cut(b.tz, 64) || old.booking_tz || "",
    booking_status: b.status,
    booked_via: old.booked_via || cut(b.via, 60),
    wants: old.wants || "15-minute call",
  };
  for (const [k, v] of Object.entries(b.extra || {})) if (!rec[k] && typeof v === "string" && v) rec[k] = v.slice(0, 600);
  await put(path, JSON.stringify(rec, null, 2), { access: "private", contentType: "application/json", addRandomSuffix: false, allowOverwrite: true });

  const metaPath = `crm/${id}.json`;
  const meta = cleanMeta(await readJson<Partial<Meta>>(metaPath));
  const startTxt = rec.booking_start ? ` for ${rec.booking_start.replace("T", " ").slice(0, 16)} UTC` : "";
  if (b.status === "booked") {
    if (meta.status === "new" || meta.status === "contacted") meta.status = "booked";
    // the site calendar and Cal.com's webhook both report the same new booking; log it once
    const last = meta.log[meta.log.length - 1];
    if (last?.outcome === "Call booked" && last.note.endsWith(startTxt)) return;
    meta.log.push({ at: now, outcome: "Call booked", note: `Booked via ${rec.booked_via}${startTxt}` });
  } else if (b.status === "cancelled") {
    // a cancelled call is no longer booked: put it back with leads to chase
    if (meta.status === "booked") meta.status = "contacted";
    meta.log.push({ at: now, outcome: "Booking cancelled", note: `Cancelled on Cal.com${startTxt}` });
  } else {
    meta.log.push({ at: now, outcome: "Booking rescheduled", note: `Moved on Cal.com${startTxt}` });
  }
  await saveMeta(id, meta);
}

// Deleting a lead moves it to trash/<id>.json (lead, CRM notes and the time it was deleted) and removes it
// from the CRM. Nothing is gone for good, so a lead deleted by mistake can still be put back from the Blob store.
export async function trashLead(id: string) {
  if (!validId(id)) throw new Error("bad_id");
  const [lead, meta] = await Promise.all([readJson<Record<string, string>>(`leads/${id}.json`), readJson<Partial<Meta>>(`crm/${id}.json`)]);
  if (!lead && !meta) return;
  await put(`trash/${id}.json`, JSON.stringify({ lead, meta, deleted_at: new Date().toISOString() }, null, 2), {
    access: "private", contentType: "application/json", addRandomSuffix: false, allowOverwrite: true,
  });
  await del([`leads/${id}.json`, `crm/${id}.json`].filter((p) => (p.startsWith("leads/") ? lead : meta)));
}

async function updateLinkedCall(id: string, uid: string, b: BookingInput) {
  const meta = cleanMeta(await readJson<Partial<Meta>>(`crm/${id}.json`));
  const start = cut(b.start, 40) || meta.call?.start || "";
  const startTxt = start ? ` for ${start.replace("T", " ").slice(0, 16)} UTC` : "";
  const now = new Date().toISOString();
  const last = meta.log[meta.log.length - 1];
  if (b.status === "booked") {
    if (meta.call?.uid === uid && meta.call.status === "booked") return; // the CRM already logged it
    meta.status = meta.status === "won" ? "won" : "booked";
    meta.log.push({ at: now, outcome: "Call booked", note: `Booked${startTxt}` });
  } else if (b.status === "cancelled") {
    if (meta.status === "booked") meta.status = "contacted";
    if (last?.outcome !== "Booking cancelled") meta.log.push({ at: now, outcome: "Booking cancelled", note: `Cancelled on Cal.com${startTxt}` });
  } else meta.log.push({ at: now, outcome: "Booking rescheduled", note: `Moved on Cal.com${startTxt}` });
  meta.call = { uid, start, tz: cut(b.tz, 64) || meta.call?.tz || "", status: b.status };
  await saveMeta(id, meta);
}

// Book a Cal.com call for a lead from the CRM (for example while you are on the phone with them).
export async function bookCallForLead(id: string, a: { start: string; tz: string; name: string; email: string; notes: string }) {
  const { CAL_API, CAL_EVENT, CAL_USER, calHeaders } = await import("./cal");
  const r = await fetch(`${CAL_API}/bookings`, {
    method: "POST",
    headers: calHeaders("2024-08-13"),
    body: JSON.stringify({
      start: new Date(a.start).toISOString(), eventTypeSlug: CAL_EVENT, username: CAL_USER,
      attendee: { name: a.name, email: a.email, timeZone: a.tz, language: "en" },
      ...(a.notes ? { bookingFieldsResponses: { notes: a.notes } } : {}),
      metadata: { source: "crm", lead: id },
    }),
    signal: AbortSignal.timeout(15000),
  });
  const j = (await r.json().catch(() => ({}))) as { data?: { uid?: string; start?: string } };
  if (!r.ok || !j.data?.uid) throw new Error(r.status === 400 || r.status === 409 ? "taken" : "failed");
  const uid = j.data.uid.replace(/[^A-Za-z0-9_-]/g, "");
  await put(`bookmap/${uid}.json`, JSON.stringify({ lead: id }), { access: "private", contentType: "application/json", addRandomSuffix: false, allowOverwrite: true });
  const meta = cleanMeta(await readJson<Partial<Meta>>(`crm/${id}.json`));
  const start = j.data.start || new Date(a.start).toISOString();
  if (meta.status !== "won") meta.status = "booked";
  meta.call = { uid, start, tz: a.tz, status: "booked" };
  meta.log.push({ at: new Date().toISOString(), outcome: "Call booked", note: `You booked it in the CRM for ${start.replace("T", " ").slice(0, 16)} UTC` });
  return saveMeta(id, meta);
}
