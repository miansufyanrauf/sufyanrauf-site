"use server";

import { cookies } from "next/headers";
import { addManualLead, COOKIE, saveMeta, sessionOk, STATUSES, validId, type LogEntry, type Meta, type Row, type Status } from "@/lib/crm";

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
