import type { Metadata } from "next";
import { timingSafeEqual } from "node:crypto";
import { get, list } from "@vercel/blob";

// Private inbox for the free audit requests: /leads?key=… (LEADS_KEY in Vercel). Never indexed.
export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Leads", robots: { index: false, follow: false } };

type Lead = Record<string, string>;

function allowed(key: string | undefined) {
  const want = process.env.LEADS_KEY;
  if (!want || !key) return false;
  const a = Buffer.from(key), b = Buffer.from(want);
  return a.length === b.length && timingSafeEqual(a, b);
}

async function load(): Promise<Lead[]> {
  const out: Lead[] = [];
  let cursor: string | undefined;
  do {
    const r = await list({ prefix: "leads/", cursor, limit: 1000 });
    for (const b of r.blobs) {
      try {
        const g = await get(b.pathname, { access: "private" });
        if (!g || !g.stream) continue;
        out.push(JSON.parse(await new Response(g.stream).text()));
      } catch {
        /* skip a file that can't be read */
      }
    }
    cursor = r.hasMore ? r.cursor : undefined;
  } while (cursor);
  return out.sort((x, y) => (y.at || "").localeCompare(x.at || ""));
}

export default async function Leads({ searchParams }: { searchParams: Promise<{ key?: string }> }) {
  const { key } = await searchParams;
  if (!allowed(key)) {
    return <main style={{ padding: 40, fontFamily: "system-ui", color: "#111", background: "#fff", minHeight: "100vh" }}>Not found.</main>;
  }
  const leads = await load();
  const cell: React.CSSProperties = { padding: "10px 12px", borderBottom: "1px solid #e5e5e5", verticalAlign: "top", textAlign: "left" };
  return (
    <main data-clarity-mask="true" style={{ padding: "32px 24px", fontFamily: "system-ui, sans-serif", fontSize: 14, color: "#111", background: "#fff", minHeight: "100vh" }}>
      <h1 style={{ fontSize: 22, margin: "0 0 4px" }}>Free audit requests</h1>
      <p style={{ margin: "0 0 20px", color: "#666" }}>{leads.length} total, newest first. Times are UTC.</p>
      <div style={{ overflowX: "auto" }}>
        <table style={{ borderCollapse: "collapse", minWidth: 900, width: "100%" }}>
          <thead>
            <tr>{["When", "Name", "Business", "Website", "Email", "Phone", "Wants", "Message", "How they got here"].map((h) => <th key={h} style={{ ...cell, fontWeight: 600, background: "#f6f6f4" }}>{h}</th>)}</tr>
          </thead>
          <tbody>
            {leads.map((l, i) => (
              <tr key={i}>
                <td style={cell}>{(l.at || "").replace("T", " ").slice(0, 16)}</td>
                <td style={cell}>{l.name}</td>
                <td style={cell}>{l.business}</td>
                <td style={cell}>{l.website ? <a href={/^https?:\/\//.test(l.website) ? l.website : `https://${l.website}`} target="_blank" rel="noopener noreferrer">{l.website}</a> : "-"}</td>
                <td style={cell}><a href={`mailto:${l.email}`}>{l.email}</a></td>
                <td style={cell}>{l.phone ? <a href={`tel:${l.phone}`}>{l.phone}</a> : "-"}</td>
                <td style={cell}>{l.wants}</td>
                <td style={{ ...cell, maxWidth: 320, whiteSpace: "pre-wrap" }}>{l.message}</td>
                <td style={{ ...cell, color: "#666" }}>
                  {l.page}
                  {l.utm_source || l.utm_campaign ? <><br />{[l.utm_source, l.utm_medium, l.utm_campaign].filter(Boolean).join(" / ")}</> : null}
                  {l.country ? <><br />{[l.city, l.country].filter(Boolean).join(", ")}</> : null}
                  {l.cta ? <><br /><b style={{ color: "#333" }}>Clicked:</b> {l.cta}</> : null}
                  {l.first_landing ? <><br /><b style={{ color: "#333" }}>First visit:</b> {l.first_landing} via {l.first_ref || "direct"}{l.first_utm ? ` (${l.first_utm})` : ""}{l.first_at ? `, ${l.first_at.slice(0, 10)}` : ""}</> : null}
                  {l.trail ? <><br /><b style={{ color: "#333" }}>Pages:</b> {l.trail}</> : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
