"use server";

import { loadMail, mailCanReceive, sendLeadMail, type Mail } from "@/lib/mail";
import { loadGoogle, type GoogleData } from "@/lib/google";

import { cookies } from "next/headers";
import { addManualLead, bookCallForLead, COOKIE, saveMeta, sessionOk, trashLead, STATUSES, validId, type LogEntry, type Meta, type Row, type Status } from "@/lib/crm";

// Server action is a public endpoint, so it checks the session itself.
export async function saveLead(id: string, m: { status: string; notes: string; follow_up: string; log?: LogEntry[] }): Promise<{ ok: true; meta: Meta } | { ok: false; error: string }> {
  const jar = await cookies();
  if (!sessionOk(jar.get(COOKIE)?.value)) return { ok: false, error: "signed_out" };
  if (typeof id !== "string" || !validId(id)) return { ok: false, error: "bad_id" };
  if (!STATUSES.includes(m?.status as Status)) return { ok: false, error: "bad_status" };
  try {
    const meta = await saveMeta(id, { status: m.status as Status, notes: String(m.notes ?? ""), follow_up: String(m.follow_up ?? ""), log: Array.isArray(m.log) ? m.log : [] });
    return { ok: true, meta };
  } catch {
    return { ok: false, error: "save_failed" };
  }
}

const FIELDS = ["name", "email", "phone", "business", "website", "wants", "message", "utm_source"] as const;

export async function addLead(input: Record<string, string>): Promise<{ ok: true; row: Row } | { ok: false; error: string }> {
  const jar = await cookies();
  if (!sessionOk(jar.get(COOKIE)?.value)) return { ok: false, error: "signed_out" };
  const l: Record<string, string> = {};
  for (const f of FIELDS) l[f] = typeof input?.[f] === "string" ? input[f].trim().slice(0, f === "message" ? 2000 : 200) : "";
  if (!l.name) return { ok: false, error: "name_needed" };
  try {
    return { ok: true, row: await addManualLead(l) };
  } catch {
    return { ok: false, error: "save_failed" };
  }
}

// Delete one or more leads (moved to trash/ in the Blob store; see trashLead).
export async function deleteLeads(ids: string[]): Promise<{ ok: true; deleted: string[] } | { ok: false; error: string; deleted?: string[] }> {
  const jar = await cookies();
  if (!sessionOk(jar.get(COOKIE)?.value)) return { ok: false, error: "signed_out" };
  if (!Array.isArray(ids) || !ids.length || ids.length > 500 || !ids.every((id) => typeof id === "string" && validId(id))) return { ok: false, error: "bad_id" };
  const deleted: string[] = [];
  for (const id of ids) {
    try { await trashLead(id); deleted.push(id); } catch { return { ok: false, error: "delete_failed", deleted }; }
  }
  return { ok: true, deleted };
}

export async function bookForLead(id: string, a: { start: string; tz: string; name: string; email: string; notes: string }): Promise<{ ok: true; meta: Meta } | { ok: false; error: string }> {
  const jar = await cookies();
  if (!sessionOk(jar.get(COOKIE)?.value)) return { ok: false, error: "signed_out" };
  if (typeof id !== "string" || !validId(id)) return { ok: false, error: "bad_id" };
  const str = (v: unknown, n: number) => (typeof v === "string" ? v.trim().slice(0, n) : "");
  const x = { start: str(a?.start, 40), tz: str(a?.tz, 64), name: str(a?.name, 120), email: str(a?.email, 200), notes: str(a?.notes, 1500) };
  const when = new Date(x.start);
  let tzOk = false;
  try { new Intl.DateTimeFormat("en-US", { timeZone: x.tz }); tzOk = !!x.tz; } catch {}
  if (!x.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x.email)) return { ok: false, error: "need_email" };
  if (isNaN(when.getTime()) || when.getTime() < Date.now() || !tzOk) return { ok: false, error: "invalid" };
  try {
    return { ok: true, meta: await bookCallForLead(id, x) };
  } catch (e) {
    return { ok: false, error: (e as Error).message === "taken" ? "taken" : "failed" };
  }
}

export async function getMail(id: string): Promise<{ ok: true; mail: Mail[]; receives: boolean } | { ok: false; error: string }> {
  const jar = await cookies();
  if (!sessionOk(jar.get(COOKIE)?.value)) return { ok: false, error: "signed_out" };
  if (typeof id !== "string" || !validId(id)) return { ok: false, error: "bad_id" };
  return { ok: true, mail: await loadMail(id), receives: mailCanReceive() };
}

export async function sendMail(id: string, to: string, subject: string, text: string): Promise<{ ok: true; mail: Mail; meta: Meta } | { ok: false; error: string }> {
  const jar = await cookies();
  if (!sessionOk(jar.get(COOKIE)?.value)) return { ok: false, error: "signed_out" };
  if (typeof id !== "string" || !validId(id)) return { ok: false, error: "bad_id" };
  const t = String(to || "").trim(), s = String(subject || "").trim().slice(0, 200), x = String(text || "").trim().slice(0, 20000);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t)) return { ok: false, error: "bad_email" };
  if (!s || !x) return { ok: false, error: "empty" };
  try {
    return { ok: true, ...(await sendLeadMail(id, t, s, x)) };
  } catch (e) {
    console.error("crm send", e);
    return { ok: false, error: "send_failed" };
  }
}

export async function getGoogle(days: number): Promise<{ ok: true; google: GoogleData } | { ok: false; error: string }> {
  const jar = await cookies();
  if (!sessionOk(jar.get(COOKIE)?.value)) return { ok: false, error: "signed_out" };
  const d = [7, 28, 90].includes(Number(days)) ? Number(days) : 28;
  return { ok: true, google: await loadGoogle(d) };
}
