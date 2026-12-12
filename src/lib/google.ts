import { unstable_cache } from "next/cache";
import { getVercelOidcToken } from "@vercel/oidc";

/*
 * Read-only Google Analytics 4 and Search Console numbers for the CRM.
 * No key or secret is stored anywhere: on Vercel, the function's own OIDC token is exchanged at Google
 * (Workload Identity Federation) for a short-lived token of a read-only service account.
 * Settings, none of them secret:
 *   GCP_PROJECT_NUMBER, GCP_WIF_POOL, GCP_WIF_PROVIDER, GCP_SERVICE_ACCOUNT
 *   GA4_PROPERTY (default 568420380), GSC_SITE (default sc-domain:sufyanrauf.com)
 */

export type Point = { d: string; v: number };
export type GoogleData =
  | {
      ok: true;
      at: string;
      ga: { users: number; sessions: number; views: number; prevUsers: number; daily: Point[]; countries: [string, number][]; channels: [string, number][]; pages: [string, number][]; devices: [string, number][] } | null;
      gsc: { clicks: number; impressions: number; ctr: number; position: number; daily: { d: string; clicks: number; impressions: number }[]; queries: { q: string; clicks: number; impressions: number; position: number }[]; pages: [string, number][]; countries: [string, number][] } | null;
      problems: string[];
    }
  | { ok: false; reason: "not_connected" | "error"; detail?: string };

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
const pairs = (rows: GaRow[] | undefined): [string, number][] =>
  (rows || []).map((r) => [r.dimensionValues?.[0]?.value || "(not set)", num(r.metricValues?.[0]?.value)] as [string, number]).filter(([k]) => k !== "(not set)");
const ymd = (d: Date) => d.toISOString().slice(0, 10);

async function ga(token: string, days: number) {
  const prop = env("GA4_PROPERTY") || "568420380";
  const url = `https://analyticsdata.googleapis.com/v1beta/properties/${prop}:batchRunReports`;
  const range = { startDate: `${days}daysAgo`, endDate: "today" };
  const prev = { startDate: `${days * 2}daysAgo`, endDate: `${days + 1}daysAgo` };
  const top = (dim: string, metric = "activeUsers") => ({
    dateRanges: [range], dimensions: [{ name: dim }], metrics: [{ name: metric }],
    orderBys: [{ metric: { metricName: metric }, desc: true }], limit: 8,
  });
  const res = await post(url, token, {
    requests: [
      { dateRanges: [range, prev], metrics: [{ name: "activeUsers" }, { name: "sessions" }, { name: "screenPageViews" }] },
      { dateRanges: [range], dimensions: [{ name: "date" }], metrics: [{ name: "activeUsers" }], orderBys: [{ dimension: { dimensionName: "date" } }], limit: 400 },
      top("country"),
      top("sessionDefaultChannelGroup", "sessions"),
      top("pagePath", "screenPageViews"),
      top("deviceCategory"),
    ],
  });
  const [tot, daily, countries, channels, pages, devices] = res.reports as { rows?: GaRow[] }[];
  // with two date ranges, each row carries a dateRange dimension: date_range_0 is the current one
  const totRows = tot.rows || [];
  const cur = totRows.find((r) => r.dimensionValues?.[0]?.value === "date_range_0") || totRows[0];
  const old = totRows.find((r) => r.dimensionValues?.[0]?.value === "date_range_1");
  const byDay = new Map((daily.rows || []).map((r) => [r.dimensionValues![0].value, num(r.metricValues?.[0]?.value)]));
  const pts: Point[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = ymd(new Date(Date.now() - i * 864e5));
    pts.push({ d, v: byDay.get(d.replaceAll("-", "")) || 0 });
  }
  return {
    users: num(cur?.metricValues?.[0]?.value),
    sessions: num(cur?.metricValues?.[1]?.value),
    views: num(cur?.metricValues?.[2]?.value),
    prevUsers: num(old?.metricValues?.[0]?.value),
    daily: pts,
    countries: pairs(countries.rows),
    channels: pairs(channels.rows),
    pages: pairs(pages.rows),
    devices: pairs(devices.rows),
  };
}

type GscRow = { keys?: string[]; clicks: number; impressions: number; ctr: number; position: number };
async function gsc(token: string, days: number) {
  const site = env("GSC_SITE") || "sc-domain:sufyanrauf.com";
  const url = `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(site)}/searchAnalytics/query`;
  // Search Console data lags about two days
  const endDate = ymd(new Date(Date.now() - 2 * 864e5));
  const startDate = ymd(new Date(Date.now() - (days + 1) * 864e5));
  const q = (dimensions: string[], rowLimit = 10) => post(url, token, { startDate, endDate, dimensions, rowLimit });
  const [tot, daily, queries, pages, countries] = await Promise.all([q([], 1), q(["date"], 500), q(["query"], 15), q(["page"], 8), q(["country"], 8)]);
  const t: GscRow = tot.rows?.[0] || { clicks: 0, impressions: 0, ctr: 0, position: 0 };
  return {
    clicks: t.clicks, impressions: t.impressions, ctr: t.ctr, position: t.position,
    daily: ((daily.rows || []) as GscRow[]).map((r) => ({ d: r.keys![0], clicks: r.clicks, impressions: r.impressions })),
    queries: ((queries.rows || []) as GscRow[]).map((r) => ({ q: r.keys![0], clicks: r.clicks, impressions: r.impressions, position: r.position })),
    pages: ((pages.rows || []) as GscRow[]).map((r) => [r.keys![0].replace(/^https?:\/\/[^/]+/, "") || "/", r.impressions] as [string, number]),
    countries: ((countries.rows || []) as GscRow[]).map((r) => [r.keys![0].toUpperCase(), r.impressions] as [string, number]),
  };
}

async function load(days: number): Promise<GoogleData> {
  if (!googleConfigured()) return { ok: false, reason: "not_connected" };
  try {
    const token = await accessToken();
    const problems: string[] = [];
    const say = (what: string, e: unknown) => {
      const m = String((e as Error)?.message || e);
      return / 403 /.test(m) ? `${what}: the CRM's read-only account (${env("GCP_SERVICE_ACCOUNT")}) hasn't been given access yet.` : `${what}: ${m.slice(0, 160)}`;
    };
    const [g, s] = await Promise.all([
      ga(token, days).catch((e) => { problems.push(say("Google Analytics", e)); return null; }),
      gsc(token, days).catch((e) => { problems.push(say("Search Console", e)); return null; }),
    ]);
    // nothing worked: don't cache it, so the charts show up as soon as access is fixed
    if (!g && !s) throw new Error(problems.join(" · "));
    return { ok: true, at: new Date().toISOString(), ga: g, gsc: s, problems };
  } catch (e) {
    // thrown, not returned, so a failure is never cached
    throw new Error(String((e as Error).message || e).slice(0, 300));
  }
}

// Google numbers change slowly: fetch at most every 30 minutes
const cached = unstable_cache(load, ["crm-google-v1"], { revalidate: 1800 });

export async function loadGoogle(days = 28): Promise<GoogleData> {
  if (!googleConfigured()) return { ok: false, reason: "not_connected" };
  const timeout = new Promise<GoogleData>((r) => setTimeout(() => r({ ok: false, reason: "error", detail: "Google took too long to answer" }), 8000));
  try {
    return await Promise.race([cached(days), timeout]);
  } catch (e) {
    return { ok: false, reason: "error", detail: String((e as Error).message || e) };
  }
}
