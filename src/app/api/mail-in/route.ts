import { NextResponse } from "next/server";
import { receiveMail } from "@/lib/mail";

// Resend's email.received webhook. The payload is only trusted for the email id: the email itself is read back
// from Resend's API with our own key, so a forged call can't put anything into the CRM.
export async function POST(req: Request) {
  let b: { type?: string; data?: { email_id?: string; id?: string } };
  try {
    b = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  if (b.type !== "email.received") return NextResponse.json({ ok: true, ignored: true });
  const id = String(b.data?.email_id || b.data?.id || "");
  const res = await receiveMail(id);
  return NextResponse.json({ ok: res !== "not_found", res }, { status: res === "not_found" ? 404 : 200 });
}
