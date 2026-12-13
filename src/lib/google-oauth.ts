import { createCipheriv, createDecipheriv, createHash, createHmac, randomBytes } from "node:crypto";
import { del, put } from "@vercel/blob";
import { readJson } from "./crm";

/*
 * "Connect Google": read-only access to GA4 and Search Console through Sufyan's own Google account (OAuth).
 * Settings: GOOGLE_CLIENT_ID (not secret), GOOGLE_CLIENT_SECRET (secret).
 * The refresh token is stored encrypted (AES-256-GCM) in the private Blob store at secure/google.json.
 */
export const SCOPES = ["openid", "email", "https://www.googleapis.com/auth/analytics.readonly", "https://www.googleapis.com/auth/webmasters.readonly"];
const FILE = "secure/google.json";
const id = () => (process.env.GOOGLE_CLIENT_ID || "").trim();
const secret = () => (process.env.GOOGLE_CLIENT_SECRET || "").trim();
export const oauthReady = () => !!(id() && secret());
const key = () => createHash("sha256").update(`sr-google:${secret()}:${process.env.LEADS_KEY || ""}`).digest();

function seal(text: string) {
  const iv = randomBytes(12), c = createCipheriv("aes-256-gcm", key(), iv);
  const enc = Buffer.concat([c.update(text, "utf8"), c.final()]);
  return [iv, c.getAuthTag(), enc].map((b) => b.toString("base64url")).join(".");
}
function open(box: string) {
  const [iv, tag, enc] = box.split(".").map((p) => Buffer.from(p, "base64url"));
  const d = createDecipheriv("aes-256-gcm", key(), iv);
  d.setAuthTag(tag);
  return Buffer.concat([d.update(enc), d.final()]).toString("utf8");
}

// state ties the Google round trip to this browser's CRM session and expires after 10 minutes
export function makeState(session: string) {
  const exp = String(Date.now() + 10 * 60e3), n = randomBytes(8).toString("base64url");
  const sig = createHmac("sha256", `sr-google-state:${secret()}`).update(`${exp}.${n}.${session}`).digest("base64url");
  return `${exp}.${n}.${sig}`;
}
export function stateOk(state: string, session: string) {
  const [exp, n, sig] = (state || "").split(".");
  if (!exp || !n || !sig || Number(exp) < Date.now()) return false;
  const want = createHmac("sha256", `sr-google-state:${secret()}`).update(`${exp}.${n}.${session}`).digest("base64url");
  return want === sig;
}

export function authUrl(redirect: string, state: string) {
  const q = new URLSearchParams({ client_id: id(), redirect_uri: redirect, response_type: "code", scope: SCOPES.join(" "), access_type: "offline", prompt: "consent", include_granted_scopes: "true", state });
  return `https://accounts.google.com/o/oauth2/v2/auth?${q}`;
}

export async function finishAuth(code: string, redirect: string) {
  const r = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ code, client_id: id(), client_secret: secret(), redirect_uri: redirect, grant_type: "authorization_code" }),
    cache: "no-store",
  });
  const j = (await r.json()) as { refresh_token?: string; id_token?: string; scope?: string };
  if (!r.ok || !j.refresh_token) throw new Error("no_refresh_token");
  let email = "";
  try { email = JSON.parse(Buffer.from((j.id_token || "").split(".")[1] || "", "base64url").toString()).email || ""; } catch {}
  const scope = j.scope || "";
  if (!scope.includes("analytics.readonly") || !scope.includes("webmasters.readonly")) throw new Error("scopes_missing");
  await put(FILE, JSON.stringify({ box: seal(j.refresh_token), email, at: new Date().toISOString() }), {
    access: "private", contentType: "application/json", addRandomSuffix: false, allowOverwrite: true,
  });
  return email;
}

export async function connection(): Promise<{ email: string; at: string } | null> {
  const f = await readJson<{ box: string; email: string; at: string }>(FILE).catch(() => null);
  return f?.box ? { email: f.email, at: f.at } : null;
}

// a fresh access token from the stored refresh token, or null when not connected
export async function oauthToken(): Promise<string | null> {
  if (!oauthReady()) return null;
  const f = await readJson<{ box: string }>(FILE).catch(() => null);
  if (!f?.box) return null;
  let refresh = "";
  try { refresh = open(f.box); } catch { return null; }
  const r = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ client_id: id(), client_secret: secret(), refresh_token: refresh, grant_type: "refresh_token" }),
    cache: "no-store",
  });
  const j = (await r.json().catch(() => ({}))) as { access_token?: string; error?: string };
  if (!r.ok || !j.access_token) throw new Error(j.error === "invalid_grant" ? "google_disconnected" : `oauth ${r.status}`);
  return j.access_token;
}

export async function disconnect() {
  const f = await readJson<{ box: string }>(FILE).catch(() => null);
  if (f?.box) {
    try { await fetch(`https://oauth2.googleapis.com/revoke?token=${encodeURIComponent(open(f.box))}`, { method: "POST" }); } catch {}
  }
  await del(FILE).catch(() => {});
}
