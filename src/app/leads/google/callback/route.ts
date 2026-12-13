import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { revalidateTag } from "next/cache";
import { COOKIE, sessionOk } from "@/lib/crm";
import { finishAuth, stateOk } from "@/lib/google-oauth";

export async function GET(req: Request) {
  const url = new URL(req.url), base = url.origin;
  const jar = await cookies();
  const session = jar.get(COOKIE)?.value;
  if (!sessionOk(session)) return NextResponse.redirect(`${base}/leads`);
  if (url.searchParams.get("error")) return NextResponse.redirect(`${base}/leads?google=cancelled#website`);
  if (!stateOk(url.searchParams.get("state") || "", session!)) return NextResponse.redirect(`${base}/leads?google=expired#website`);
  try {
    await finishAuth(url.searchParams.get("code") || "", `${base}/leads/google/callback`);
  } catch (e) {
    const m = (e as Error).message;
    return NextResponse.redirect(`${base}/leads?google=${m === "scopes_missing" ? "scopes" : "failed"}#website`);
  }
  try { revalidateTag("crm-google", "max"); } catch {}
  return NextResponse.redirect(`${base}/leads?google=connected#website`);
}
