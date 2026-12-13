import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { revalidateTag } from "next/cache";
import { COOKIE, sessionOk } from "@/lib/crm";
import { disconnect } from "@/lib/google-oauth";

export async function POST(req: Request) {
  const base = new URL(req.url).origin;
  const jar = await cookies();
  if (!sessionOk(jar.get(COOKIE)?.value)) return NextResponse.redirect(`${base}/leads`, 303);
  await disconnect();
  try { revalidateTag("crm-google", "max"); } catch {}
  return NextResponse.redirect(`${base}/leads?google=disconnected#website`, 303);
}
