// Server-side Cal.com API v2 calls for the site's own booking calendar.
// Visitors' browsers only ever talk to sufyanrauf.com, so networks where cal.com is
// blocked or challenged by Cloudflare can still book.
// No API key is needed for a public event type. If one is ever needed, set CAL_API_KEY in Vercel.
import { site } from "@/content";

const API = "https://api.cal.com/v2";
export const CAL_USER = site.cal.link.split("/")[0];
export const CAL_EVENT = site.cal.link.split("/")[1];

export function calHeaders(version: string): HeadersInit {
  const h: Record<string, string> = { "cal-api-version": version, "Content-Type": "application/json" };
  if (process.env.CAL_API_KEY) h.Authorization = `Bearer ${process.env.CAL_API_KEY}`;
  return h;
}

export function validTimeZone(tz: unknown): tz is string {
  if (typeof tz !== "string" || tz.length > 64) return false;
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: tz });
    return true;
  } catch {
    return false;
  }
}

export { API as CAL_API };
