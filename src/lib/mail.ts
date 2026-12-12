import { get, put } from "@vercel/blob";
import { cleanMeta, loadRows, saveMeta, validId, type Meta } from "./crm";

/*
 * Email inside the CRM, on Resend's free plan.
 * - Sending: from MAIL_FROM (default "Sufyan Rauf <hello@sufyanrauf.com>") with the RESEND_API_KEY you already have.
 *   Replies are addressed to r-<lead id>@MAIL_INBOUND_DOMAIN when that is set, so they come back to the right lead.
 * - Receiving: Resend posts email.received to /api/mail-in. The email is then read back from Resend's API with
 *   RESEND_READ_KEY (a full-access key), which also proves the webhook is genuine: nobody else can make Resend
 *   hold an email in this account. A copy of every reply is sent to hello@ so it still reaches Gmail.
 * - Storage: mail/<lead id>.json, newest last.
 */

export type Mail = { id: string; dir: "out" | "in"; at: string; from: string; to: string; subject: string; text: string };
const FROM = () => process.env.MAIL_FROM || "Sufyan Rauf <hello@sufyanrauf.com>";
const INBOUND = () => (process.env.MAIL_INBOUND_DOMAIN || "").trim().toLowerCase();
export const mailCanReceive = () => !!(INBOUND() && (process.env.RESEND_READ_KEY || "").trim());

async function readMail(id: string): Promise<Mail[]> {
  try {
    const g = await get(`mail/${id}.json`, { access: "private", useCache: false });
    if (!g?.stream) return [];
    const j = JSON.parse(await new Response(g.stream).text());
    return Array.isArray(j?.messages) ? j.messages : [];
  } catch {
    return [];
  }
}
async function writeMail(id: string, messages: Mail[]) {
  await put(`mail/${id}.json`, JSON.stringify({ messages: messages.slice(-300) }, null, 2), {
    access: "private", contentType: "application/json", addRandomSuffix: false, allowOverwrite: true,
  });
}
export const loadMail = (id: string) => (validId(id) ? readMail(id) : Promise.resolve([]));

async function crmMeta(id: string): Promise<Meta> {
  try {
    const g = await get(`crm/${id}.json`, { access: "private", useCache: false });
    return cleanMeta(g?.stream ? JSON.parse(await new Response(g.stream).text()) : null);
  } catch {
    return cleanMeta(null);
  }
}

export async function sendLeadMail(id: string, to: string, subject: string, text: string): Promise<{ mail: Mail; meta: Meta }> {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error("no_key");
  // only route replies to the CRM once it can read them; until then they go to hello@ (Gmail) so nothing is lost
  const replyTo = mailCanReceive() ? `r-${id}@${INBOUND()}` : "hello@sufyanrauf.com";
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: FROM(), to: [to], reply_to: replyTo, subject, text }),
    signal: AbortSignal.timeout(10000),
  });
  const j = (await r.json().catch(() => ({}))) as { id?: string; message?: string };
  if (!r.ok || !j.id) throw new Error(`send_failed ${r.status} ${j.message || ""}`.trim());
  const mail: Mail = { id: j.id, dir: "out", at: new Date().toISOString(), from: FROM(), to, subject, text };
  await writeMail(id, [...(await readMail(id)), mail]);
  const meta = await crmMeta(id);
  if (meta.status === "new") meta.status = "contacted";
  meta.log.push({ at: mail.at, outcome: "Email sent", note: subject.slice(0, 200) });
  return { mail, meta: await saveMeta(id, meta) };
}

const addr = (s: string) => (s.match(/<([^>]+)>/)?.[1] || s).trim().toLowerCase();

// Called by /api/mail-in with the email_id from Resend's webhook.
export async function receiveMail(emailId: string): Promise<"saved" | "dup" | "unmatched" | "not_found"> {
  const key = (process.env.RESEND_READ_KEY || "").trim();
  if (!key || !/^[A-Za-z0-9-]{8,80}$/.test(emailId)) return "not_found";
  const r = await fetch(`https://api.resend.com/emails/receiving/${emailId}`, { headers: { Authorization: `Bearer ${key}` }, signal: AbortSignal.timeout(10000) });
  if (!r.ok) return "not_found";
  const e = (await r.json()) as { id?: string; from?: string; to?: string[] | string; subject?: string; text?: string; html?: string; created_at?: string };
  const tos = (Array.isArray(e.to) ? e.to : [e.to || ""]).map(addr);
  const from = e.from || "";
  // r-<lead id>@inbound domain names the lead; otherwise match the sender's email to a lead
  let id = tos.map((t) => t.match(/^r-([a-z0-9_-]{1,120})@/i)?.[1] || "").find((x) => x && validId(x)) || "";
  if (id) {
    // ids are case sensitive; the address may have been lower-cased on the way
    const rows = await loadRows();
    id = rows.find((x) => x.id.toLowerCase() === id.toLowerCase())?.id || "";
  }
  if (!id) {
    const rows = await loadRows();
    id = rows.find((x) => (x.email || "").toLowerCase() === addr(from))?.id || "";
  }
  const text = (e.text || (e.html || "").replace(/<style[\s\S]*?<\/style>/gi, "").replace(/<[^>]+>/g, " ").replace(/\s+\n/g, "\n")).trim().slice(0, 20000);
  const subject = (e.subject || "(no subject)").slice(0, 300);
  // always forward a copy to hello@ (and so to Gmail)
  await forward(from, subject, text, id).catch((x) => console.error("mail forward", x));
  if (!id) return "unmatched";
  const list = await readMail(id);
  if (list.some((m) => m.id === emailId)) return "dup";
  const mail: Mail = { id: emailId, dir: "in", at: e.created_at || new Date().toISOString(), from, to: tos.join(", "), subject, text };
  await writeMail(id, [...list, mail]);
  const meta = await crmMeta(id);
  meta.log.push({ at: mail.at, outcome: "Email received", note: subject.slice(0, 200) });
  await saveMeta(id, meta);
  return "saved";
}

async function forward(from: string, subject: string, text: string, id: string) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return;
  await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: "CRM replies <leads@sufyanrauf.com>", to: ["hello@sufyanrauf.com"], reply_to: addr(from),
      subject: `Reply: ${subject}`.slice(0, 200),
      text: `From: ${from}\n${id ? `Lead: https://sufyanrauf.com/leads#leads (saved on the lead)\n` : "Not matched to a lead.\n"}\n${text}`,
    }),
    signal: AbortSignal.timeout(8000),
  });
}
