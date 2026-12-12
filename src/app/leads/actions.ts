"use server";

import { cookies } from "next/headers";
import { COOKIE, saveMeta, sessionOk, STATUSES, validId, type Meta, type Status } from "@/lib/crm";

// Server action is a public endpoint, so it checks the session itself.
export async function saveLead(id: string, m: { status: string; notes: string; follow_up: string }): Promise<{ ok: true; meta: Meta } | { ok: false; error: string }> {
  const jar = await cookies();
  if (!sessionOk(jar.get(COOKIE)?.value)) return { ok: false, error: "signed_out" };
  if (typeof id !== "string" || !validId(id)) return { ok: false, error: "bad_id" };
  if (!STATUSES.includes(m?.status as Status)) return { ok: false, error: "bad_status" };
  try {
    const meta = await saveMeta(id, { status: m.status as Status, notes: String(m.notes ?? ""), follow_up: String(m.follow_up ?? "") });
    return { ok: true, meta };
  } catch {
    return { ok: false, error: "save_failed" };
  }
}
