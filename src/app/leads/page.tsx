import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { COOKIE, loadRows, sessionOk } from "@/lib/crm";
import { loadGoogle } from "@/lib/google";
import { CrmApp } from "./CrmApp";
import "./crm.css";

// Private lead CRM. Server-side login (see src/lib/crm.ts). Never indexed, no analytics on this path.
export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Leads", robots: { index: false, follow: false, nocache: true } };

export default async function Leads({ searchParams }: { searchParams: Promise<{ key?: string; e?: string }> }) {
  const { key, e } = await searchParams;
  // old links carried the key in the address; swap it for a cookie and drop it from the URL
  if (key) redirect(`/leads/auth?key=${encodeURIComponent(key)}`);

  const jar = await cookies();
  if (!sessionOk(jar.get(COOKIE)?.value)) {
    const configured = !!(process.env.CRM_PASSWORD || process.env.LEADS_KEY);
    return (
      <main className="crm crm-login" data-lenis-prevent>
        <form method="post" action="/leads/auth" className="crm-card">
          <h1><svg className="crm-logo" viewBox="0 0 28 20" aria-hidden="true"><path d="M2 15c2.2 2 9 2.4 9-1.8C11 9 2.5 11 2.5 6.4 2.5 2.6 8.6 2.3 10.6 4.2M15 18V2.5h5.2a4.2 4.2 0 0 1 0 8.4H15m5.2 0L26 18" /></svg> CRM</h1>
          {configured ? (
            <>
              <label htmlFor="pw">Password</label>
              <input id="pw" name="password" type="password" autoComplete="current-password" required autoFocus />
              {e ? <p className="crm-err" role="alert">That password didn&apos;t match.</p> : null}
              <button type="submit">Sign in</button>
            </>
          ) : (
            <p>Sign-in is not set up. Add CRM_PASSWORD (or LEADS_KEY) in Vercel.</p>
          )}
        </form>
      </main>
    );
  }

  let rows: Awaited<ReturnType<typeof loadRows>> = [];
  let error = "";
  const googleP = loadGoogle(28);
  try {
    rows = await loadRows();
  } catch {
    error = "Couldn't read the lead store. Check the Blob storage connection in Vercel.";
  }
  const google = await googleP;
  return <CrmApp rows={rows} error={error} now={new Date().toISOString()} google={google} />;
}
