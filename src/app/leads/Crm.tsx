"use client";

import { useMemo, useState, useTransition } from "react";
import { addLead, saveLead } from "./actions";

type Status = "new" | "contacted" | "booked" | "proposal" | "won" | "lost";
type LogEntry = { at: string; outcome: string; note: string };
type Meta = { status: Status; notes: string; follow_up: string; updated: string; log: LogEntry[] };
type Row = Record<string, string> & { id: string; meta: Meta };

const STATUSES: Status[] = ["new", "contacted", "booked", "proposal", "won", "lost"];
const LABEL: Record<Status, string> = { new: "New", contacted: "Contacted", booked: "Call booked", proposal: "Proposal sent", won: "Won", lost: "Lost" };
const OUTCOMES = ["No answer", "Left voicemail", "WhatsApp sent", "Email sent", "Talked: interested", "Talked: not now", "Talked: not interested", "Call booked", "Proposal sent", "Won", "Lost"];
// Logging one of these moves the lead to that stage, so the pipeline keeps itself up to date.
const OUTCOME_STATUS: Record<string, Status> = { "No answer": "contacted", "Left voicemail": "contacted", "WhatsApp sent": "contacted", "Email sent": "contacted", "Talked: interested": "contacted", "Talked: not now": "contacted", "Call booked": "booked", "Proposal sent": "proposal", Won: "won", Lost: "lost", "Talked: not interested": "lost" };
const CLARITY = "https://clarity.microsoft.com/projects/view/zqj62wo3zb";
const GA4 = "https://analytics.google.com/analytics/web/";

// Field order and labels for the detail view. Anything else in a lead file is shown after these, so nothing is hidden.
const LABELS: [string, string][] = [
  ["name", "Name"], ["email", "Email"], ["phone", "Phone"], ["business", "Business"], ["website", "Website"],
  ["booking_start", "Call time"], ["booking_status", "Booking"], ["booked_via", "Booked via"], ["booking_tz", "Their time zone"],
  ["wants", "Wants"], ["spend", "Ad spend"], ["message", "Message"], ["form", "Form"], ["page", "Sent from page"],
  ["cta", "Button clicked"], ["utm_source", "UTM source"], ["utm_medium", "UTM medium"], ["utm_campaign", "UTM campaign"],
  ["first_landing", "First visit page"], ["first_ref", "First visit came from"], ["first_utm", "First visit UTM"],
  ["first_at", "First visit time"], ["trail", "Pages viewed"], ["city", "City"], ["country", "Country"], ["at", "Received"],
];
const KNOWN = new Set([...LABELS.map(([k]) => k), "id", "meta", "booking_uid"]);

const host = (u: string) => {
  try { return new URL(/^https?:\/\//.test(u) ? u : `https://${u}`).hostname.replace(/^www\./, ""); } catch { return u; }
};
const sourceOf = (r: Row) => r.utm_source || (r.first_ref ? host(r.first_ref) : "") || "direct";
const when = (iso: string) => {
  if (!iso) return "";
  const d = new Date(iso);
  return isNaN(+d) ? iso : d.toLocaleString(undefined, { year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
};
const webUrl = (w: string) => (/^https?:\/\//.test(w) ? w : `https://${w}`);
const digits = (p: string) => p.replace(/[^\d]/g, "");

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

export function Crm({ rows: initial, error, now }: { rows: Row[]; error: string; now: string }) {
  const [rows, setRows] = useState(initial);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<"" | Status | "due">("");
  const [form, setForm] = useState("");
  const [source, setSource] = useState("");
  const [range, setRange] = useState("all");
  const [openId, setOpenId] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);

  const today = now.slice(0, 10);
  const forms = useMemo(() => [...new Set(rows.map((r) => r.form || "lead"))].sort(), [rows]);
  const sources = useMemo(() => top(rows, sourceOf, 50).map(([k]) => k), [rows]);
  const counts = useMemo(() => {
    const c: Record<string, number> = { all: rows.length, due: 0 };
    STATUSES.forEach((s) => (c[s] = 0));
    rows.forEach((r) => { c[r.meta.status]++; if (r.meta.follow_up && r.meta.follow_up <= today && r.meta.status !== "won" && r.meta.status !== "lost") c.due++; });
    return c;
  }, [rows, today]);
  const week = useMemo(() => rows.filter((r) => r.at && +new Date(now) - +new Date(r.at) < 7 * 864e5).length, [rows, now]);

  const shown = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    const cutoff = range === "all" ? 0 : +new Date(now) - Number(range) * 864e5;
    return rows.filter((r) => {
      if (status === "due" ? !(r.meta.follow_up && r.meta.follow_up <= today && r.meta.status !== "won" && r.meta.status !== "lost") : status && r.meta.status !== status) return false;
      if (form && (r.form || "lead") !== form) return false;
      if (source && sourceOf(r) !== source) return false;
      if (cutoff && !(r.at && +new Date(r.at) >= cutoff)) return false;
      if (words.length) {
        const hay = Object.entries(r).map(([k, v]) => (k === "meta" ? `${r.meta.notes} ${r.meta.status}` : v)).join(" ").toLowerCase();
        if (!words.every((w) => hay.includes(w))) return false;
      }
      return true;
    });
  }, [rows, q, status, form, source, range, now, today]);

  const open = rows.find((r) => r.id === openId) || null;
  const update = (id: string, meta: Meta) => setRows((rs) => rs.map((r) => (r.id === id ? ({ ...r, meta } as Row) : r)));

  return (
    <main className="crm" data-clarity-mask="true">
      <header className="crm-top">
        <div>
          <h1>Leads</h1>
          <p className="crm-sub">{rows.length} total · {week} in the last 7 days · times in your time zone</p>
        </div>
        <nav className="crm-links" aria-label="Tools">
          <a href={`${CLARITY}/dashboard`} target="_blank" rel="noopener noreferrer">Clarity dashboard</a>
          <a href={`${CLARITY}/impressions`} target="_blank" rel="noopener noreferrer">Clarity recordings</a>
          <a href={GA4} target="_blank" rel="noopener noreferrer">Google Analytics</a>
          <button type="button" onClick={() => setAdding(true)}>Add lead</button>
          <button type="button" onClick={() => csv(shown)}>Export CSV ({shown.length})</button>
          <form method="post" action="/leads/auth"><input type="hidden" name="logout" value="1" /><button type="submit">Sign out</button></form>
        </nav>
      </header>

      {error ? <p className="crm-err" role="alert">{error}</p> : null}
      {adding ? <AddLead onClose={() => setAdding(false)} onAdded={(r) => { setRows((rs) => [r, ...rs]); setAdding(false); setOpenId(r.id); }} /> : null}

      <div className="crm-pills" role="group" aria-label="Filter by status">
        {(["", ...STATUSES, "due"] as const).map((s) => (
          <button key={s || "all"} type="button" aria-pressed={status === s} className={`crm-pill s-${s || "all"}`} onClick={() => setStatus(s)}>
            {s === "" ? "All" : s === "due" ? "Follow-up due" : LABEL[s]} <b>{counts[s || "all"]}</b>
          </button>
        ))}
      </div>

      <div className="crm-filters">
        <input type="search" placeholder="Search name, email, business, message, notes…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search leads" />
        <select value={form} onChange={(e) => setForm(e.target.value)} aria-label="Form">
          <option value="">All forms</option>
          {forms.map((f) => <option key={f}>{f}</option>)}
        </select>
        <select value={source} onChange={(e) => setSource(e.target.value)} aria-label="Source">
          <option value="">All sources</option>
          {sources.map((s) => <option key={s}>{s}</option>)}
        </select>
        <select value={range} onChange={(e) => setRange(e.target.value)} aria-label="Date range">
          <option value="all">Any time</option>
          <option value="7">Last 7 days</option>
          <option value="30">Last 30 days</option>
          <option value="90">Last 90 days</option>
        </select>
      </div>

      <section className="crm-summary" aria-label="Where these leads come from">
        <Top title="Source" items={top(shown, sourceOf)} />
        <Top title="First landing page" items={top(shown, (r) => r.first_landing || r.page)} />
        <Top title="Country" items={top(shown, (r) => r.country)} />
        <Top title="Wants" items={top(shown, (r) => r.wants)} />
      </section>

      <div className="crm-body">
        <div className="crm-tablewrap">
          <table className="crm-table">
            <thead>
              <tr><th>Received</th><th>Name</th><th>Contact</th><th>Wants</th><th>Source</th><th>Status</th><th>Follow-up</th></tr>
            </thead>
            <tbody>
              {shown.map((r) => (
                <tr key={r.id} className={r.id === openId ? "is-open" : ""} onClick={() => setOpenId(r.id)}>
                  <td className="crm-dim">{when(r.at)}</td>
                  <td><button type="button" className="crm-name" onClick={() => setOpenId(r.id)}>{r.name || "(no name)"}</button>{r.business ? <div className="crm-dim">{r.business}</div> : null}</td>
                  <td>{r.email}{r.phone ? <div className="crm-dim">{r.phone}</div> : null}</td>
                  <td className="crm-clip">{r.form === "booking" && r.booking_start ? <><span className={`crm-tag s-${r.booking_status === "cancelled" ? "lost" : "booked"}`}>{r.booking_status === "cancelled" ? "Cancelled" : "Call"}</span> {when(r.booking_start)}</> : r.wants}</td>
                  <td className="crm-dim">{sourceOf(r)}{r.country ? <div>{[r.city, r.country].filter(Boolean).join(", ")}</div> : null}</td>
                  <td><span className={`crm-tag s-${r.meta.status}`}>{LABEL[r.meta.status] || r.meta.status}</span>{r.meta.log?.length ? <div className="crm-dim">{r.meta.log[r.meta.log.length - 1].outcome}</div> : null}</td>
                  <td className={r.meta.follow_up && r.meta.follow_up <= today && r.meta.status !== "won" && r.meta.status !== "lost" ? "crm-due" : "crm-dim"}>{r.meta.follow_up}</td>
                </tr>
              ))}
              {!shown.length ? <tr><td colSpan={7} className="crm-empty">{rows.length ? "No leads match these filters." : "No leads yet."}</td></tr> : null}
            </tbody>
          </table>
        </div>
        {open ? <Detail key={open.id} row={open} onClose={() => setOpenId(null)} onSaved={update} /> : null}
      </div>
    </main>
  );
}

function Top({ title, items }: { title: string; items: [string, number][] }) {
  return (
    <div className="crm-top5">
      <h2>{title}</h2>
      {items.length ? <ol>{items.map(([k, n]) => <li key={k}><span title={k}>{k}</span><b>{n}</b></li>)}</ol> : <p className="crm-dim">None yet</p>}
    </div>
  );
}

function Detail({ row, onClose, onSaved }: { row: Row; onClose: () => void; onSaved: (id: string, m: Meta) => void }) {
  const [status, setStatus] = useState<Status>(row.meta.status);
  const [notes, setNotes] = useState(row.meta.notes);
  const [follow, setFollow] = useState(row.meta.follow_up);
  const [msg, setMsg] = useState("");
  const [outcome, setOutcome] = useState(OUTCOMES[0]);
  const [logNote, setLogNote] = useState("");
  const [pending, start] = useTransition();
  const log = row.meta.log || [];
  const dirty = status !== row.meta.status || notes !== row.meta.notes || follow !== row.meta.follow_up;

  const persist = (next: { status: Status; follow_up: string; log: LogEntry[] }, done: string) =>
    start(async () => {
      setMsg("");
      const r = await saveLead(row.id, { status: next.status, notes, follow_up: next.follow_up, log: next.log });
      if (r.ok) { onSaved(row.id, r.meta); setStatus(r.meta.status); setMsg(done); }
      else setMsg(r.error === "signed_out" ? "You were signed out. Reload and sign in again." : "Couldn't save. Try again.");
    });
  const save = () => persist({ status, follow_up: follow, log }, "Saved");
  const addLog = () => {
    const next = OUTCOME_STATUS[outcome] || status;
    persist({ status: next, follow_up: follow, log: [...log, { at: new Date().toISOString(), outcome, note: logNote.trim() }] }, "Logged");
    setLogNote("");
  };

  const extra = Object.keys(row).filter((k) => !KNOWN.has(k) && row[k]);
  const fields = [...LABELS, ...extra.map((k) => [k, k] as [string, string])].filter(([k]) => row[k]);

  return (
    <aside className="crm-detail" aria-label={`Lead: ${row.name}`}>
      <div className="crm-detail-head">
        <h2>{row.name || "(no name)"}</h2>
        <button type="button" onClick={onClose} aria-label="Close">×</button>
      </div>
      <div className="crm-actions">
        {row.email ? <a href={`mailto:${row.email}?subject=${encodeURIComponent("Your free audit request")}`}>Email</a> : null}
        {row.phone ? <a href={`tel:${row.phone}`}>Call</a> : null}
        {row.phone && digits(row.phone).length >= 8 ? <a href={`https://wa.me/${digits(row.phone)}`} target="_blank" rel="noopener noreferrer">WhatsApp</a> : null}
        {row.website ? <a href={webUrl(row.website)} target="_blank" rel="noopener noreferrer">Website</a> : null}
      </div>

      <div className="crm-edit">
        <div role="group" aria-label="Status" className="crm-status">
          {STATUSES.map((s) => (
            <button key={s} type="button" aria-pressed={status === s} className={`crm-tag s-${s}`} onClick={() => setStatus(s)}>{LABEL[s]}</button>
          ))}
        </div>
        <label>Follow up on <input type="date" value={follow} onChange={(e) => setFollow(e.target.value)} /></label>
        <label>Notes<textarea rows={5} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Call notes, quote sent, next step…" /></label>
        <div className="crm-save">
          <button type="button" onClick={save} disabled={!dirty || pending}>{pending ? "Saving…" : "Save"}</button>
          <span className="crm-dim" aria-live="polite">{msg || (row.meta.updated ? `Last saved ${when(row.meta.updated)}` : "")}</span>
        </div>
      </div>

      <section className="crm-log" aria-label="Call and contact log">
        <h3>Contact log</h3>
        <div className="crm-logform">
          <select value={outcome} onChange={(e) => setOutcome(e.target.value)} aria-label="Outcome">
            {OUTCOMES.map((o) => <option key={o}>{o}</option>)}
          </select>
          <input value={logNote} onChange={(e) => setLogNote(e.target.value)} placeholder="Short note (optional)" aria-label="Log note" />
          <button type="button" onClick={addLog} disabled={pending}>Log it</button>
        </div>
        {log.length ? (
          <ol className="crm-loglist">
            {[...log].reverse().map((e, i) => (
              <li key={i}><b>{e.outcome}</b> <span className="crm-dim">{when(e.at)}</span>{e.note ? <div>{e.note}</div> : null}</li>
            ))}
          </ol>
        ) : <p className="crm-dim">Nothing logged yet. Log each call, message or email here.</p>}
      </section>

      <dl className="crm-fields">
        {fields.map(([k, label]) => (
          <div key={k}>
            <dt>{label}</dt>
            <dd>
              {k === "email" ? <a href={`mailto:${row[k]}`}>{row[k]}</a>
                : k === "website" ? <a href={webUrl(row[k])} target="_blank" rel="noopener noreferrer">{row[k]}</a>
                : k === "at" || k === "first_at" || k === "booking_start" ? when(row[k])
                : k === "trail" ? row[k].split(/\s*>\s*/).filter(Boolean).map((p, i) => <span key={i} className="crm-step">{p}</span>)
                : row[k]}
            </dd>
          </div>
        ))}
      </dl>
      <p className="crm-dim crm-id">File: leads/{row.id}.json</p>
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
  const fld = (k: string, label: string, type = "text") => (
    <label key={k}>{label}<input type={type} value={f[k] || ""} onChange={set(k)} /></label>
  );
  return (
    <section className="crm-add" aria-label="Add a lead">
      <div className="crm-detail-head"><h2>Add a lead</h2><button type="button" onClick={onClose} aria-label="Close">×</button></div>
      <div className="crm-addgrid">
        {fld("name", "Name *")}{fld("business", "Business")}{fld("email", "Email", "email")}{fld("phone", "Phone", "tel")}
        {fld("website", "Website")}{fld("utm_source", "Source (cold email, referral, call…)")}{fld("wants", "Wants")}
      </div>
      <label>Message or notes<textarea rows={3} value={f.message || ""} onChange={set("message")} /></label>
      <div className="crm-save"><button type="button" onClick={submit} disabled={pending}>{pending ? "Saving…" : "Save lead"}</button><span className="crm-err" role="alert">{msg}</span></div>
    </section>
  );
}
