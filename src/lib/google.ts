import { unstable_cache } from "next/cache";
import { getVercelOidcToken } from "@vercel/oidc";
import { connection, oauthReady, oauthToken } from "./google-oauth";

/*
 * Read-only Google Analytics 4 and Search Console numbers for the CRM.
 * No key or secret is stored anywhere: on Vercel, the function's own OIDC token is exchanged at Google
 * (Workload Identity Federation) for a short-lived token of a read-only service account.
 * Settings, none of them secret:
 *   GCP_PROJECT_NUMBER, GCP_WIF_POOL, GCP_WIF_PROVIDER, GCP_SERVICE_ACCOUNT
 *   GA4_PROPERTY (default 568420380), GSC_SITE (default sc-domain:sufyanrauf.com)
 */

export type Point = { d: string; v: number };
export type Row4 = { key: string; clicks: number; impressions: number; ctr: number; position: number };
export type GaData = {
  users: number; newUsers: number; sessions: number; views: number; engagedRate: number; avgSeconds: number;
  prevUsers: number; prevSessions: number;
  daily: { d: string; users: number; sessions: number; views: number }[];
  countries: { code: string; name: string; users: number }[];
  channels: [string, number][]; pages: { path: string; title: string; views: number; users: number }[];
  devices: [string, number][]; sources: [string, number][]; cities: [string, number][];
};
export type GscData = {
  clicks: number; impressions: number; ctr: number; position: number;
  daily: { d: string; clicks: number; impressions: number; ctr: number; position: number }[];
  queries: Row4[]; pages: Row4[]; countries: Row4[]; devices: Row4[];
};
export type GoogleData =
  | { ok: true; at: string; days: number; ga: GaData | null; gsc: GscData | null; problems: string[]; via: "account" | "service"; email?: string; canConnect: boolean }
  | { ok: false; reason: "not_connected" | "error"; detail?: string; canConnect: boolean };

const env = (k: string) => (process.env[k] || "").trim();
export const googleConfigured = () =>
  !!(env("GCP_PROJECT_NUMBER") && env("GCP_WIF_POOL") && env("GCP_WIF_PROVIDER") && env("GCP_SERVICE_ACCOUNT"));

async function accessToken(): Promise<string> {
  const subject = await getVercelOidcToken();
  const audience = `//iam.googleapis.com/projects/${env("GCP_PROJECT_NUMBER")}/locations/global/workloadIdentityPools/${env("GCP_WIF_POOL")}/providers/${env("GCP_WIF_PROVIDER")}`;
  const sts = await fetch("https://sts.googleapis.com/v1/token", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      grantType: "urn:ietf:params:oauth:grant-type:token-exchange",
      audience,
      scope: "https://www.googleapis.com/auth/cloud-platform",
      requestedTokenType: "urn:ietf:params:oauth:token-type:access_token",
      subjectToken: subject,
      subjectTokenType: "urn:ietf:params:oauth:token-type:jwt",
    }),
    cache: "no-store",
  });
  if (!sts.ok) throw new Error(`sts ${sts.status} ${(await sts.text()).slice(0, 200)}`);
  const fed = (await sts.json()).access_token as string;
  const imp = await fetch(
    `https://iamcredentials.googleapis.com/v1/projects/-/serviceAccounts/${encodeURIComponent(env("GCP_SERVICE_ACCOUNT"))}:generateAccessToken`,
    {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${fed}` },
      body: JSON.stringify({
        scope: ["https://www.googleapis.com/auth/analytics.readonly", "https://www.googleapis.com/auth/webmasters.readonly"],
        lifetime: "600s",
      }),
      cache: "no-store",
    },
  );
  if (!imp.ok) throw new Error(`impersonate ${imp.status} ${(await imp.text()).slice(0, 200)}`);
  return (await imp.json()).accessToken as string;
}

async function post(url: string, token: string, body: unknown) {
  const r = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${token}` },
    body: JSON.stringify(body),
    cache: "no-store",
  });
  if (!r.ok) throw new Error(`${new URL(url).host} ${r.status} ${(await r.text()).slice(0, 200)}`);
  return r.json();
}

type GaRow = { dimensionValues?: { value: string }[]; metricValues?: { value: string }[] };
const num = (s?: string) => Number(s || 0) || 0;
const dim = (r: GaRow, i = 0) => r.dimensionValues?.[i]?.value || "";
const met = (r: GaRow, i = 0) => num(r.metricValues?.[i]?.value);
const ymd = (d: Date) => d.toISOString().slice(0, 10);
const notSet = (v: string) => !v || v === "(not set)" || v === "(other)";

async function ga(token: string, days: number): Promise<GaData> {
  const prop = env("GA4_PROPERTY") || "568420380";
  const url = `https://analyticsdata.googleapis.com/v1beta/properties/${prop}:batchRunReports`;
  const range = { startDate: `${days - 1}daysAgo`, endDate: "today" };
  const prev = { startDate: `${days * 2 - 1}daysAgo`, endDate: `${days}daysAgo` };
  const top = (dims: string[], metrics: string[], limit = 10) => ({
    dateRanges: [range], dimensions: dims.map((name) => ({ name })), metrics: metrics.map((name) => ({ name })),
    orderBys: [{ metric: { metricName: metrics[0] }, desc: true }], limit,
  });
  // batchRunReports takes at most 5 requests, so two batches
  const [r1, r2] = await Promise.all([
    post(url, token, { requests: [
      { dateRanges: [range, prev], metrics: ["activeUsers", "sessions", "screenPageViews", "newUsers", "engagementRate", "averageSessionDuration"].map((name) => ({ name })) },
      { dateRanges: [range], dimensions: [{ name: "date" }], metrics: [{ name: "activeUsers" }, { name: "sessions" }, { name: "screenPageViews" }], orderBys: [{ dimension: { dimensionName: "date" } }], limit: 400 },
      top(["countryId", "country"], ["activeUsers"], 12),
      top(["sessionDefaultChannelGroup"], ["sessions"], 8),
      top(["pagePath", "pageTitle"], ["screenPageViews", "activeUsers"], 12),
    ] }),
    post(url, token, { requests: [
      top(["deviceCategory"], ["activeUsers"], 5),
      top(["sessionSource"], ["sessions"], 8),
      top(["city"], ["activeUsers"], 8),
    ] }),
  ]);
  const [tot, daily, countries, channels, pages] = r1.reports as { rows?: GaRow[] }[];
  const [devices, sources, cities] = r2.reports as { rows?: GaRow[] }[];
  const rows = tot.rows || [];
  const cur = rows.find((r) => dim(r) === "date_range_0") || rows[0] || {};
  const old = rows.find((r) => dim(r) === "date_range_1") || {};
  const byDay = new Map((daily.rows || []).map((r) => [dim(r), r]));
  const out: GaData["daily"] = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = ymd(new Date(Date.now() - i * 864e5));
    const r = byDay.get(d.replaceAll("-", ""));
    out.push({ d, users: r ? met(r, 0) : 0, sessions: r ? met(r, 1) : 0, views: r ? met(r, 2) : 0 });
  }
  const pairs = (rs?: GaRow[]) => (rs || []).filter((r) => !notSet(dim(r))).map((r) => [dim(r), met(r)] as [string, number]);
  return {
    users: met(cur, 0), sessions: met(cur, 1), views: met(cur, 2), newUsers: met(cur, 3), engagedRate: met(cur, 4), avgSeconds: met(cur, 5),
    prevUsers: met(old, 0), prevSessions: met(old, 1),
    daily: out,
    countries: (countries.rows || []).filter((r) => !notSet(dim(r, 1))).map((r) => ({ code: dim(r, 0), name: dim(r, 1), users: met(r) })),
    channels: pairs(channels.rows),
    pages: (pages.rows || []).map((r) => ({ path: dim(r, 0), title: dim(r, 1), views: met(r, 0), users: met(r, 1) })),
    devices: pairs(devices.rows), sources: pairs(sources.rows), cities: pairs(cities.rows),
  };
}

type GscRow = { keys?: string[]; clicks: number; impressions: number; ctr: number; position: number };
async function gsc(token: string, days: number): Promise<GscData> {
  const site = env("GSC_SITE") || "sc-domain:sufyanrauf.com";
  const url = `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(site)}/searchAnalytics/query`;
  // Search Console data lags about two days
  const endDate = ymd(new Date(Date.now() - 2 * 864e5));
  const startDate = ymd(new Date(Date.now() - (days + 1) * 864e5));
  const q = (dimensions: string[], rowLimit = 25) => post(url, token, { startDate, endDate, dimensions, rowLimit, dataState: "all" });
  const [tot, daily, queries, pages, countries, devices] = await Promise.all([q([], 1), q(["date"], 500), q(["query"], 50), q(["page"], 25), q(["country"], 25), q(["device"], 5)]);
  const t: GscRow = tot.rows?.[0] || { clicks: 0, impressions: 0, ctr: 0, position: 0 };
  const map = (rows: GscRow[] | undefined, f: (k: string) => string = (k) => k): Row4[] =>
    (rows || []).map((r) => ({ key: f(r.keys![0]), clicks: r.clicks, impressions: r.impressions, ctr: r.ctr, position: r.position }));
  return {
    clicks: t.clicks, impressions: t.impressions, ctr: t.ctr, position: t.position,
    daily: ((daily.rows || []) as GscRow[]).map((r) => ({ d: r.keys![0], clicks: r.clicks, impressions: r.impressions, ctr: r.ctr, position: r.position })),
    queries: map(queries.rows), pages: map(pages.rows, (k) => k.replace(/^https?:\/\/[^/]+/, "") || "/"),
    countries: map(countries.rows, (k) => k.toUpperCase()), devices: map(devices.rows, (k) => k.toLowerCase()),
  };
}

async function load(days: number): Promise<GoogleData> {
  const canConnect = oauthReady();
  // your own connected Google account first; the keyless service account is the fallback
  const viaAccount = canConnect ? await oauthToken() : null;
  if (!viaAccount && !googleConfigured()) return { ok: false, reason: "not_connected", canConnect };
  try {
    const token = viaAccount || (await accessToken());
    const email = viaAccount ? (await connection())?.email : undefined;
    const problems: string[] = [];
    const say = (what: string, e: unknown) => {
      const m = String((e as Error)?.message || e);
      if (/ 403 /.test(m)) return viaAccount ? `${what}: your connected Google account (${email || "?"}) can't see this property.` : `${what}: Google hasn't let the CRM's read-only account in yet.`;
      return `${what}: ${m.slice(0, 160)}`;
    };
    const [g, s] = await Promise.all([
      ga(token, days).catch((e) => { problems.push(say("Google Analytics", e)); return null; }),
      gsc(token, days).catch((e) => { problems.push(say("Search Console", e)); return null; }),
    ]);
    // nothing worked: don't cache it, so the charts show up as soon as access is fixed
    if (!g && !s) throw new Error(problems.join(" · "));
    return { ok: true, at: new Date().toISOString(), days, ga: g, gsc: s, problems, via: viaAccount ? "account" : "service", email, canConnect };
  } catch (e) {
    // thrown, not returned, so a failure is never cached
    throw new Error(String((e as Error).message || e).slice(0, 300));
  }
}

// Google numbers change slowly: fetch at most every 30 minutes (connecting or disconnecting clears it)
const cached = unstable_cache(load, ["crm-google-v3"], { revalidate: 1800, tags: ["crm-google"] });

export async function loadGoogle(days = 28): Promise<GoogleData> {
  const canConnect = oauthReady();
  if (!canConnect && !googleConfigured()) return { ok: false, reason: "not_connected", canConnect };
  const timeout = new Promise<GoogleData>((r) => setTimeout(() => r({ ok: false, reason: "error", detail: "Google took too long to answer", canConnect }), 9000));
  try {
    return await Promise.race([cached(days), timeout]);
  } catch (e) {
    const m = String((e as Error).message || e);
    return { ok: false, reason: m.includes("google_disconnected") ? "not_connected" : "error", detail: m, canConnect };
  }
}
