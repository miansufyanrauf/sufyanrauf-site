"use client";

import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import { addLead, bookForLead, deleteLeads, getGoogle, getMail, saveLead, sendMail } from "./actions";
import type { GoogleData, Point } from "@/lib/google";

type Status = "new" | "contacted" | "booked" | "proposal" | "won" | "lost";
type LogEntry = { at: string; outcome: string; note: string };
type Meta = { status: Status; notes: string; follow_up: string; updated: string; log: LogEntry[]; call?: { uid: string; start: string; tz: string; status: string } };
type Row = Record<string, string> & { id: string; meta: Meta };
type Tab = "dashboard" | "leads" | "contacts" | "pipeline" | "bookings" | "website";

const STATUSES: Status[] = ["new", "contacted", "booked", "proposal", "won", "lost"];
const LABEL: Record<Status, string> = { new: "New", contacted: "Contacted", booked: "Call booked", proposal: "Proposal sent", won: "Won", lost: "Lost" };
const OUTCOMES = ["No answer", "Left voicemail", "WhatsApp sent", "Email sent", "Talked: interested", "Talked: not now", "Talked: not interested", "Call booked", "Proposal sent", "Won", "Lost"];
// Logging one of these moves the lead to that stage, so the pipeline keeps itself up to date.
const OUTCOME_STATUS: Record<string, Status> = { "No answer": "contacted", "Left voicemail": "contacted", "WhatsApp sent": "contacted", "Email sent": "contacted", "Talked: interested": "contacted", "Talked: not now": "contacted", "Call booked": "booked", "Proposal sent": "proposal", Won: "won", Lost: "lost", "Talked: not interested": "lost" };
const TABS: [Tab, string][] = [["dashboard", "Dashboard"], ["leads", "Leads"], ["contacts", "Contacts"], ["pipeline", "Pipeline"], ["bookings", "Bookings"], ["website", "Website & Google"]];
const CLARITY = "https://clarity.microsoft.com/projects/view/zqj62wo3zb";
const GA4 = "https://analytics.google.com/analytics/web/#/a419469361p568420380/reports/intelligenthome";
const GSC = "https://search.google.com/search-console/performance/search-analytics?resource_id=sc-domain%3Asufyanrauf.com";
const CAL = "https://app.cal.com/bookings/upcoming";
const LOGO_D = "M2 15c2.2 2 9 2.4 9-1.8C11 9 2.5 11 2.5 6.4 2.5 2.6 8.6 2.3 10.6 4.2M15 18V2.5h5.2a4.2 4.2 0 0 1 0 8.4H15m5.2 0L26 18";

// Field order and labels for the detail view. Anything else in a lead file is shown after these, so nothing is hidden.
const LABELS: [string, string][] = [
  ["name", "Name"], ["email", "Email"], ["phone", "Phone"], ["business", "Business"], ["website", "Website"],
  ["booking_start", "Call time"], ["booking_status", "Booking"], ["booked_via", "Booked via"], ["booking_tz", "Their time zone"],
  ["wants", "Wants"], ["spend", "Ad spend"], ["message", "Message"], ["form", "Form"], ["page", "Sent from page"],
  ["cta", "Button clicked"], ["utm_source", "Source"], ["utm_medium", "UTM medium"], ["utm_campaign", "Campaign"],
  ["first_landing", "First visit page"], ["first_ref", "First visit came from"], ["first_utm", "First visit UTM"],
  ["first_at", "First visit time"], ["trail", "Pages viewed"], ["city", "City"], ["country", "Country"], ["at", "Received"],
];
const KNOWN = new Set([...LABELS.map(([k]) => k), "id", "meta", "booking_uid"]);

const host = (u: string) => {
  try { return new URL(/^https?:\/\//.test(u) ? u : `https://${u}`).hostname.replace(/^www\./, ""); } catch { return u; }
};
const NICE: Record<string, string> = { google: "Google search", "google.com": "Google search", bing: "Bing", "bing.com": "Bing", "cold-email": "Cold email", cold_email: "Cold email", email: "Email", linkedin: "LinkedIn", "linkedin.com": "LinkedIn", "lnkd.in": "LinkedIn", facebook: "Facebook", "facebook.com": "Facebook", "m.facebook.com": "Facebook", instagram: "Instagram", "instagram.com": "Instagram", "l.instagram.com": "Instagram", upwork: "Upwork", "upwork.com": "Upwork", chatgpt: "ChatGPT", "chatgpt.com": "ChatGPT" };
const nice = (s: string) => NICE[s.toLowerCase()] || NICE[s.toLowerCase().replace(/^www\./, "")] || s;
const sourceOf = (r: Row) =>
  nice(r.utm_source || (r.form === "booking" && !r.first_ref ? "Cal.com" : "") || (r.first_ref && r.first_ref !== "direct" ? host(r.first_ref) : "") || (r.form === "manual" ? "Added by hand" : "Direct"));
let regionNames: Intl.DisplayNames | null = null;
const countryName = (c: string) => {
  if (!c || !/^[A-Z]{2}$/.test(c)) return c;
  try { regionNames ||= new Intl.DisplayNames(["en"], { type: "region" }); return regionNames.of(c) || c; } catch { return c; }
};
const when = (iso: string) => {
  if (!iso) return "";
  const d = new Date(iso);
  return isNaN(+d) ? iso : d.toLocaleString(undefined, { year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
};
const ago = (iso: string, now: number) => {
  const m = Math.round((now - +new Date(iso)) / 60000);
  if (!iso || isNaN(m)) return "";
  if (m < 60) return `${Math.max(m, 1)}m ago`;
  if (m < 1440) return `${Math.round(m / 60)}h ago`;
  if (m < 2880) return "Yesterday";
  return new Date(iso).toLocaleDateString(undefined, { day: "numeric", month: "short" });
};
const webUrl = (w: string) => (/^https?:\/\//.test(w) ? w : `https://${w}`);
const digits = (p: string) => p.replace(/[^\d]/g, "");
const isDue = (r: Row, today: string) => !!r.meta.follow_up && r.meta.follow_up <= today && r.meta.status !== "won" && r.meta.status !== "lost";
const isBooking = (r: Row) => !!r.booking_start && (r.form === "booking" || !!r.meta.call);
// a call booked for a lead from the CRM is kept in its CRM record; show it like any booking
const withCall = (r: Row): Row => (r.meta.call ? ({ ...r, booking_start: r.meta.call.start, booking_status: r.meta.call.status === "cancelled" ? "cancelled" : "booked", booking_tz: r.meta.call.tz } as unknown as Row) : r);

function csv(rows: Row[]) {
  const keys = [...LABELS.map(([k]) => k), "status", "follow_up", "notes"];
  const q = (v: string) => `"${(v || "").replace(/"/g, '""')}"`;
  const body = rows.map((r) => keys.map((k) => q(k === "status" || k === "follow_up" || k === "notes" ? r.meta[k] : r[k])).join(","));
  const blob = new Blob([[keys.join(","), ...body].join("\n")], { type: "text/csv" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `leads-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(a.href);
}

function top(rows: Row[], f: (r: Row) => string, n = 5) {
  const m = new Map<string, number>();
  rows.forEach((r) => { const k = f(r); if (k) m.set(k, (m.get(k) || 0) + 1); });
  return [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, n);
}

function Logo() {
  return (
    <svg className="crm-logo" viewBox="0 0 28 20" aria-hidden="true">
      <path className="crm-logo-ghost" d={LOGO_D} />
      <path className="crm-logo-ink" d={LOGO_D} pathLength={1} />
      <circle className="crm-logo-pen" r="1.6" style={{ offsetPath: `path("${LOGO_D}")` }} />
    </svg>
  );
}

export function CrmApp({ rows: initial, error, now, google }: { rows: Row[]; error: string; now: string; google: GoogleData }) {
  const [raw, setRows] = useState(initial);
  const rows = useMemo(() => raw.map(withCall), [raw]);
  const [tab, setTab] = useState<Tab>("dashboard");
  const [openId, setOpenId] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const nowMs = +new Date(now);
  const today = now.slice(0, 10);

  // The website's smooth scrolling (Lenis) takes over the mouse wheel; the CRM scrolls natively.
  useEffect(() => {
    const w = window as Window & { lenis?: { stop: () => void; start: () => void }; __lenis?: { stop: () => void; start: () => void } };
    const l = w.lenis || w.__lenis;
    l?.stop();
    return () => l?.start();
  }, []);
  // Dates and times are shown in the viewer's own time zone, so the screen is drawn in the browser only.
  const [ready, setReady] = useState(false);
  // The tab lives in the address (#pipeline), so a refresh or a phone bookmark opens the same screen.
  useEffect(() => {
    const read = () => { const h = location.hash.slice(1) as Tab; if (TABS.some(([t]) => t === h)) setTab(h); };
    read();
    setReady(true);
    addEventListener("hashchange", read);
    return () => removeEventListener("hashchange", read);
  }, []);
  const go = (t: Tab) => { setTab(t); history.replaceState(null, "", `#${t}`); window.scrollTo(0, 0); };
  const openLead = (id: string) => setOpenId(id);
  const update = (id: string, meta: Meta) => setRows((rs) => rs.map((r) => (r.id === id ? ({ ...r, meta } as Row) : r)));
  const [toast, setToast] = useState<{ msg: string; bad?: boolean; n: number } | null>(null);
  const notify = (msg: string, bad?: boolean) => setToast({ msg, bad, n: Date.now() });
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(null), 3200); return () => clearTimeout(t); }, [toast]);
  const [confirmIds, setConfirmIds] = useState<string[] | null>(null);
  const removed = (ids: string[]) => {
    const gone = new Set(ids);
    setRows((rs) => rs.filter((r) => !gone.has(r.id)));
    if (openId && gone.has(openId)) setOpenId(null);
    notify(ids.length === 1 ? "Lead deleted" : `${ids.length} leads deleted`);
  };
  const open = rows.find((r) => r.id === openId) || null;
  // result of connecting Google comes back as ?google=...
  useEffect(() => {
    const g = new URLSearchParams(location.search).get("google");
    if (!g) return;
    const msg: Record<string, [string, boolean?]> = { connected: ["Google connected. Your charts are loading."], disconnected: ["Google disconnected."], cancelled: ["Google connection cancelled.", true], expired: ["That took too long. Try Connect Google again.", true], scopes: ["Please tick both Analytics and Search Console on Google's screen.", true], failed: ["Google didn't finish connecting. Try again.", true], not_ready: ["Google connection isn't set up yet.", true] };
    const [m, bad] = msg[g] || ["", false];
    if (m) notify(m, bad);
    history.replaceState(null, "", `/leads${location.hash}`);
  }, []);
  // Escape closes the top layer: the delete popup first, then the lead drawer
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key !== "Escape") return; if (confirmIds) setConfirmIds(null); else if (openId) setOpenId(null); };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [confirmIds, openId]);
  const newCount = rows.filter((r) => r.meta.status === "new").length;
  const upcoming = rows.filter((r) => isBooking(r) && r.booking_status !== "cancelled" && +new Date(r.booking_start) > nowMs).length;

  if (!ready) return <div className="crm" data-lenis-prevent aria-busy="true"><p className="crm-dim" style={{ margin: "auto", padding: 40 }}>Loading leads…</p></div>;
  return (
    <div className="crm" data-lenis-prevent data-clarity-mask="true">
      <nav className="crm-nav" aria-label="CRM">
        <div className="crm-brand"><Logo /><span>Sufyan Rauf <em>CRM</em></span></div>
        {TABS.map(([t, label]) => (
          <button key={t} type="button" className="crm-navlink" aria-current={tab === t ? "page" : undefined} onClick={() => go(t)}>
            <span className="crm-full">{label}</span><span className="crm-short" aria-hidden="true">{t === "dashboard" ? "Home" : t === "website" ? "Google" : t === "bookings" ? "Calls" : t === "contacts" ? "People" : t === "pipeline" ? "Board" : label}</span>
            {t === "leads" && newCount ? <span className="crm-count is-hot">{newCount} new</span> : null}
            {t === "bookings" && upcoming ? <span className="crm-count">{upcoming}</span> : null}
          </button>
        ))}
        <form method="post" action="/leads/auth" className="crm-signout"><input type="hidden" name="logout" value="1" /><button type="submit">Sign out</button></form>
      </nav>

      <main className="crm-main">
        {error ? <p className="crm-err" role="alert">{error}</p> : null}
        {adding ? <AddLead onClose={() => setAdding(false)} onAdded={(r) => { setRows((rs) => [r, ...rs]); setAdding(false); openLead(r.id); }} /> : null}
        {tab === "dashboard" ? <Dashboard rows={rows} nowMs={nowMs} today={today} go={go} openLead={openLead} onAdd={() => setAdding(true)} google={google} /> : null}
        {tab === "leads" ? <Leads rows={rows} nowMs={nowMs} today={today} openId={openId} setOpenId={setOpenId} onSaved={update} onAdd={() => setAdding(true)} onDelete={setConfirmIds} notify={notify} /> : null}
        {tab === "contacts" ? <Contacts rows={rows} nowMs={nowMs} openLead={openLead} /> : null}
        {tab === "pipeline" ? <Pipeline rows={rows} nowMs={nowMs} today={today} openLead={openLead} onSaved={update} /> : null}
        {tab === "bookings" ? <Bookings rows={rows} nowMs={nowMs} openLead={openLead} /> : null}
        {tab === "website" ? <Website rows={rows} google={google} /> : null}
      </main>

      {open ? (
        <div className="crm-layer" onMouseDown={(e) => { if (e.target === e.currentTarget) setOpenId(null); }}>
          <Detail key={open.id} row={open} onClose={() => setOpenId(null)} onSaved={(id, m, msg) => { update(id, m); notify(msg || "Saved"); }} onDelete={() => setConfirmIds([open.id])} />
        </div>
      ) : null}
      {confirmIds ? <ConfirmDelete ids={confirmIds} rows={rows} onClose={() => setConfirmIds(null)} onDone={(ids) => { setConfirmIds(null); removed(ids); }} onError={(m) => notify(m, true)} /> : null}
      <AiDock rows={rows} openId={openId} onSaved={(id, m, msg) => { update(id, m); notify(msg); }} openLead={openLead} />
      {toast ? <div key={toast.n} className={`crm-toast${toast.bad ? " is-bad" : ""}`} role="status">{toast.msg}</div> : null}
    </div>
  );
}

/* ---------------- Dashboard ---------------- */

function Dashboard({ rows, nowMs, today, go, openLead, onAdd, google }: { rows: Row[]; nowMs: number; today: string; go: (t: Tab) => void; openLead: (id: string) => void; onAdd: () => void; google: GoogleData }) {
  const [days, setDays] = useState(28);
  const from = nowMs - days * 864e5;
  const prevFrom = from - days * 864e5;
  const inRange = rows.filter((r) => +new Date(r.at) >= from);
  const prev = rows.filter((r) => +new Date(r.at) >= prevFrom && +new Date(r.at) < from).length;
  const booked = inRange.filter((r) => isBooking(r)).length;
  const cancelled = inRange.filter((r) => isBooking(r) && r.booking_status === "cancelled").length;
  const won = rows.filter((r) => r.meta.status === "won").length;
  const due = rows.filter((r) => isDue(r, today)).sort((a, b) => a.meta.follow_up.localeCompare(b.meta.follow_up));
  const calls = rows.filter((r) => isBooking(r) && r.booking_status !== "cancelled" && +new Date(r.booking_start) > nowMs).sort((a, b) => a.booking_start.localeCompare(b.booking_start));
  // greeting and date use the viewer's own clock, set after load so the server's time zone never shows
  const [greet, setGreet] = useState("Hello");
  const [dateLine, setDateLine] = useState("");
  useEffect(() => {
    const h = new Date().getHours();
    setGreet(h < 5 ? "Good evening" : h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening");
    setDateLine(new Date().toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" }));
  }, []);

  // leads per day for the chart
  const n = days;
  const perDay = Array.from({ length: n }, (_, i) => {
    const d = new Date(nowMs - (n - 1 - i) * 864e5).toISOString().slice(0, 10);
    return { d, c: rows.filter((r) => (r.at || "").slice(0, 10) === d).length };
  });
  const max = Math.max(1, ...perDay.map((p) => p.c));
  const bw = 700 / n;

  return (
    <>
      <header className="crm-head">
        <div>
          <p className="crm-eyebrow">{dateLine || "\u00a0"}</p>
          <h1>{greet}, Sufyan. {calls.length ? <em>{calls.length} {calls.length === 1 ? "call" : "calls"}</em> : null}{calls.length ? " coming up." : null}</h1>
        </div>
        <div className="crm-row">
          <div role="group" aria-label="Date range" className="crm-row">
            {[7, 28, 90].map((d) => <button key={d} type="button" className="crm-chip" aria-pressed={days === d} onClick={() => setDays(d)}>{d} days</button>)}
          </div>
          <button type="button" className="crm-btn is-amber" onClick={onAdd}>+ Add lead</button>
        </div>
      </header>

      <section className="crm-kpis" aria-label="Key numbers">
        <Kpi label="New leads" value={inRange.length} note={`${inRange.length - prev >= 0 ? "+" : ""}${inRange.length - prev} vs previous ${days}d`} good={inRange.length >= prev} />
        <Kpi label="Calls booked" value={booked} note={cancelled ? `${cancelled} cancelled` : "from your calendar"} />
        <Kpi label="Follow-ups due" value={due.length} note={due.length ? "do these today" : "all clear"} hot={!!due.length} />
        <Kpi label="Won" value={won} note={rows.length ? `${Math.round((won / rows.length) * 100)}% of all leads` : "no leads yet"} />
        {google.ok && google.ga ? (
          <button type="button" className="crm-kpi is-link" onClick={() => go("website")}><span>Website visitors, 28d</span><b>{fmt(google.ga.users)}</b><small>{google.gsc ? `${fmt(google.gsc.impressions)} Google impressions` : "open Website & Google"}</small></button>
        ) : (
          <button type="button" className="crm-kpi is-link" onClick={() => go("website")}><span>Website & Google</span><b>Open</b><small>visitors, searches, countries</small></button>
        )}
      </section>

      <WebStrip google={google} go={go} />

      <section className="crm-grid2">
        <div className="crm-panel">
          <div className="crm-panelhead"><h2>Leads per day, last {days} days</h2><span className="crm-dim">{inRange.length} total</span></div>
          <svg viewBox="0 0 700 180" role="img" aria-label={`Bar chart of leads per day. ${inRange.length} leads in the last ${days} days, at most ${max} in one day.`} className="crm-chart">
            <line x1="0" y1="160" x2="700" y2="160" className="crm-axis" />
            {perDay.map((p, i) => p.c ? <rect key={p.d} x={i * bw + bw * 0.18} y={160 - (p.c / max) * 140} width={bw * 0.64} height={(p.c / max) * 140} rx="3" className="crm-bar"><title>{`${p.d}: ${p.c}`}</title></rect> : null)}
            <text x="0" y="176" className="crm-tick">{perDay[0].d.slice(5)}</text>
            <text x="700" y="176" textAnchor="end" className="crm-tick">{perDay[n - 1].d.slice(5)}</text>
            <text x="0" y="14" className="crm-tick">{max}</text>
          </svg>
        </div>
        <div className="crm-panel">
          <h2>Where leads come from</h2>
          <Bars items={top(inRange, sourceOf)} />
          <h2 style={{ marginTop: 18 }}>Where they are</h2>
          <Bars items={top(inRange, (r) => countryName(r.country))} />
        </div>
      </section>

      <section className="crm-grid3">
        <div className="crm-panel">
          <div className="crm-panelhead"><h2>Follow-ups due</h2><button type="button" className="crm-linkbtn" onClick={() => go("leads")}>All leads</button></div>
          {due.length ? due.slice(0, 5).map((r) => (
            <div key={r.id} className="crm-item is-hot">
              <button type="button" className="crm-itemmain" onClick={() => openLead(r.id)}><b>{r.name}</b><span>{r.meta.follow_up < today ? "Overdue" : "Today"}{r.meta.log.length ? ` · ${r.meta.log[r.meta.log.length - 1].outcome}` : ""}</span></button>
              {r.phone ? <a className="crm-btn is-amber is-sm" href={`tel:${r.phone}`}>Call</a> : <button type="button" className="crm-btn is-sm" onClick={() => openLead(r.id)}>Open</button>}
            </div>
          )) : <p className="crm-dim">Nothing due. Set a follow-up date on a lead and it shows here.</p>}
        </div>
        <div className="crm-panel">
          <div className="crm-panelhead"><h2>Upcoming calls</h2><button type="button" className="crm-linkbtn" onClick={() => go("bookings")}>Bookings</button></div>
          {calls.length ? calls.slice(0, 4).map((r) => <CallItem key={r.id} r={r} openLead={openLead} />) : <p className="crm-dim">No calls booked yet.</p>}
        </div>
        <div className="crm-panel">
          <div className="crm-panelhead"><h2>Pipeline</h2><button type="button" className="crm-linkbtn" onClick={() => go("pipeline")}>Open board</button></div>
          <ul className="crm-plain">
            {STATUSES.map((s) => <li key={s} className={`t-${s}`}><span>{LABEL[s]}</span><b>{rows.filter((r) => r.meta.status === s).length}</b></li>)}
          </ul>
        </div>
      </section>
    </>
  );
}

function Kpi({ label, value, note, good, hot }: { label: string; value: number; note: string; good?: boolean; hot?: boolean }) {
  return <div className={`crm-kpi${hot ? " is-hot" : ""}`}><span>{label}</span><b>{value}</b><small className={good ? "is-good" : ""}>{note}</small></div>;
}

function Bars({ items }: { items: [string, number][] }) {
  const max = Math.max(1, ...items.map(([, n]) => n));
  if (!items.length) return <p className="crm-dim">None yet</p>;
  return (
    <ul className="crm-bars">
      {items.map(([k, n]) => <li key={k}><div><span title={k}>{k}</span><b>{n}</b></div><i style={{ width: `${(n / max) * 100}%` }} /></li>)}
    </ul>
  );
}

function CallItem({ r, openLead }: { r: Row; openLead: (id: string) => void }) {
  const d = new Date(r.booking_start);
  const cancelled = r.booking_status === "cancelled";
  return (
    <button type="button" className={`crm-item crm-call${cancelled ? " is-off" : ""}`} onClick={() => openLead(r.id)}>
      <span className="crm-date"><small>{d.toLocaleDateString(undefined, { weekday: "short" })}</small>{d.getDate()}</span>
      <span className="crm-itemmain"><b>{r.name} · {d.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })}</b><span>{cancelled ? "Cancelled" : `Booked via ${r.booked_via || "Cal.com"}`}{r.booking_tz ? ` · they're in ${r.booking_tz}` : ""}</span></span>
    </button>
  );
}

/* ---------------- Leads ---------------- */

type SortKey = "at" | "name" | "stage";
function Leads({ rows, nowMs, today, openId, setOpenId, onSaved, onAdd, onDelete, notify }: { rows: Row[]; nowMs: number; today: string; openId: string | null; setOpenId: (id: string | null) => void; onSaved: (id: string, m: Meta) => void; onAdd: () => void; onDelete: (ids: string[]) => void; notify: (m: string, bad?: boolean) => void }) {
  const [picked, setPicked] = useState<Set<string>>(new Set());
  const [sort, setSort] = useState<{ k: SortKey; asc: boolean }>({ k: "at", asc: false });
  const [moving, startMove] = useTransition();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<"" | Status | "due">("");
  const [form, setForm] = useState("");
  const [source, setSource] = useState("");
  const forms = useMemo(() => [...new Set(rows.map((r) => r.form || "lead"))].sort(), [rows]);
  const sources = useMemo(() => top(rows, sourceOf, 50).map(([k]) => k), [rows]);
  const counts = useMemo(() => {
    const c: Record<string, number> = { all: rows.length, due: 0 };
    STATUSES.forEach((s) => (c[s] = 0));
    rows.forEach((r) => { c[r.meta.status]++; if (isDue(r, today)) c.due++; });
    return c;
  }, [rows, today]);
  const shown = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    return rows.filter((r) => {
      if (status === "due" ? !isDue(r, today) : status && r.meta.status !== status) return false;
      if (form && (r.form || "lead") !== form) return false;
      if (source && sourceOf(r) !== source) return false;
      if (words.length) {
        const hay = Object.entries(r).map(([k, v]) => (k === "meta" ? `${r.meta.notes} ${r.meta.status}` : v)).join(" ").toLowerCase();
        if (!words.every((w) => hay.includes(w))) return false;
      }
      return true;
    }).sort((a, b) => {
      const v = sort.k === "name" ? (a.name || "").localeCompare(b.name || "") : sort.k === "stage" ? STATUSES.indexOf(a.meta.status) - STATUSES.indexOf(b.meta.status) : (a.at || "").localeCompare(b.at || "");
      return sort.asc ? v : -v;
    });
  }, [rows, q, status, form, source, today, sort]);
  // forget picks for leads that are gone or filtered out
  const visible = new Set(shown.map((r) => r.id));
  const sel = [...picked].filter((id) => visible.has(id));
  const allOn = !!shown.length && sel.length === shown.length;
  const toggle = (id: string) => setPicked((p) => { const n = new Set(p); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  const sortBy = (k: SortKey) => setSort((s) => ({ k, asc: s.k === k ? !s.asc : k !== "at" }));
  const arrow = (k: SortKey) => (sort.k === k ? (sort.asc ? " ↑" : " ↓") : "");
  const ariaSort = (k: SortKey) => (sort.k === k ? (sort.asc ? "ascending" : "descending") : "none") as "ascending" | "descending" | "none";
  const moveAll = (to: Status) =>
    startMove(async () => {
      let ok = 0;
      for (const id of sel) {
        const r = rows.find((x) => x.id === id);
        if (!r || r.meta.status === to) continue;
        const res = await saveLead(id, { status: to, notes: r.meta.notes, follow_up: r.meta.follow_up, log: [...r.meta.log, { at: new Date().toISOString(), outcome: `Moved to ${LABEL[to]}`, note: "" }] });
        if (res.ok) { onSaved(id, res.meta); ok++; } else { notify(res.error === "signed_out" ? "You were signed out. Reload and sign in." : "Couldn't move every lead. Try again.", true); break; }
      }
      if (ok) notify(`${ok} lead${ok === 1 ? "" : "s"} moved to ${LABEL[to]}`);
      setPicked(new Set());
    });
  const formName = (f: string) => (f === "free-audit" ? "Free audit" : f === "booking" ? "Booking" : f === "manual" ? "Added by hand" : f);

  return (
    <>
      <header className="crm-head">
        <h1>Leads <em>{rows.length}</em></h1>
        <div className="crm-row">
          <button type="button" className="crm-btn" onClick={() => csv(shown)}>Export CSV</button>
          <button type="button" className="crm-btn is-amber" onClick={onAdd}>+ Add lead</button>
        </div>
      </header>
      <div className="crm-row crm-wrap" role="group" aria-label="Stage">
        {(["", ...STATUSES, "due"] as const).map((s) => (
          <button key={s || "all"} type="button" className={`crm-chip${s === "due" ? " is-hot" : ""}`} aria-pressed={status === s} onClick={() => setStatus(s)}>
            {s === "" ? "All" : s === "due" ? "Follow-up due" : LABEL[s]} {counts[s || "all"]}
          </button>
        ))}
      </div>
      <div className="crm-filters">
        <input type="search" placeholder="Search name, business, message, notes" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search leads" />
        <select value={source} onChange={(e) => setSource(e.target.value)} aria-label="Source"><option value="">All sources</option>{sources.map((s) => <option key={s}>{s}</option>)}</select>
        <select value={form} onChange={(e) => setForm(e.target.value)} aria-label="Form"><option value="">All forms</option>{forms.map((f) => <option key={f} value={f}>{formName(f)}</option>)}</select>
      </div>
      {sel.length ? (
        <div className="crm-bulk" role="region" aria-label="Selected leads">
          <b>{sel.length} selected</b>
          <select value="" disabled={moving} onChange={(e) => e.target.value && moveAll(e.target.value as Status)} aria-label="Move selected leads to">
            <option value="">{moving ? "Moving…" : "Move to…"}</option>
            {STATUSES.map((s) => <option key={s} value={s}>{LABEL[s]}</option>)}
          </select>
          <button type="button" className="crm-btn is-danger" onClick={() => onDelete(sel)}>Delete</button>
          <button type="button" className="crm-linkbtn" onClick={() => setPicked(new Set())}>Clear</button>
        </div>
      ) : null}
      <div className="crm-body">
        <div className="crm-tablewrap">
          <table className="crm-table">
            <thead><tr>
              <th scope="col" className="crm-check"><input type="checkbox" checked={allOn} onChange={() => setPicked(allOn ? new Set() : new Set(shown.map((r) => r.id)))} aria-label="Select all leads shown" /></th>
              <th scope="col" aria-sort={ariaSort("name")}><button type="button" className="crm-sort" onClick={() => sortBy("name")}>Lead{arrow("name")}</button></th>
              <th scope="col">Wants</th><th scope="col">Source</th>
              <th scope="col" aria-sort={ariaSort("stage")}><button type="button" className="crm-sort" onClick={() => sortBy("stage")}>Stage{arrow("stage")}</button></th>
              <th scope="col" aria-sort={ariaSort("at")}><button type="button" className="crm-sort" onClick={() => sortBy("at")}>Received{arrow("at")}</button></th>
            </tr></thead>
            <tbody>
              {shown.map((r) => (
                <tr key={r.id} className={`${r.id === openId ? "is-open" : ""}${picked.has(r.id) ? " is-picked" : ""}`} onClick={() => setOpenId(r.id)}>
                  <td className="crm-check" onClick={(e) => e.stopPropagation()}><input type="checkbox" checked={picked.has(r.id)} onChange={() => toggle(r.id)} aria-label={`Select ${r.name || "lead"}`} /></td>
                  <td><button type="button" className="crm-name" onClick={() => setOpenId(r.id)}>{r.name || "(no name)"}</button><div className="crm-dim">{[r.business, r.city].filter(Boolean).join(" · ") || r.email}</div></td>
                  <td>{isBooking(r) ? <><span className={`crm-tag s-${r.booking_status === "cancelled" ? "lost" : "booked"}`}>{r.booking_status === "cancelled" ? "Cancelled" : "Call"}</span> {when(r.booking_start)}</> : r.wants}</td>
                  <td>{sourceOf(r)}<div className="crm-dim">{r.utm_campaign || (r.first_landing && r.first_landing !== "/" ? r.first_landing : "")}</div></td>
                  <td><span className={`crm-tag s-${r.meta.status}`}>{LABEL[r.meta.status]}</span>{isDue(r, today) ? <div className="crm-due">Follow-up due</div> : null}</td>
                  <td className="crm-dim crm-mono">{ago(r.at, nowMs)}</td>
                </tr>
              ))}
              {!shown.length ? <tr><td colSpan={6} className="crm-empty">{!rows.length ? "No leads yet. They appear here as soon as someone sends a form or books a call." : status === "due" ? "No follow-ups due. Open a lead and set a follow-up date to get a reminder here." : "No leads match these filters."}</td></tr> : null}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

/* ---------------- Pipeline ---------------- */

function Pipeline({ rows, nowMs, today, openLead, onSaved }: { rows: Row[]; nowMs: number; today: string; openLead: (id: string) => void; onSaved: (id: string, m: Meta) => void }) {
  const [drag, setDrag] = useState<string | null>(null);
  const [over, setOver] = useState<Status | null>(null);
  const [msg, setMsg] = useState("");
  const [, start] = useTransition();
  const open = rows.filter((r) => r.meta.status !== "won" && r.meta.status !== "lost").length;
  const won = rows.filter((r) => r.meta.status === "won").length;
  const closed = won + rows.filter((r) => r.meta.status === "lost").length;

  const move = (id: string, to: Status) => {
    const r = rows.find((x) => x.id === id);
    if (!r || r.meta.status === to) return;
    const before = r.meta;
    const log = [...(r.meta.log || []), { at: new Date().toISOString(), outcome: `Moved to ${LABEL[to]}`, note: "" }];
    onSaved(id, { ...r.meta, status: to, log }); // show it straight away
    start(async () => {
      const res = await saveLead(id, { status: to, notes: r.meta.notes, follow_up: r.meta.follow_up, log });
      if (res.ok) { onSaved(id, res.meta); setMsg(`${r.name} moved to ${LABEL[to]}`); }
      else { onSaved(id, before); setMsg(res.error === "signed_out" ? "You were signed out. Reload and sign in again." : `Couldn't move ${r.name}. Try again.`); }
    });
  };

  return (
    <>
      <header className="crm-head">
        <div><h1>Pipeline</h1><p className="crm-dim">Drag a card to another stage, or use the stage menu on the card. Logging a call or a booking moves it for you.</p></div>
        <div className="crm-row crm-stats"><span>Open <b>{open}</b></span><span>Win rate <b className="is-good">{closed ? Math.round((won / closed) * 100) : 0}%</b></span></div>
      </header>
      <p className="crm-dim" aria-live="polite">{msg}</p>
      <div className="crm-board">
        {STATUSES.map((s) => {
          const items = rows.filter((r) => r.meta.status === s);
          return (
            <section key={s} aria-label={LABEL[s]} className={`crm-col${over === s ? " is-over" : ""}`}
              onDragOver={(e) => { e.preventDefault(); setOver(s); }} onDragLeave={() => setOver(null)}
              onDrop={(e) => { e.preventDefault(); setOver(null); const id = e.dataTransfer.getData("text/plain") || drag; if (id) move(id, s); setDrag(null); }}>
              <h2 className={`t-${s}`}>{LABEL[s]} <span>{items.length}</span></h2>
              {items.map((r) => (
                <article key={r.id} className={`crm-card2${isDue(r, today) ? " is-hot" : ""}`} draggable
                  onDragStart={(e) => { e.dataTransfer.setData("text/plain", r.id); setDrag(r.id); }} onDragEnd={() => setDrag(null)}>
                  <button type="button" className="crm-cardopen" onClick={() => openLead(r.id)}>
                    <b>{r.name || "(no name)"}</b>
                    <span>{[r.business, r.city].filter(Boolean).join(" · ") || r.email}</span>
                    {isBooking(r) && s === "booked" ? <span className="crm-mono t-booked">{when(r.booking_start)}</span> : null}
                    {r.meta.log.length ? <span>Last: {r.meta.log[r.meta.log.length - 1].outcome}</span> : null}
                    <span className="crm-mono crm-dim">{isDue(r, today) ? "FOLLOW-UP DUE" : `${sourceOf(r).toUpperCase()} · ${ago(r.at, nowMs)}`}</span>
                  </button>
                  <label className="crm-move"><span className="crm-sr">Move {r.name} to</span>
                    <select value={s} onChange={(e) => move(r.id, e.target.value as Status)}>{STATUSES.map((t) => <option key={t} value={t}>{LABEL[t]}</option>)}</select>
                  </label>
                </article>
              ))}
              {!items.length ? <p className="crm-dim crm-colempty">Drop a lead here</p> : null}
            </section>
          );
        })}
      </div>
    </>
  );
}

/* ---------------- Bookings ---------------- */

function Bookings({ rows, nowMs, openLead }: { rows: Row[]; nowMs: number; openLead: (id: string) => void }) {
  const all = rows.filter(isBooking).sort((a, b) => b.booking_start.localeCompare(a.booking_start));
  const next = all.filter((r) => +new Date(r.booking_start) > nowMs && r.booking_status !== "cancelled").reverse();
  const week = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(nowMs + i * 864e5);
    const key = d.toDateString();
    return { d, items: next.filter((r) => new Date(r.booking_start).toDateString() === key) };
  });
  return (
    <>
      <header className="crm-head">
        <div><h1>Bookings</h1><p className="crm-dim">From your website calendar and Cal.com. Times are in your time zone.</p></div>
        <a className="crm-btn" href={CAL} target="_blank" rel="noopener noreferrer">Open Cal.com</a>
      </header>
      <section className="crm-week" aria-label="Next 7 days">
        {week.map(({ d, items }, i) => (
          <div key={i} className={`crm-day${items.length ? " has" : ""}`}>
            <small>{d.toLocaleDateString(undefined, { weekday: "short", day: "numeric" })}</small>
            {items.map((r) => <button key={r.id} type="button" onClick={() => openLead(r.id)}><b>{new Date(r.booking_start).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })}</b>{r.name}</button>)}
          </div>
        ))}
      </section>
      <div className="crm-tablewrap">
        <table className="crm-table">
          <thead><tr><th scope="col">When</th><th scope="col">Who</th><th scope="col">Booked from</th><th scope="col">Status</th><th scope="col">Their note</th></tr></thead>
          <tbody>
            {all.map((r) => (
              <tr key={r.id} onClick={() => openLead(r.id)}>
                <td className="crm-mono">{when(r.booking_start)}{r.booking_tz ? <div className="crm-dim">{r.booking_tz}</div> : null}</td>
                <td><button type="button" className="crm-name" onClick={() => openLead(r.id)}>{r.name}</button><div className="crm-dim">{r.email}</div></td>
                <td>{r.booked_via || "Cal.com"}{r.first_landing ? <div className="crm-dim">first saw {r.first_landing}</div> : null}</td>
                <td><span className={`crm-tag s-${r.booking_status === "cancelled" ? "lost" : "booked"}`}>{r.booking_status === "cancelled" ? "Cancelled" : r.booking_status === "rescheduled" ? "Moved" : +new Date(r.booking_start) < nowMs ? "Done" : "Confirmed"}</span></td>
                <td className="crm-clip">{r.message}</td>
              </tr>
            ))}
            {!all.length ? <tr><td colSpan={5} className="crm-empty">No bookings yet. Calls booked on your site or on Cal.com appear here.</td></tr> : null}
          </tbody>
        </table>
      </div>
    </>
  );
}

/* ---------------- Website & Google ---------------- */

const fmt = (n: number) => (n >= 10000 ? `${(n / 1000).toFixed(n >= 100000 ? 0 : 1)}k` : Math.round(n).toLocaleString("en-US"));
const pctOf = (x: number) => `${(x * 100).toFixed(1)}%`;
const change = (now: number, before: number) => (before ? Math.round(((now - before) / before) * 100) : null);
const secs = (n: number) => (n >= 60 ? `${Math.floor(n / 60)}m ${Math.round(n % 60)}s` : `${Math.round(n)}s`);
const CHANNEL: Record<string, string> = { Direct: "Direct", "Organic Search": "Google & search", Unassigned: "Unknown", Referral: "Other websites", "Organic Social": "Social media", Email: "Email", "Paid Search": "Google Ads", "Paid Social": "Paid social", "Cross-network": "Ads (mixed)" };
// three-letter codes from Search Console to two-letter ones
const ISO3: Record<string, string> = { USA: "US", PAK: "PK", GBR: "GB", CAN: "CA", AUS: "AU", ARE: "AE", NLD: "NL", IND: "IN", DEU: "DE", FRA: "FR", SAU: "SA", NZL: "NZ", IRL: "IE", BGD: "BD", PHL: "PH", NGA: "NG", ZAF: "ZA", ESP: "ES", ITA: "IT", BRA: "BR", MEX: "MX", SGP: "SG", MYS: "MY", QAT: "QA", KWT: "KW", OMN: "OM", BHR: "BH", EGY: "EG", TUR: "TR", SWE: "SE", NOR: "NO", DNK: "DK", BEL: "BE", CHE: "CH", AUT: "AT", POL: "PL", PRT: "PT", JPN: "JP", KOR: "KR", CHN: "CN", HKG: "HK", IDN: "ID", VNM: "VN", THA: "TH", KEN: "KE", LKA: "LK", NPL: "NP", AFG: "AF", IRN: "IR", IRQ: "IQ", JOR: "JO", RUS: "RU", UKR: "UA", ROU: "RO", GRC: "GR", ISR: "IL", ARG: "AR", COL: "CO", CHL: "CL", PER: "PE" };
const iso2 = (c: string) => (c.length === 3 ? ISO3[c] || "" : c);
const flag = (c: string) => { const x = iso2(c).toUpperCase(); return /^[A-Z]{2}$/.test(x) ? String.fromCodePoint(...[...x].map((ch) => 127397 + ch.charCodeAt(0))) : "🌐"; };
const countryLabel = (c: string) => { const x = iso2(c); return x ? countryName(x) : c; };

type Series = { name: string; pts: Point[]; color: string; invert?: boolean; format?: (v: number) => string };
function LineChart({ series, label, height = 200 }: { series: Series[]; label: string; height?: number }) {
  const [hover, setHover] = useState<number | null>(null);
  const pts = series[0]?.pts || [];
  if (!pts.length) return <p className="crm-dim">No data for this period yet.</p>;
  const W = 760, H = height, n = pts.length, top = 12, bottom = H - 6;
  const x = (i: number) => (n === 1 ? W / 2 : (i / (n - 1)) * W);
  const scaled = series.map((s) => {
    const vals = s.pts.map((p) => p.v);
    const max = Math.max(...vals, s.invert ? 1 : 1), min = s.invert ? Math.min(...vals.filter((v) => v > 0), max) : 0;
    const y = (v: number) => (s.invert ? (v <= 0 ? bottom : top + ((v - min) / Math.max(max - min, 1)) * (bottom - top)) : bottom - (v / max) * (bottom - top));
    return { ...s, y };
  });
  const onMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setHover(Math.max(0, Math.min(n - 1, Math.round(((e.clientX - r.left) / r.width) * (n - 1)))));
  };
  return (
    <div className="crm-linewrap">
      <svg viewBox={`0 0 ${W} ${H + 20}`} role="img" aria-label={label} className="crm-chart" onMouseMove={onMove} onMouseLeave={() => setHover(null)}>
        {[0.25, 0.5, 0.75].map((f) => <line key={f} x1="0" x2={W} y1={top + (bottom - top) * f} y2={top + (bottom - top) * f} className="crm-grid" />)}
        <line x1="0" y1={bottom} x2={W} y2={bottom} className="crm-axis" />
        {scaled.map((s) => {
          const line = s.pts.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${s.y(p.v).toFixed(1)}`).join("");
          return (
            <g key={s.name} style={{ color: s.color }}>
              {series.length === 1 ? <path d={`${line}L${W},${bottom}L0,${bottom}Z`} className="crm-area" /> : null}
              <path d={line} className="crm-line" />
              {hover !== null ? <circle cx={x(hover)} cy={s.y(s.pts[hover]?.v || 0)} r="4.5" className="crm-dot" /> : null}
            </g>
          );
        })}
        {hover !== null ? <line x1={x(hover)} x2={x(hover)} y1={top} y2={bottom} className="crm-cursor" /> : null}
        <text x="0" y={H + 16} className="crm-tick">{fmtDate(pts[0].d)}</text>
        <text x={W / 2} y={H + 16} textAnchor="middle" className="crm-tick">{fmtDate(pts[Math.floor((n - 1) / 2)].d)}</text>
        <text x={W} y={H + 16} textAnchor="end" className="crm-tick">{fmtDate(pts[n - 1].d)}</text>
      </svg>
      {hover !== null ? (
        <div className="crm-tip" style={{ left: `${(hover / Math.max(n - 1, 1)) * 100}%` }}>
          <b>{fmtDate(pts[hover].d, true)}</b>
          {series.map((s) => <span key={s.name}><i style={{ background: s.color }} />{s.name}: {(s.format || fmt)(s.pts[hover]?.v || 0)}</span>)}
        </div>
      ) : null}
    </div>
  );
}
const fmtDate = (d: string, long?: boolean) => new Date(`${d}T12:00:00Z`).toLocaleDateString(undefined, long ? { weekday: "short", day: "numeric", month: "short" } : { day: "numeric", month: "short", timeZone: "UTC" });

// a ring chart for shares (traffic sources, devices)
const RING = ["#ff9f2e", "#8cc4ff", "#d4b0ff", "#7ee2a8", "#ffd37a", "#ff8a80", "#9aa0a6"];
function Ring({ items, label }: { items: [string, number][]; label: string }) {
  const total = items.reduce((a, [, v]) => a + v, 0);
  if (!total) return <p className="crm-dim">No data yet.</p>;
  let acc = 0;
  const C = 2 * Math.PI * 42;
  return (
    <div className="crm-ring">
      <svg viewBox="0 0 120 120" role="img" aria-label={`${label}: ${items.map(([k, v]) => `${k} ${Math.round((v / total) * 100)}%`).join(", ")}`}>
        <circle cx="60" cy="60" r="42" className="crm-ringbg" />
        {items.map(([k, v], i) => {
          const len = (v / total) * C;
          const el = <circle key={k} cx="60" cy="60" r="42" stroke={RING[i % RING.length]} strokeDasharray={`${Math.max(len - 2, 0.5)} ${C}`} strokeDashoffset={-acc} />;
          acc += len;
          return el;
        })}
        <text x="60" y="58" textAnchor="middle" className="crm-ringnum">{fmt(total)}</text>
        <text x="60" y="74" textAnchor="middle" className="crm-tick">{label}</text>
      </svg>
      <ul>{items.map(([k, v], i) => <li key={k}><i style={{ background: RING[i % RING.length] }} /><span>{k}</span><b>{Math.round((v / total) * 100)}%</b></li>)}</ul>
    </div>
  );
}

function Delta({ now, before }: { now: number; before: number }) {
  const c = change(now, before);
  if (c === null) return <small className="crm-dim">new</small>;
  return <small className={c >= 0 ? "is-good" : "is-bad"}>{c >= 0 ? "▲" : "▼"} {Math.abs(c)}% vs previous</small>;
}

type Metric = "clicks" | "impressions" | "ctr" | "position";
const METRICS: { k: Metric; label: string; color: string; fmt: (v: number) => string; invert?: boolean }[] = [
  { k: "clicks", label: "Total clicks", color: "#8ab4f8", fmt },
  { k: "impressions", label: "Total impressions", color: "#c58af9", fmt },
  { k: "ctr", label: "Average CTR", color: "#81c995", fmt: pctOf },
  { k: "position", label: "Average position", color: "#fcad70", fmt: (v) => (v ? v.toFixed(1) : "-"), invert: true },
];

function Website({ rows, google: initial }: { rows: Row[]; google: GoogleData }) {
  const [google, setGoogle] = useState(initial);
  const [days, setDays] = useState(initial.ok ? initial.days : 28);
  const [loading, setLoading] = useState(false);
  const [on, setOn] = useState<Set<Metric>>(new Set(["clicks", "impressions"]));
  const [tab, setTab] = useState<"queries" | "pages" | "countries" | "devices">("queries");
  const [gaMetric, setGaMetric] = useState<"users" | "sessions" | "views">("users");
  const pick = async (d: number) => {
    setDays(d); setLoading(true);
    const r = await getGoogle(d);
    if (r.ok) setGoogle(r.google);
    setLoading(false);
  };
  const ga = google.ok ? google.ga : null;
  const gsc = google.ok ? google.gsc : null;
  const note = !google.ok
    ? google.reason === "not_connected" ? "Google isn't connected yet." : google.detail || "Couldn't reach Google just now. Try again in a few minutes."
    : `Updated ${new Date(google.at).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })}. Google numbers refresh every 30 minutes; Search Console runs about two days behind.`;
  const tableRows = gsc ? gsc[tab] : [];
  return (
    <>
      <header className="crm-head">
        <div><h1>Website &amp; Google</h1><p className="crm-dim">{note}</p>{google.ok && google.problems.length ? <p className="crm-err">{google.problems.join(" · ")}</p> : null}</div>
        <div className="crm-row crm-wrap">
          <GoogleConn google={google} />
          <div className="crm-row" role="group" aria-label="Period">
            {[7, 28, 90].map((d) => <button key={d} type="button" className="crm-chip" aria-pressed={days === d} disabled={loading} onClick={() => pick(d)}>{d} days</button>)}
          </div>
        </div>
      </header>
      {loading ? <p className="crm-dim">Loading {days} days…</p> : null}

      <section className="crm-panel crm-gsc">
        <div className="crm-panelhead"><h2><span className="crm-gdot" /> Google search performance</h2><a className="crm-linkbtn" href={GSC} target="_blank" rel="noopener noreferrer">Open Search Console</a></div>
        {gsc ? (
          <>
            <div className="crm-metrics" role="group" aria-label="Show on chart">
              {METRICS.map((m) => (
                <button key={m.k} type="button" aria-pressed={on.has(m.k)} style={{ ["--m" as string]: m.color }}
                  onClick={() => setOn((o) => { const n = new Set(o); if (n.has(m.k)) { if (n.size > 1) n.delete(m.k); } else n.add(m.k); return n; })}>
                  <span>{m.label}</span><b>{m.fmt(gsc[m.k])}</b>
                </button>
              ))}
            </div>
            <LineChart label={`Google search per day over ${days} days`} series={METRICS.filter((m) => on.has(m.k)).map((m) => ({ name: m.label, color: m.color, invert: m.invert, format: m.fmt, pts: gsc.daily.map((d) => ({ d: d.d, v: d[m.k] })) }))} />
            <div className="crm-tabs" role="tablist">
              {(["queries", "pages", "countries", "devices"] as const).map((t) => <button key={t} type="button" role="tab" aria-selected={tab === t} onClick={() => setTab(t)}>{t[0].toUpperCase() + t.slice(1)}</button>)}
            </div>
            <div className="crm-tablewrap is-flat">
              <table className="crm-table">
                <thead><tr><th scope="col">{tab === "queries" ? "Top searches" : tab === "pages" ? "Top pages" : tab === "countries" ? "Country" : "Device"}</th><th scope="col" className="is-num">Clicks</th><th scope="col" className="is-num">Impressions</th><th scope="col" className="is-num">CTR</th><th scope="col" className="is-num">Position</th></tr></thead>
                <tbody>
                  {tableRows.slice(0, 15).map((r) => (
                    <tr key={r.key}>
                      <td>{tab === "countries" ? <>{flag(r.key)} {countryLabel(r.key)}</> : tab === "devices" ? r.key[0].toUpperCase() + r.key.slice(1) : r.key}</td>
                      <td className="is-num">{fmt(r.clicks)}</td><td className="is-num">{fmt(r.impressions)}</td><td className="is-num">{pctOf(r.ctr)}</td><td className="is-num">{r.position.toFixed(1)}</td>
                    </tr>
                  ))}
                  {!tableRows.length ? <tr><td colSpan={5} className="crm-empty">Nothing yet for this period. New sites often take a few weeks to show up in Google.</td></tr> : null}
                </tbody>
              </table>
            </div>
          </>
        ) : <Pending what="Search Console" canConnect={google.canConnect} />}
      </section>

      <section className="crm-panel">
        <div className="crm-panelhead"><h2><span className="crm-gdot is-amber" /> Visitors</h2><a className="crm-linkbtn" href={GA4} target="_blank" rel="noopener noreferrer">Open Google Analytics</a></div>
        {ga ? (
          <>
            <div className="crm-metrics is-ga">
              {([["users", "Visitors", ga.users, ga.prevUsers], ["sessions", "Visits", ga.sessions, ga.prevSessions], ["views", "Page views", ga.views, 0]] as const).map(([k, label, v, before]) => (
                <button key={k} type="button" aria-pressed={gaMetric === k} style={{ ["--m" as string]: "#ff9f2e" }} onClick={() => setGaMetric(k)}>
                  <span>{label}</span><b>{fmt(v)}</b>{before ? <Delta now={v} before={before} /> : <small className="crm-dim">{k === "views" ? (ga.sessions ? `${(ga.views / ga.sessions).toFixed(1)} per visit` : "") : "no earlier data to compare"}</small>}
                </button>
              ))}
              <div className="crm-mini"><span>New visitors</span><b>{fmt(ga.newUsers)}</b><small className="crm-dim">{ga.users ? `${Math.round((ga.newUsers / ga.users) * 100)}% of visitors` : ""}</small></div>
              <div className="crm-mini"><span>Engaged visits</span><b>{pctOf(ga.engagedRate)}</b><small className="crm-dim">avg {secs(ga.avgSeconds)} per visit</small></div>
            </div>
            <LineChart label={`${gaMetric} per day`} series={[{ name: gaMetric === "users" ? "Visitors" : gaMetric === "sessions" ? "Visits" : "Page views", color: "#ff9f2e", pts: ga.daily.map((d) => ({ d: d.d, v: d[gaMetric] })) }]} />
            <p className="crm-dim crm-small">Some visits are bots from US data centres (Ashburn, Council Bluffs, Boardman). Real visitors are usually fewer.</p>
          </>
        ) : <Pending what="Google Analytics" canConnect={google.canConnect} />}
      </section>

      {ga ? (
        <>
          <section className="crm-grid2">
            <div className="crm-panel">
              <h2>Visitors by country</h2>
              <ul className="crm-countries">
                {ga.countries.map((c) => { const max = ga.countries[0]?.users || 1; return <li key={c.code + c.name}><span className="crm-flag" aria-hidden="true">{flag(c.code)}</span><span>{c.name}</span><b>{fmt(c.users)}</b><i style={{ width: `${(c.users / max) * 100}%` }} /></li>; })}
              </ul>
            </div>
            <div className="crm-panel">
              <h2>How they arrive</h2>
              <Ring items={ga.channels.map(([k, v]) => [CHANNEL[k] || k, v])} label="visits" />
              <h2 style={{ marginTop: 18 }}>Devices</h2>
              <Ring items={ga.devices.map(([k, v]) => [k[0].toUpperCase() + k.slice(1), v])} label="visitors" />
            </div>
          </section>
          <section className="crm-grid2">
            <div className="crm-panel">
              <h2>Top pages</h2>
              <div className="crm-tablewrap is-flat">
                <table className="crm-table">
                  <thead><tr><th scope="col">Page</th><th scope="col" className="is-num">Views</th><th scope="col" className="is-num">Visitors</th></tr></thead>
                  <tbody>{ga.pages.filter((p) => !p.path.startsWith("/leads") && !p.path.startsWith("/preview")).map((p) => <tr key={p.path + p.title}><td><b className="crm-clip">{p.title === "(not set)" ? "Untitled visit" : p.title.replace(/\s*[|·–-]\s*(Mian )?Sufyan Rauf.*$/i, "") || p.path}</b><div className="crm-dim crm-mono crm-clip">{p.path}</div></td><td className="is-num">{fmt(p.views)}</td><td className="is-num">{fmt(p.users)}</td></tr>)}</tbody>
                </table>
              </div>
            </div>
            <div className="crm-panel">
              <h2>Top sources</h2>
              <Bars items={ga.sources.map(([k, v]) => [k === "(direct)" ? "Direct" : k, v])} />
              <h2 style={{ marginTop: 18 }}>Top cities</h2>
              <Bars items={ga.cities} />
            </div>
          </section>
        </>
      ) : null}

      <section className="crm-grid2">
        <div className="crm-panel"><h2>Pages that brought leads</h2><Bars items={top(rows, (r) => r.first_landing || r.page, 8)} /></div>
        <div className="crm-panel"><h2>Buttons that led to the form</h2><Bars items={top(rows, (r) => r.cta, 8)} /><h2 style={{ marginTop: 18 }}>Lead countries</h2><Bars items={top(rows, (r) => countryName(r.country), 8)} /></div>
      </section>
      <p className="crm-dim crm-small">Watch real visits in <a href={`${CLARITY}/impressions`} target="_blank" rel="noopener noreferrer">Microsoft Clarity</a>.</p>
    </>
  );
}

function Pending({ what, canConnect }: { what: string; canConnect: boolean }) {
  return (
    <div className="crm-pending">
      <svg viewBox="0 0 760 120" aria-hidden="true"><path d="M0 100 C80 90 120 60 190 70 S320 30 380 50 520 20 600 35 700 10 760 18" /></svg>
      {canConnect ? (
        <div className="crm-row crm-wrap">
          <p><b>Connect your Google account to see {what} here.</b> Read-only: the CRM can look at your numbers, never change anything.</p>
          <a className="crm-btn is-amber crm-gbtn" href="/leads/google/connect"><span className="crm-gdot" /> Connect Google</a>
        </div>
      ) : <p><b>{what} charts appear here</b> once Google is connected.</p>}
    </div>
  );
}

function GoogleConn({ google }: { google: GoogleData }) {
  if (google.ok && google.via === "account") {
    return (
      <form method="post" action="/leads/google/disconnect" className="crm-gconn">
        <span className="crm-gdot" /><span className="crm-dim crm-small">Connected{google.email ? ` as ${google.email}` : ""}</span>
        <button type="submit" className="crm-linkbtn">Disconnect</button>
      </form>
    );
  }
  if (!google.canConnect) return null;
  return <a className="crm-btn is-amber crm-gbtn" href="/leads/google/connect"><span className="crm-gdot" /> Connect Google</a>;
}

/* ---------------- Lead detail ---------------- */

function Detail({ row, onClose, onSaved, onDelete }: { row: Row; onClose: () => void; onSaved: (id: string, m: Meta, msg?: string) => void; onDelete: () => void }) {
  const [booking, setBooking] = useState(false);
  const [status, setStatus] = useState<Status>(row.meta.status);
  const [notes, setNotes] = useState(row.meta.notes);
  const [follow, setFollow] = useState(row.meta.follow_up);
  const [msg, setMsg] = useState("");
  const [outcome, setOutcome] = useState(OUTCOMES[0]);
  const [logNote, setLogNote] = useState("");
  const [pending, start] = useTransition();
  const log = row.meta.log || [];
  // when a save elsewhere (email sent, call booked, stage moved) changes this lead, follow it
  useEffect(() => { setStatus(row.meta.status); setFollow(row.meta.follow_up); }, [row.meta.updated, row.meta.status, row.meta.follow_up]);
  const dirty = status !== row.meta.status || notes !== row.meta.notes || follow !== row.meta.follow_up;

  const persist = (next: { status: Status; follow_up: string; log: LogEntry[] }, done: string) =>
    start(async () => {
      setMsg("");
      const r = await saveLead(row.id, { status: next.status, notes, follow_up: next.follow_up, log: next.log });
      if (r.ok) { onSaved(row.id, r.meta); setMsg(done); }
      else setMsg(r.error === "signed_out" ? "You were signed out. Reload and sign in again." : "Couldn't save. Try again.");
    });
  const save = () => persist({ status, follow_up: follow, log }, "Saved");
  const addLog = () => {
    const next = OUTCOME_STATUS[outcome] || status;
    persist({ status: next, follow_up: follow, log: [...log, { at: new Date().toISOString(), outcome, note: logNote.trim() }] }, "Logged");
    setLogNote("");
  };

  // keyboard users land in the drawer when it opens
  useEffect(() => { document.getElementById("crm-detail")?.focus(); }, []);
  const extra = Object.keys(row).filter((k) => !KNOWN.has(k) && row[k]);
  const fields = [...LABELS, ...extra.map((k) => [k, k] as [string, string])].filter(([k]) => row[k]);

  return (
    <aside id="crm-detail" className="crm-detail" role="dialog" aria-modal="true" tabIndex={-1} aria-label={`Lead: ${row.name}`}>
      <div className="crm-detail-head">
        <div><h2>{row.name || "(no name)"}</h2><p className="crm-dim">{[row.business, row.website && host(row.website)].filter(Boolean).join(" · ")}</p></div>
        <div className="crm-row">
          <button type="button" className="crm-iconbtn is-danger" onClick={onDelete} aria-label="Delete this lead" title="Delete lead"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3m-8 0 1 13h8l1-13" /></svg></button>
          <button type="button" className="crm-iconbtn" onClick={onClose} aria-label="Close">×</button>
        </div>
      </div>
      <div className="crm-actions">
        {row.phone ? <a className="is-amber" href={`tel:${row.phone}`}>Call</a> : null}
        {row.phone && digits(row.phone).length >= 8 ? <a href={`https://wa.me/${digits(row.phone)}`} target="_blank" rel="noopener noreferrer">WhatsApp</a> : null}
        {row.email ? <button type="button" className={row.phone ? "" : "is-amber"} onClick={() => { const el = document.getElementById("crm-compose"); el?.scrollIntoView({ behavior: "smooth", block: "center" }); (el?.querySelector("textarea") as HTMLTextAreaElement | null)?.focus({ preventScroll: true }); }}>Email</button> : null}
        {row.website ? <a href={webUrl(row.website)} target="_blank" rel="noopener noreferrer">Website</a> : null}
        <button type="button" className={booking ? "is-on" : ""} aria-expanded={booking} onClick={() => setBooking((b) => !b)}>Book a call</button>
      </div>
      {booking ? <BookCall row={row} onBooked={(m) => { setBooking(false); onSaved(row.id, m, "Call booked. They'll get the invite by email."); }} onCancel={() => setBooking(false)} /> : null}
      {isBooking(row) ? <p className={`crm-callbox${row.booking_status === "cancelled" ? " is-off" : ""}`}><b>{row.booking_status === "cancelled" ? "Cancelled call" : "Call"}: {when(row.booking_start)}</b>{row.booking_tz ? ` · they're in ${row.booking_tz}` : ""}</p> : null}

      <div role="group" aria-label="Stage" className="crm-status">
        {STATUSES.map((s) => <button key={s} type="button" aria-pressed={status === s} className={`crm-tag s-${s}`} onClick={() => setStatus(s)}>{LABEL[s]}</button>)}
      </div>

      <section className="crm-log" aria-label="Call and contact log">
        <h3>Log a call or message</h3>
        <div className="crm-logform">
          <select value={outcome} onChange={(e) => setOutcome(e.target.value)} aria-label="Outcome">{OUTCOMES.map((o) => <option key={o}>{o}</option>)}</select>
          <input value={logNote} onChange={(e) => setLogNote(e.target.value)} placeholder="Short note" aria-label="Log note" />
          <button type="button" onClick={addLog} disabled={pending}>Log</button>
        </div>
        {log.length ? (
          <ol className="crm-loglist">{[...log].reverse().map((e, i) => <li key={i}><b>{e.outcome}</b> <span className="crm-dim">· {when(e.at)}</span>{e.note ? <div className="crm-dim">{e.note}</div> : null}</li>)}</ol>
        ) : <p className="crm-dim">Nothing logged yet.</p>}
      </section>

      <div className="crm-edit">
        <label>Follow up on <input type="date" value={follow} onChange={(e) => setFollow(e.target.value)} /></label>
        <label>Notes<textarea rows={4} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Call notes, quote sent, next step" /></label>
        <div className="crm-save">
          <button type="button" onClick={save} disabled={!dirty || pending}>{pending ? "Saving…" : "Save"}</button>
          <span className="crm-dim" aria-live="polite">{msg || (row.meta.updated ? `Last saved ${when(row.meta.updated)}` : "")}</span>
        </div>
      </div>

      {row.email ? <Conversation row={row} onSent={(m) => onSaved(row.id, m, "Email sent")} /> : null}
      {row.trail || row.first_landing ? (
        <section className="crm-log">
          <h3>How they found you</h3>
          <div className="crm-trail">
            {row.first_ref ? <span>{row.first_ref === "direct" ? "Direct" : host(row.first_ref)}</span> : null}
            {(row.trail || row.first_landing).split(/\s*>\s*/).filter(Boolean).map((p, i) => <span key={i}>{p}</span>)}
            <span className="is-amber">{row.form === "booking" ? "Booked a call" : "Sent the form"}</span>
          </div>
        </section>
      ) : null}

      <section className="crm-log">
        <h3>Everything they sent</h3>
        <dl className="crm-fields">
          {fields.map(([k, label]) => (
            <div key={k}><dt>{label}</dt><dd>
              {k === "email" ? <a href={`mailto:${row[k]}`}>{row[k]}</a>
                : k === "website" ? <a href={webUrl(row[k])} target="_blank" rel="noopener noreferrer">{row[k]}</a>
                : k === "at" || k === "first_at" || k === "booking_start" ? when(row[k])
                : k === "country" ? countryName(row[k])
                : row[k]}
            </dd></div>
          ))}
        </dl>
      </section>
    </aside>
  );
}

function AddLead({ onClose, onAdded }: { onClose: () => void; onAdded: (r: Row) => void }) {
  const [f, setF] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState("");
  const [pending, start] = useTransition();
  const set = (k: string) => (e: { target: { value: string } }) => setF((x) => ({ ...x, [k]: e.target.value }));
  const submit = () =>
    start(async () => {
      const r = await addLead(f);
      if (r.ok) onAdded(r.row as Row);
      else setMsg(r.error === "name_needed" ? "Add a name." : r.error === "signed_out" ? "You were signed out. Reload and sign in again." : "Couldn't save. Try again.");
    });
  const fld = (k: string, label: string, type = "text") => <label key={k}>{label}<input type={type} value={f[k] || ""} onChange={set(k)} /></label>;
  return (
    <section className="crm-panel crm-add" aria-label="Add a lead">
      <div className="crm-detail-head"><h2>Add a lead</h2><button type="button" onClick={onClose} aria-label="Close">×</button></div>
      <div className="crm-addgrid">
        {fld("name", "Name *")}{fld("business", "Business")}{fld("email", "Email", "email")}{fld("phone", "Phone", "tel")}
        {fld("website", "Website")}{fld("utm_source", "Source (cold email, referral, call)")}{fld("wants", "Wants")}
      </div>
      <label>Message or notes<textarea rows={3} value={f.message || ""} onChange={set("message")} /></label>
      <div className="crm-save"><button type="button" onClick={submit} disabled={pending}>{pending ? "Saving…" : "Save lead"}</button>{msg ? <span className="crm-err" role="alert">{msg}</span> : null}</div>
    </section>
  );
}

/* ---------------- Delete, with a typed confirmation ---------------- */

function ConfirmDelete({ ids, rows, onClose, onDone, onError }: { ids: string[]; rows: Row[]; onClose: () => void; onDone: (ids: string[]) => void; onError: (m: string) => void }) {
  const [typed, setTyped] = useState("");
  const [pending, start] = useTransition();
  const names = ids.map((id) => rows.find((r) => r.id === id)?.name || "(no name)");
  const ok = typed.trim().toUpperCase() === "DELETE";
  const go = () =>
    start(async () => {
      const r = await deleteLeads(ids);
      if (r.ok) onDone(r.deleted);
      else {
        if (r.deleted?.length) onDone(r.deleted);
        onError(r.error === "signed_out" ? "You were signed out. Reload and sign in again." : "Couldn't delete. Try again.");
      }
    });
  return (
    <div className="crm-layer is-center" onMouseDown={(e) => { if (e.target === e.currentTarget && !pending) onClose(); }}>
      <form className="crm-modal" role="alertdialog" aria-modal="true" aria-labelledby="del-h" aria-describedby="del-d" onSubmit={(e) => { e.preventDefault(); if (ok && !pending) go(); }}>
        <h2 id="del-h">Delete {ids.length === 1 ? "this lead" : `${ids.length} leads`}?</h2>
        <p id="del-d" className="crm-dim">
          {ids.length === 1 ? <b className="crm-fg">{names[0]}</b> : <b className="crm-fg">{names.slice(0, 3).join(", ")}{names.length > 3 ? ` and ${names.length - 3} more` : ""}</b>} will be removed from the CRM, with its notes and call log.
        </p>
        <label htmlFor="del-in">Type <b className="crm-fg">DELETE</b> to confirm</label>
        <input id="del-in" value={typed} onChange={(e) => setTyped(e.target.value)} autoFocus autoComplete="off" spellCheck={false} placeholder="DELETE" />
        <div className="crm-row crm-end">
          <button type="button" className="crm-btn" onClick={onClose} disabled={pending}>Cancel</button>
          <button type="submit" className="crm-btn is-danger" disabled={!ok || pending}>{pending ? "Deleting…" : ids.length === 1 ? "Delete lead" : `Delete ${ids.length} leads`}</button>
        </div>
      </form>
    </div>
  );
}

/* ---------------- Book a call for a lead ---------------- */

// A best guess at the lead's time zone from what they sent; you can change it before booking
const COUNTRY_TZ: Record<string, string> = { US: "America/New_York", CA: "America/Toronto", GB: "Europe/London", AU: "Australia/Sydney", NZ: "Pacific/Auckland", AE: "Asia/Dubai", PK: "Asia/Karachi", NL: "Europe/Amsterdam", IE: "Europe/Dublin", DE: "Europe/Berlin", FR: "Europe/Paris", IN: "Asia/Kolkata", SA: "Asia/Riyadh" };
const ZONES = ["America/Los_Angeles", "America/Denver", "America/Chicago", "America/New_York", "America/Toronto", "Europe/London", "Europe/Dublin", "Europe/Amsterdam", "Europe/Berlin", "Asia/Dubai", "Asia/Riyadh", "Asia/Karachi", "Asia/Kolkata", "Australia/Perth", "Australia/Adelaide", "Australia/Brisbane", "Australia/Sydney", "Australia/Melbourne", "Pacific/Auckland"];

function BookCall({ row, onBooked, onCancel }: { row: Row; onBooked: (m: Meta) => void; onCancel: () => void }) {
  const mine = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const [tz, setTz] = useState(row.booking_tz || COUNTRY_TZ[row.country] || mine);
  const [days, setDays] = useState<Record<string, string[]> | null>(null);
  const [err, setErr] = useState("");
  const [day, setDay] = useState("");
  const [slot, setSlot] = useState("");
  const [name, setName] = useState(row.name || "");
  const [email, setEmail] = useState(row.email || "");
  const [notes, setNotes] = useState(row.wants ? `Wants: ${row.wants}` : "");
  const [pending, start] = useTransition();

  // this month and next, in the lead's time zone
  useEffect(() => {
    let live = true;
    setDays(null); setErr(""); setSlot("");
    const months = [0, 1].map((k) => { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() + k); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`; });
    Promise.all(months.map((m) => fetch(`/api/booking/slots?month=${m}&tz=${encodeURIComponent(tz)}`).then((r) => r.json())))
      .then((res) => {
        if (!live) return;
        if (res.some((j) => !j.ok)) { setErr("Couldn't load your calendar. Try again in a minute."); return; }
        const all: Record<string, string[]> = Object.assign({}, ...res.map((j) => j.days));
        setDays(all);
        setDay((d) => (all[d]?.length ? d : Object.keys(all).sort().find((k) => all[k].length) || ""));
      })
      .catch(() => live && setErr("Couldn't load your calendar. Try again in a minute."));
    return () => { live = false; };
  }, [tz]);

  const dayKeys = days ? Object.keys(days).filter((k) => days[k].length).sort().slice(0, 14) : [];
  const fmtDay = (k: string) => new Date(`${k}T12:00:00Z`).toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
  const fmtTime = (iso: string, zone: string) => new Date(iso).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit", timeZone: zone });
  const book = () =>
    start(async () => {
      setErr("");
      const r = await bookForLead(row.id, { start: slot, tz, name, email, notes });
      if (r.ok) onBooked(r.meta);
      else setErr(r.error === "taken" ? "That time was just taken. Pick another." : r.error === "need_email" ? "Add their name and a valid email: Cal.com sends them the invite." : r.error === "signed_out" ? "You were signed out. Reload and sign in again." : "Couldn't book. Try again.");
    });

  return (
    <section className="crm-book" aria-label="Book a call">
      <div className="crm-panelhead"><h3>Book a 15-minute call</h3><button type="button" className="crm-linkbtn" onClick={onCancel}>Cancel</button></div>
      <label>Their time zone
        <select value={tz} onChange={(e) => setTz(e.target.value)}>
          {[...new Set([tz, mine, ...ZONES])].map((z) => <option key={z} value={z}>{z.replace("_", " ")}{z === mine ? " (you)" : ""}</option>)}
        </select>
      </label>
      {!days && !err ? <p className="crm-dim">Loading your free times…</p> : null}
      {days && !dayKeys.length ? <p className="crm-dim">No free times in the next weeks. Check your Cal.com availability.</p> : null}
      {dayKeys.length ? (
        <>
          <div className="crm-days" role="group" aria-label="Day">{dayKeys.map((k) => <button key={k} type="button" aria-pressed={day === k} onClick={() => { setDay(k); setSlot(""); }}>{fmtDay(k)}</button>)}</div>
          <div className="crm-slots" role="group" aria-label="Time">
            {(days?.[day] || []).map((iso) => <button key={iso} type="button" aria-pressed={slot === iso} onClick={() => setSlot(iso)}>{fmtTime(iso, tz)}</button>)}
          </div>
        </>
      ) : null}
      {slot ? <p className="crm-callbox"><b>{new Date(slot).toLocaleString(undefined, { weekday: "long", day: "numeric", month: "long", hour: "numeric", minute: "2-digit", timeZone: tz })}</b> their time · {fmtTime(slot, mine)} for you</p> : null}
      <div className="crm-grid-2">
        <label>Name<input value={name} onChange={(e) => setName(e.target.value)} /></label>
        <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Needed for the invite" /></label>
      </div>
      <label>Note on the invite<input value={notes} onChange={(e) => setNotes(e.target.value)} /></label>
      {err ? <p className="crm-err" role="alert">{err}</p> : null}
      <button type="button" className="crm-btn is-amber" disabled={!slot || pending} onClick={book}>{pending ? "Booking…" : slot ? "Book this time" : "Pick a time"}</button>
    </section>
  );
}

/* ---------------- Contacts: one row per person ---------------- */

type Person = { key: string; name: string; business: string; email: string; phone: string; place: string; leads: Row[]; last: Row };
function people(rows: Row[]): Person[] {
  const by = new Map<string, Person>();
  const sorted = [...rows].sort((a, b) => (a.at || "").localeCompare(b.at || ""));
  for (const r of sorted) {
    const email = (r.email || "").trim().toLowerCase();
    const phone = digits(r.phone || "");
    // the same person is matched by email first, then by phone number
    const key = (email && `e:${email}`) || (phone.length >= 7 && `p:${phone}`) || `id:${r.id}`;
    const altKey = phone.length >= 7 ? `p:${phone}` : "";
    const p = by.get(key) || (altKey && by.get(altKey)) || null;
    if (p) {
      p.leads.push(r); p.last = r;
      p.name = r.name || p.name; p.business = r.business || p.business; p.email = r.email || p.email; p.phone = r.phone || p.phone;
      p.place = [r.city, countryName(r.country)].filter(Boolean).join(", ") || p.place;
      by.set(key, p); if (altKey) by.set(altKey, p);
    } else {
      const n: Person = { key, name: r.name || "", business: r.business || "", email: r.email || "", phone: r.phone || "", place: [r.city, countryName(r.country)].filter(Boolean).join(", "), leads: [r], last: r };
      by.set(key, n); if (altKey) by.set(altKey, n);
    }
  }
  return [...new Set(by.values())].sort((a, b) => (b.last.at || "").localeCompare(a.last.at || ""));
}

function Contacts({ rows, nowMs, openLead }: { rows: Row[]; nowMs: number; openLead: (id: string) => void }) {
  const [q, setQ] = useState("");
  const [only, setOnly] = useState<"" | "phone" | "email">("");
  const all = useMemo(() => people(rows), [rows]);
  const shown = all.filter((p) => {
    if (only === "phone" && !p.phone) return false;
    if (only === "email" && !p.email) return false;
    const hay = `${p.name} ${p.business} ${p.email} ${p.phone} ${p.place}`.toLowerCase();
    return q.toLowerCase().split(/\s+/).filter(Boolean).every((w) => hay.includes(w));
  });
  const exportCsv = () => {
    const qq = (v: string) => `"${(v || "").replace(/"/g, '""')}"`;
    const lines = [["name", "business", "email", "phone", "place", "stage", "leads", "last"].join(","), ...shown.map((p) => [p.name, p.business, p.email, p.phone, p.place, LABEL[p.last.meta.status], String(p.leads.length), p.last.at].map(qq).join(","))];
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([lines.join("\n")], { type: "text/csv" }));
    a.download = `contacts-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  };
  return (
    <>
      <header className="crm-head">
        <div><h1>Contacts <em>{all.length}</em></h1><p className="crm-dim">Everyone who sent a form, booked a call or was added by hand, once each. Same email or phone number means same person.</p></div>
        <div className="crm-row"><button type="button" className="crm-btn" onClick={exportCsv}>Export CSV</button></div>
      </header>
      <div className="crm-filters">
        <input type="search" placeholder="Search name, business, email, phone, city" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search contacts" />
        <select value={only} onChange={(e) => setOnly(e.target.value as "" | "phone" | "email")} aria-label="Show">
          <option value="">Everyone</option><option value="phone">With a phone number</option><option value="email">With an email</option>
        </select>
      </div>
      <div className="crm-tablewrap">
        <table className="crm-table">
          <thead><tr><th scope="col">Name</th><th scope="col">Phone</th><th scope="col">Email</th><th scope="col">Stage</th><th scope="col">Last</th><th scope="col"><span className="crm-sr">Actions</span></th></tr></thead>
          <tbody>
            {shown.map((p) => (
              <tr key={p.key} onClick={() => openLead(p.last.id)}>
                <td><button type="button" className="crm-name" onClick={() => openLead(p.last.id)}>{p.name || "(no name)"}</button><div className="crm-dim">{[p.business, p.place].filter(Boolean).join(" · ")}{p.leads.length > 1 ? ` · ${p.leads.length} enquiries` : ""}</div></td>
                <td className="crm-mono">{p.phone ? <a href={`tel:${p.phone}`} onClick={(e) => e.stopPropagation()}>{p.phone}</a> : <span className="crm-dim">-</span>}</td>
                <td>{p.email ? <a href={`mailto:${p.email}`} onClick={(e) => e.stopPropagation()}>{p.email}</a> : <span className="crm-dim">-</span>}</td>
                <td><span className={`crm-tag s-${p.last.meta.status}`}>{LABEL[p.last.meta.status]}</span></td>
                <td className="crm-dim crm-mono">{ago(p.last.at, nowMs)}</td>
                <td onClick={(e) => e.stopPropagation()}>
                  <div className="crm-quick">
                    {p.phone ? <a href={`tel:${p.phone}`} aria-label={`Call ${p.name}`} title="Call">Call</a> : null}
                    {digits(p.phone).length >= 8 ? <a href={`https://wa.me/${digits(p.phone)}`} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${p.name}`} title="WhatsApp">WA</a> : null}
                  </div>
                </td>
              </tr>
            ))}
            {!shown.length ? <tr><td colSpan={6} className="crm-empty">{all.length ? "No contacts match." : "No contacts yet."}</td></tr> : null}
          </tbody>
        </table>
      </div>
    </>
  );
}

/* ---------------- Email conversation ---------------- */

type MailMsg = { id: string; dir: "out" | "in"; at: string; from: string; to: string; subject: string; text: string };
const BOOK_LINK = "https://sufyanrauf.com/#book";
const first = (n: string) => (n || "").trim().split(/\s+/)[0] || "there";
const TEMPLATES: [string, (r: Row) => { subject: string; text: string }][] = [
  ["Audit follow-up", (r) => ({ subject: `Your ${r.wants ? r.wants.toLowerCase() : "audit"} request`, text: `Hi ${first(r.name)},\n\nThanks for reaching out${r.business ? ` about ${r.business}` : ""}. I've had a first look and have a few questions before I put the audit together.\n\nWould a quick 15-minute call work? You can pick a time here: ${BOOK_LINK}\n\nSufyan` })],
  ["Missed you", (r) => ({ subject: "Tried to reach you", text: `Hi ${first(r.name)},\n\nI tried calling earlier but couldn't get through. When is a good time to talk? Or book a slot that suits you: ${BOOK_LINK}\n\nSufyan` })],
  ["Check in", (r) => ({ subject: "Following up", text: `Hi ${first(r.name)},\n\nJust checking in on my last message. Happy to answer any questions, or we can jump on a short call: ${BOOK_LINK}\n\nSufyan` })],
];

function Conversation({ row, onSent }: { row: Row; onSent: (m: Meta) => void }) {
  const [mail, setMail] = useState<MailMsg[] | null>(null);
  const [receives, setReceives] = useState(true);
  const [err, setErr] = useState("");
  const lastIn = mail ? [...mail].reverse().find((m) => m.dir === "in") : undefined;
  const [subject, setSubject] = useState("");
  const [text, setText] = useState("");
  const [pending, start] = useTransition();
  useEffect(() => {
    let live = true;
    getMail(row.id).then((r) => {
      if (!live) return;
      if (r.ok) { setMail(r.mail); setReceives(r.receives); const li = [...r.mail].reverse().find((m) => m.dir === "in") || r.mail[r.mail.length - 1]; if (li) setSubject(li.subject.startsWith("Re:") ? li.subject : `Re: ${li.subject}`); }
      else setErr(r.error === "signed_out" ? "You were signed out. Reload and sign in again." : "Couldn't load emails.");
    });
    return () => { live = false; };
  }, [row.id]);
  const send = () =>
    start(async () => {
      setErr("");
      const r = await sendMail(row.id, row.email, subject, text);
      if (r.ok) { setMail((m) => [...(m || []), r.mail]); setText(""); onSent(r.meta); }
      else setErr(r.error === "empty" ? "Add a subject and a message." : r.error === "bad_email" ? "This lead's email address doesn't look right." : r.error === "signed_out" ? "You were signed out. Reload and sign in again." : "Couldn't send. Try again in a minute.");
    });
  return (
    <section className="crm-log crm-convo" aria-label="Emails">
      <h3>Emails</h3>
      {mail === null && !err ? <p className="crm-dim">Loading…</p> : null}
      {mail && !mail.length ? <p className="crm-dim">No emails yet. Anything you send from here is kept on this lead{receives ? ", and their replies show up here too" : ""}.</p> : null}
      {mail?.length ? (
        <ol className="crm-thread">
          {mail.map((m) => (
            <li key={m.id} className={m.dir === "in" ? "is-in" : "is-out"}>
              <div className="crm-dim crm-small">{m.dir === "in" ? (m.from.replace(/<.*>/, "").trim() || m.from) : "You"} · {when(m.at)}</div>
              <b>{m.subject}</b>
              <p>{m.text.length > 1200 ? `${m.text.slice(0, 1200)}…` : m.text}</p>
            </li>
          ))}
        </ol>
      ) : null}
      <div id="crm-compose" className="crm-compose">
        <div className="crm-row crm-wrap" role="group" aria-label="Start from a template">
          {TEMPLATES.map(([label, t]) => <button key={label} type="button" className="crm-chip is-sm" onClick={() => { const x = t(row); setSubject(x.subject); setText(x.text); }}>{label}</button>)}
        </div>
        <input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Subject" aria-label="Subject" />
        <textarea rows={6} value={text} onChange={(e) => setText(e.target.value)} placeholder={`Write to ${first(row.name)}…`} aria-label="Message" />
        {err ? <p className="crm-err" role="alert">{err}</p> : null}
        <div className="crm-row crm-end">
          <span className="crm-dim crm-small">To {row.email}</span>
          <button type="button" className="crm-btn is-amber" disabled={pending || !subject.trim() || !text.trim()} onClick={send}>{pending ? "Sending…" : "Send email"}</button>
        </div>
        {!receives ? <p className="crm-dim crm-small">Replies go to hello@ (your Gmail) until reply tracking is switched on.</p> : null}
      </div>
    </section>
  );
}

/* ---------------- Claude, inside the CRM ---------------- */

type Proposal =
  | { kind: "email"; lead: string; name: string; to: string; subject: string; text: string }
  | { kind: "book"; lead: string; name: string; email: string; start: string; tz: string; note: string }
  | { kind: "stage"; lead: string; name: string; status: Status; note: string }
  | { kind: "follow_up"; lead: string; name: string; date: string; note: string };
type Chat = { role: "user" | "assistant"; text: string; proposals?: Proposal[] };
type SR = { continuous: boolean; interimResults: boolean; lang: string; start: () => void; stop: () => void; onresult: ((e: { resultIndex: number; results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void) | null; onend: (() => void) | null; onerror: ((e: { error: string }) => void) | null };

function AiDock({ rows, openId, onSaved, openLead }: { rows: Row[]; openId: string | null; onSaved: (id: string, m: Meta, msg: string) => void; openLead: (id: string) => void }) {
  const [open, setOpen] = useState(false);
  const [chat, setChat] = useState<Chat[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [mode, setMode] = useState<"chat" | "consent" | "listening">("chat");
  const [heard, setHeard] = useState("");
  const [live, setLive] = useState("");
  const rec = useRef<SR | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  const lead = rows.find((r) => r.id === openId) || null;
  useEffect(() => { listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" }); }, [chat, busy, live, heard, mode]);

  const ask = async (text: string) => {
    if (!text.trim() || busy) return;
    const next = [...chat, { role: "user" as const, text }];
    setChat(next); setInput(""); setBusy(true); setErr("");
    try {
      const r = await fetch("/leads/ai", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ messages: next.map((m) => ({ role: m.role, text: m.text })), lead: openId || "", tz: Intl.DateTimeFormat().resolvedOptions().timeZone }) });
      const j = await r.json().catch(() => ({}));
      if (j.ok) setChat((c) => [...c, { role: "assistant", text: j.reply || "Done.", proposals: j.proposals || [] }]);
      else setErr(j.error === "no_key" ? "Claude isn't connected yet: it needs a Claude API key in Vercel (ANTHROPIC_API_KEY)." : j.error === "bad_key" ? "The Claude API key was refused. Check ANTHROPIC_API_KEY in Vercel." : j.error === "busy" ? "Claude is busy or out of credits. Try again in a minute." : j.error === "signed_out" ? "You were signed out. Reload and sign in." : "Claude couldn't answer. Try again.");
    } catch { setErr("Couldn't reach Claude. Check your connection."); }
    setBusy(false);
  };

  const speech = typeof window !== "undefined" ? ((window as unknown as { SpeechRecognition?: new () => SR; webkitSpeechRecognition?: new () => SR }).SpeechRecognition || (window as unknown as { webkitSpeechRecognition?: new () => SR }).webkitSpeechRecognition) : undefined;
  const startListening = () => {
    if (!speech) { setErr("Live notes need Chrome or Edge on a computer or Android."); setMode("chat"); return; }
    const r = new speech();
    r.continuous = true; r.interimResults = true; r.lang = navigator.language || "en-US";
    r.onresult = (e) => {
      let fin = "", tmp = "";
      for (let i = e.resultIndex; i < e.results.length; i++) { const t = e.results[i][0].transcript; if (e.results[i].isFinal) fin += t + " "; else tmp += t; }
      if (fin) setHeard((h) => h + fin);
      setLive(tmp);
    };
    r.onerror = (e) => { if (e.error === "not-allowed") { setErr("Microphone access was blocked. Allow it in the browser to take call notes."); setMode("chat"); } };
    // the browser stops listening after a pause; keep going until you press stop
    r.onend = () => { if (rec.current === r) { try { r.start(); } catch {} } };
    rec.current = r; setHeard(""); setLive(""); setMode("listening");
    try { r.start(); } catch {}
  };
  const stopListening = (thenAsk: boolean) => {
    const r = rec.current; rec.current = null; r?.stop();
    setMode("chat"); setLive("");
    const t = (heard + " " + live).trim();
    if (thenAsk && t) ask(`Here is the transcript of my call${lead ? ` with ${lead.name}` : ""} (my laptop mic, so mostly my side unless they were on speaker):\n\n${t}\n\nSummarise it, tell me the next steps, and propose the actions that fit (booking, follow-up, stage, email).`);
  };
  useEffect(() => () => { const r = rec.current; rec.current = null; r?.stop(); }, []);

  const quick = lead
    ? [`Summarise ${first(lead.name)} and tell me the next step`, `Draft a reply to ${first(lead.name)}`, `Find a call time for ${first(lead.name)} this week`]
    : ["Who should I follow up with today?", "Draft replies to my new audit leads", "Which leads are going cold?"];

  return (
    <>
      <button type="button" className={`crm-aifab${open ? " is-open" : ""}${openId ? " is-beside" : ""}`} onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="crm-ai">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1m-8.6 8.6-2.1 2.1" /></svg>
        <span>{open ? "Close" : "Ask Claude"}</span>
      </button>
      {open ? (
        <section id="crm-ai" className={`crm-ai${openId ? " is-beside" : ""}`} aria-label="Claude assistant">
          <header><b>Claude</b><span className="crm-dim crm-small">{lead ? `Looking at ${lead.name}` : "Your whole CRM"}</span>{chat.length ? <button type="button" className="crm-linkbtn" onClick={() => { setChat([]); setErr(""); }}>New chat</button> : null}</header>
          <div className="crm-aimsgs" ref={listRef} aria-live="polite">
            {!chat.length && mode === "chat" ? (
              <div className="crm-aiempty">
                <p className="crm-dim">Ask about your leads, draft replies, find call times, or turn on call notes. Claude only suggests; you press the button to send, book or move anything.</p>
                {quick.map((q) => <button key={q} type="button" className="crm-chip is-sm" onClick={() => ask(q)}>{q}</button>)}
              </div>
            ) : null}
            {chat.map((m, i) => (
              <div key={i} className={`crm-aimsg is-${m.role}`}>
                {m.role === "user" && m.text.length > 600 ? <p>{m.text.slice(0, 280)}… <span className="crm-dim">(call transcript)</span></p> : <p>{m.text}</p>}
                {m.proposals?.map((p, k) => <ProposalCard key={k} p={p} rows={rows} onSaved={onSaved} openLead={openLead} />)}
              </div>
            ))}
            {busy ? <div className="crm-aimsg is-assistant"><p className="crm-dim crm-typing">Thinking</p></div> : null}
            {mode === "consent" ? (
              <div className="crm-aicall">
                <b>Before you start</b>
                <p>Tell the other person you're taking notes and get their OK. In many places, such as California, everyone on a call has to agree. This uses your computer's microphone, so it hears the other side only if the call is on speaker or on this computer. Nothing is recorded; only the text goes to Claude when you stop.</p>
                <div className="crm-row crm-end"><button type="button" className="crm-btn" onClick={() => setMode("chat")}>Cancel</button><button type="button" className="crm-btn is-amber" onClick={startListening}>They agreed, start notes</button></div>
              </div>
            ) : null}
            {mode === "listening" ? (
              <div className="crm-aicall is-live">
                <b><i className="crm-rec" aria-hidden="true" /> Taking notes{lead ? ` · ${lead.name}` : ""}</b>
                <p>{heard}<span className="crm-dim">{live}</span>{!heard && !live ? <span className="crm-dim">Listening…</span> : null}</p>
                <div className="crm-row crm-end"><button type="button" className="crm-btn" onClick={() => stopListening(false)}>Discard</button><button type="button" className="crm-btn is-amber" onClick={() => stopListening(true)}>Stop and get insights</button></div>
              </div>
            ) : null}
          </div>
          {err ? <p className="crm-err" role="alert">{err}</p> : null}
          <form className="crm-aiinput" onSubmit={(e) => { e.preventDefault(); ask(input); }}>
            <button type="button" className="crm-iconbtn" title="Call notes" aria-label="Take call notes" disabled={mode !== "chat"} onClick={() => setMode("consent")}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3Zm7 9a7 7 0 0 1-14 0m7 7v3" /></svg>
            </button>
            <textarea rows={1} value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); ask(input); } }} placeholder="Ask Claude…" aria-label="Message to Claude" />
            <button type="submit" className="crm-btn is-amber is-sm" disabled={busy || !input.trim()}>Send</button>
          </form>
        </section>
      ) : null}
    </>
  );
}

function ProposalCard({ p, rows, onSaved, openLead }: { p: Proposal; rows: Row[]; onSaved: (id: string, m: Meta, msg: string) => void; openLead: (id: string) => void }) {
  const [state, setState] = useState<"" | "done" | "err">("");
  const [msg, setMsg] = useState("");
  const [subject, setSubject] = useState(p.kind === "email" ? p.subject : "");
  const [text, setText] = useState(p.kind === "email" ? p.text : "");
  const [pending, start] = useTransition();
  const run = () =>
    start(async () => {
      setMsg("");
      let r: { ok: true; meta: Meta } | { ok: false; error: string };
      if (p.kind === "email") r = await sendMail(p.lead, p.to, subject, text);
      else if (p.kind === "book") r = await bookForLead(p.lead, { start: p.start, tz: p.tz, name: p.name, email: p.email, notes: p.note });
      else {
        // stage and follow-up keep everything else on the lead as it is
        const row = rows.find((x) => x.id === p.lead);
        if (!row) { setState("err"); setMsg("That lead is gone."); return; }
        const at = new Date().toISOString();
        r = p.kind === "stage"
          ? await saveLead(p.lead, { status: p.status, notes: row.meta.notes, follow_up: row.meta.follow_up, log: [...row.meta.log, { at, outcome: `Moved to ${LABEL[p.status]}`, note: p.note.slice(0, 200) }] })
          : await saveLead(p.lead, { status: row.meta.status, notes: row.meta.notes, follow_up: p.date, log: row.meta.log });
      }
      if (r.ok) { setState("done"); onSaved(p.lead, r.meta, p.kind === "email" ? "Email sent" : p.kind === "book" ? "Call booked" : "Saved"); }
      else { setState("err"); setMsg(r.error === "taken" ? "That time was just taken. Ask Claude for another." : r.error === "signed_out" ? "Signed out. Reload and sign in." : "Didn't work. Try again."); }
    });
  const label = p.kind === "email" ? `Email to ${p.name}` : p.kind === "book" ? `Book a call with ${p.name}` : p.kind === "stage" ? `Move ${p.name} to ${LABEL[p.status]}` : `Follow up with ${p.name} on ${p.date}`;
  return (
    <div className={`crm-prop${state === "done" ? " is-done" : ""}`}>
      <div className="crm-panelhead"><b>{label}</b><button type="button" className="crm-linkbtn" onClick={() => openLead(p.lead)}>Open lead</button></div>
      {p.kind === "email" ? (
        <>
          <input value={subject} onChange={(e) => setSubject(e.target.value)} aria-label="Subject" disabled={state === "done"} />
          <textarea rows={6} value={text} onChange={(e) => setText(e.target.value)} aria-label="Email text" disabled={state === "done"} />
        </>
      ) : null}
      {p.kind === "book" ? <p>{new Date(p.start).toLocaleString(undefined, { weekday: "long", day: "numeric", month: "long", hour: "numeric", minute: "2-digit", timeZone: p.tz })} their time ({p.tz.replace("_", " ")}) · {new Date(p.start).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })} for you. Invite goes to {p.email}.</p> : null}
      {p.kind !== "email" && p.note ? <p className="crm-dim">{p.note}</p> : null}
      {msg ? <p className="crm-err">{msg}</p> : null}
      {state === "done" ? <p className="is-good">Done</p> : (
        <button type="button" className="crm-btn is-amber is-sm" disabled={pending} onClick={run}>{pending ? "Working…" : p.kind === "email" ? "Send email" : p.kind === "book" ? "Book it" : p.kind === "stage" ? "Move it" : "Set follow-up"}</button>
      )}
    </div>
  );
}

/* the "website this month" strip on the dashboard */
function WebStrip({ google, go }: { google: GoogleData; go: (t: Tab) => void }) {
  const ga = google.ok ? google.ga : null, gsc = google.ok ? google.gsc : null;
  if (!ga && !gsc) {
    return (
      google.canConnect ? (
        <a className="crm-strip is-pending" href="/leads/google/connect">
          <span className="crm-gdot" /> <b>Connect Google</b> <span className="crm-dim">to see your visitors, Google searches, countries and top pages here. Read-only, one click.</span>
        </a>
      ) : (
        <button type="button" className="crm-strip is-pending" onClick={() => go("website")}>
          <span className="crm-gdot" /> <b>Website & Google</b> <span className="crm-dim">Live visitor and search charts appear once Google is connected.</span>
        </button>
      )
    );
  }
  const spark = (vals: number[], color: string) => {
    const max = Math.max(1, ...vals), n = vals.length;
    const d = vals.map((v, i) => `${i ? "L" : "M"}${((i / Math.max(n - 1, 1)) * 100).toFixed(1)},${(28 - (v / max) * 24).toFixed(1)}`).join("");
    return <svg viewBox="0 0 100 30" preserveAspectRatio="none" className="crm-spark" style={{ color }} aria-hidden="true"><path d={`${d}L100,30L0,30Z`} className="crm-area" /><path d={d} className="crm-line" /></svg>;
  };
  const topC = ga?.countries[0];
  const topP = ga?.pages.find((p) => p.path !== "/") || ga?.pages[0];
  return (
    <button type="button" className="crm-strip" onClick={() => go("website")} aria-label="Open Website and Google">
      {ga ? <div><span>Visitors</span><b>{fmt(ga.users)}</b><Delta now={ga.users} before={ga.prevUsers} />{spark(ga.daily.map((d) => d.users), "#ff9f2e")}</div> : null}
      {gsc ? <div><span>Seen on Google</span><b>{fmt(gsc.impressions)}</b><small className="crm-dim">{fmt(gsc.clicks)} clicks · {pctOf(gsc.ctr)} CTR</small>{spark(gsc.daily.map((d) => d.impressions), "#c58af9")}</div> : null}
      {gsc ? <div><span>Avg Google position</span><b>{gsc.position ? gsc.position.toFixed(1) : "-"}</b><small className="crm-dim">{gsc.queries[0] ? `top search: “${gsc.queries[0].key}”` : "no searches yet"}</small></div> : null}
      {topC ? <div><span>Top country</span><b className="crm-flagbig">{flag(topC.code)} {topC.name}</b><small className="crm-dim">{fmt(topC.users)} visitors</small></div> : null}
      {topP ? <div><span>Top page</span><b className="crm-clip">{topP.path}</b><small className="crm-dim">{fmt(topP.views)} views</small></div> : null}
    </button>
  );
}
