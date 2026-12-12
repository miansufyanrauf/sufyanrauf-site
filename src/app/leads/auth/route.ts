import { NextResponse } from "next/server";
import { COOKIE, cookieOptions, newSession, passwordOk } from "@/lib/crm";

// Sign in / sign out for the /leads CRM.
// POST password=…  -> sets the session cookie and goes to /leads
// POST logout=1    -> clears it
// GET ?key=…       -> old bookmark links (/leads?key=…) land here once, then the key leaves the address bar.

export const dynamic = "force-dynamic";

const back = (req: Request, q = "") => NextResponse.redirect(new URL(`/leads${q}`, req.url), 303);
const slow = () => new Promise((r) => setTimeout(r, 900)); // blunts password guessing

async function signIn(req: Request, given: string | null) {
  if (!passwordOk(given)) {
    await slow();
    return back(req, "?e=1");
  }
  const res = back(req);
  res.cookies.set(COOKIE, newSession(), cookieOptions);
  return res;
}

export async function POST(req: Request) {
  const form = await req.formData().catch(() => null);
  if (form?.get("logout")) {
    const res = back(req);
    res.cookies.set(COOKIE, "", { ...cookieOptions, maxAge: 0 });
    return res;
  }
  const p = form?.get("password");
  return signIn(req, typeof p === "string" ? p : null);
}

export async function GET(req: Request) {
  return signIn(req, new URL(req.url).searchParams.get("key"));
}
