import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { COOKIE, loadRows, sessionOk, STATUSES, type Row } from "@/lib/crm";
import { loadMail } from "@/lib/mail";

/*
 * Claude inside the CRM. Needs ANTHROPIC_API_KEY (a Claude Console key; Max plans include monthly API credits).
 * Claude can read leads, emails and free calendar times. It can't send, book or change anything itself:
 * actions come back as proposals that you confirm with a button in the CRM.
 */
export const maxDuration = 60;

const MODEL = () => process.env.CRM_AI_MODEL || "claude-sonnet-5-5";
type Msg = { role: "user" | "assistant"; content: unknown };
type Proposal =
  | { kind: "email"; lead: string; name: string; to: string; subject: string; text: string }
  | { kind: "book"; lead: string; name: string; email: string; start: string; tz: string; note: string }
  | { kind: "stage"; lead: string; name: string; status: string; note: string }
  | { kind: "follow_up"; lead: string; name: string; date: string; note: string };

const brief = (r: Row) => ({
  id: r.id, name: r.name, business: r.business, email: r.email, phone: r.phone, country: r.country, city: r.city,
  wants: r.wants, form: r.form, received: r.at, stage: r.meta.status, follow_up: r.meta.follow_up,
  call: r.meta.call?.start || r.booking_start || "", last_log: r.meta.log[r.meta.log.length - 1]?.outcome || "",
});

const TOOLS = [
  { name: "find_leads", description: "Search the CRM's leads. Returns short records. Use before acting on a lead you only know by name.", input_schema: { type: "object", properties: { query: { type: "string", description: "Words to match in name, business, email, phone, message or notes. Empty for all." }, stage: { type: "string", enum: [...STATUSES, ""] }, limit: { type: "number" } } } },
  { name: "get_lead", description: "Everything about one lead: what they sent, notes, call log and emails.", input_schema: { type: "object", properties: { id: { type: "string" } }, required: ["id"] } },
  { name: "free_times", description: "Sufyan's free 15-minute call slots on Cal.com for a month, in a time zone.", input_schema: { type: "object", properties: { month: { type: "string", description: "YYYY-MM" }, tz: { type: "string", description: "IANA time zone, e.g. America/New_York" } }, required: ["month", "tz"] } },
  { name: "propose_email", description: "Draft an email to a lead. Sufyan reviews and sends it himself.", input_schema: { type: "object", properties: { id: { type: "string" }, subject: { type: "string" }, text: { type: "string" } }, required: ["id", "subject", "text"] } },
  { name: "propose_booking", description: "Suggest booking a call for a lead at a free slot (start must come from free_times). Sufyan confirms it.", input_schema: { type: "object", properties: { id: { type: "string" }, start: { type: "string" }, tz: { type: "string" }, note: { type: "string" } }, required: ["id", "start", "tz"] } },
  { name: "propose_stage", description: "Suggest moving a lead to another pipeline stage.", input_schema: { type: "object", properties: { id: { type: "string" }, status: { type: "string", enum: [...STATUSES] }, note: { type: "string" } }, required: ["id", "status"] } },
  { name: "propose_follow_up", description: "Suggest a follow-up date for a lead.", input_schema: { type: "object", properties: { id: { type: "string" }, date: { type: "string", description: "YYYY-MM-DD" }, note: { type: "string" } }, required: ["id", "date"] } },
];

const SYSTEM = (today: string, focus: string) => `You are the assistant inside Sufyan Rauf's private CRM at sufyanrauf.com/leads. Sufyan is a freelance marketing and automation specialist (GoHighLevel CRM and automations, funnels, Google Ads, Meta Ads, AI solutions, websites) based in Pakistan, working with clients in the US, Canada, UK, Australia and elsewhere. Today is ${today}.
How to work:
- Be brief and practical. Plain sentences, no em dashes.
- Look things up with the tools before answering about leads. Never invent leads, numbers, prices, results, case studies or testimonials.
- You cannot send, book or change anything. To act, use a propose_ tool; Sufyan confirms each one with a button.
- Emails: short, warm, specific to what the lead asked for, signed "Sufyan". Use the booking link https://sufyanrauf.com/#book when a call helps. Promise nothing about results or prices.
- Bookings: always call free_times first in the lead's time zone and pick a real slot.
- When given a call transcript: summarise in 3 to 5 bullets (what they need, budget or timeline if said, objections), then suggest next steps and propose the right actions.
${focus}`;

export async function POST(req: Request) {
  const jar = await cookies();
  if (!sessionOk(jar.get(COOKIE)?.value)) return NextResponse.json({ ok: false, error: "signed_out" }, { status: 401 });
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return NextResponse.json({ ok: false, error: "no_key" }, { status: 503 });
  let body: { messages?: { role: string; text: string }[]; lead?: string; tz?: string };
  try { body = await req.json(); } catch { return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 }); }
  const history = (body.messages || []).slice(-20).filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.text === "string" && m.text.trim()).map((m) => ({ role: m.role as "user" | "assistant", content: m.text.slice(0, 30000) }));
  if (!history.length || history[history.length - 1].role !== "user") return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });

  const rows = await loadRows();
  const byId = new Map(rows.map((r) => [r.id, r]));
  const focusLead = body.lead && byId.get(body.lead);
  const focus = focusLead ? `Sufyan has this lead open right now: ${JSON.stringify(brief(focusLead))}. "This lead", "them" or "this person" means this lead.` : "";
  const origin = new URL(req.url).origin;
  const proposals: Proposal[] = [];

  async function run(name: string, input: Record<string, string>): Promise<unknown> {
    const lead = input.id ? byId.get(input.id) : undefined;
    switch (name) {
      case "find_leads": {
        const words = (input.query || "").toLowerCase().split(/\s+/).filter(Boolean);
        const hits = rows.filter((r) => (!input.stage || r.meta.status === input.stage) && words.every((w) => `${r.name} ${r.business} ${r.email} ${r.phone} ${r.message} ${r.wants} ${r.meta.notes}`.toLowerCase().includes(w)));
        return { total: hits.length, leads: hits.slice(0, Math.min(Number(input.limit) || 25, 50)).map(brief) };
      }
      case "get_lead":
        if (!lead) return { error: "No lead with that id. Use find_leads." };
        return { ...lead, meta: lead.meta, emails: (await loadMail(lead.id)).slice(-10).map((m) => ({ dir: m.dir, at: m.at, subject: m.subject, text: m.text.slice(0, 3000) })) };
      case "free_times": {
        const r = await fetch(`${origin}/api/booking/slots?month=${encodeURIComponent(input.month)}&tz=${encodeURIComponent(input.tz)}`);
        const j = await r.json().catch(() => ({}));
        if (!j.ok) return { error: "Calendar unavailable or bad month/time zone." };
        const days = Object.fromEntries(Object.entries(j.days as Record<string, string[]>).filter(([, v]) => v.length).slice(0, 14));
        return { tz: input.tz, days };
      }
      case "propose_email":
        if (!lead?.email) return { error: "That lead has no email address." };
        proposals.push({ kind: "email", lead: lead.id, name: lead.name, to: lead.email, subject: String(input.subject).slice(0, 200), text: String(input.text).slice(0, 8000) });
        return { ok: true, note: "Shown to Sufyan to review and send." };
      case "propose_booking":
        if (!lead) return { error: "No lead with that id." };
        if (!lead.email) return { error: "That lead has no email, so Cal.com can't send an invite. Ask Sufyan for it." };
        proposals.push({ kind: "book", lead: lead.id, name: lead.name, email: lead.email, start: input.start, tz: input.tz, note: input.note || "" });
        return { ok: true, note: "Shown to Sufyan to confirm." };
      case "propose_stage":
        if (!lead) return { error: "No lead with that id." };
        proposals.push({ kind: "stage", lead: lead.id, name: lead.name, status: input.status, note: input.note || "" });
        return { ok: true };
      case "propose_follow_up":
        if (!lead || !/^\d{4}-\d{2}-\d{2}$/.test(input.date || "")) return { error: "Need a lead id and a YYYY-MM-DD date." };
        proposals.push({ kind: "follow_up", lead: lead.id, name: lead.name, date: input.date, note: input.note || "" });
        return { ok: true };
    }
    return { error: "Unknown tool" };
  }

  const today = new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: body.tz || "Asia/Karachi" });
  const messages: Msg[] = history;
  try {
    for (let turn = 0; turn < 8; turn++) {
      const r = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json" },
        body: JSON.stringify({ model: MODEL(), max_tokens: 2000, system: SYSTEM(today, focus), tools: TOOLS, messages }),
        signal: AbortSignal.timeout(45000),
      });
      const j = (await r.json()) as { content?: { type: string; text?: string; id?: string; name?: string; input?: Record<string, string> }[]; stop_reason?: string; error?: { message?: string } };
      if (!r.ok || !j.content) {
        console.error("crm-ai", r.status, JSON.stringify(j).slice(0, 300));
        return NextResponse.json({ ok: false, error: r.status === 401 ? "bad_key" : r.status === 429 ? "busy" : "failed" }, { status: 502 });
      }
      messages.push({ role: "assistant", content: j.content });
      const uses = j.content.filter((c) => c.type === "tool_use");
      if (j.stop_reason !== "tool_use" || !uses.length) {
        const text = j.content.filter((c) => c.type === "text").map((c) => c.text).join("\n").trim();
        return NextResponse.json({ ok: true, reply: text, proposals });
      }
      const results = [];
      for (const u of uses) results.push({ type: "tool_result", tool_use_id: u.id, content: JSON.stringify(await run(u.name || "", u.input || {})).slice(0, 40000) });
      messages.push({ role: "user", content: results });
    }
    return NextResponse.json({ ok: true, reply: "That took too many steps. Try asking in a simpler way.", proposals });
  } catch (e) {
    console.error("crm-ai", e);
    return NextResponse.json({ ok: false, error: "failed" }, { status: 502 });
  }
}
