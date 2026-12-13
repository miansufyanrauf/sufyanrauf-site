import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { COOKIE, sessionOk } from "@/lib/crm";
import { authUrl, makeState, oauthReady } from "@/lib/google-oauth";

export async function GET(req: Request) {
  const jar = await cookies();
  const session = jar.get(COOKIE)?.value;
  const base = new URL(req.url).origin;
  if (!sessionOk(session)) return NextResponse.redirect(`${base}/leads`);
  if (!oauthReady()) return NextResponse.redirect(`${base}/leads?google=not_ready#website`);
  return NextResponse.redirect(authUrl(`${base}/leads/google/callback`, makeState(session!)));
}
