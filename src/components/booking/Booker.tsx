"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { site } from "@/content";
import { track } from "@/lib/track";
import { readTouch } from "@/components/Touch";

// The site's own booking calendar. Slots come from Cal.com through /api/booking/slots and
// bookings go through /api/booking, so the visitor's browser never has to reach cal.com.
// Cal.com still sends the Google Meet invite and every email.

type Days = Record<string, string[]>;
type Step = "pick" | "form" | "done";

const WEEK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const pad = (n: number) => String(n).padStart(2, "0");
const monthKey = (y: number, m: number) => `${y}-${pad(m + 1)}`;

function localTz() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  } catch {
    return "UTC";
  }
}

// Today's date (y, m, d) in a given time zone.
function todayIn(tz: string) {
  const p = new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  const [y, m, d] = p.split("-").map(Number);
  return { y, m: m - 1, d, key: p };
}

function allZones(): string[] {
  try {
    const list = (Intl as unknown as { supportedValuesOf?: (k: string) => string[] }).supportedValuesOf?.("timeZone");
    if (list && list.length) return list;
  } catch {}
  return ["UTC", "America/New_York", "America/Chicago", "America/Denver", "America/Los_Angeles", "America/Toronto", "Europe/London", "Europe/Amsterdam", "Asia/Dubai", "Asia/Karachi", "Australia/Perth", "Australia/Adelaide", "Australia/Brisbane", "Australia/Sydney", "Australia/Melbourne"];
}

const cache = new Map<string, Promise<Days>>();
function loadMonth(key: string, tz: string): Promise<Days> {
  const k = `${key}|${tz}`;
  let p = cache.get(k);
  if (!p) {
    p = fetch(`/api/booking/slots?month=${key}&tz=${encodeURIComponent(tz)}`)
      .then((r) => r.json())
      .then((j: { ok: boolean; days?: Days }) => {
        if (!j.ok) throw new Error("unavailable");
        return j.days || {};
      });
    p.catch(() => cache.delete(k));
    cache.set(k, p);
  }
  return p;
}

export function Booker({ variant = "inline", lazy = false }: { variant?: "inline" | "modal"; lazy?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  // The times sit in a strip that scrolls sideways, so the page's own scroll is never captured.
  const strip = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const readEdge = useCallback(() => {
    const el = strip.current;
    if (!el) return;
    const start = el.scrollLeft < 4, end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    // only re-render when an arrow actually needs to change
    setEdge((e) => (e.start === start && e.end === end ? e : { start, end }));
  }, []);
  const page = (d: number) => strip.current?.scrollBy({ left: d * strip.current.clientWidth * 0.85, behavior: "smooth" });
  const [active, setActive] = useState(!lazy);
  const [tz, setTz] = useState("UTC");
  const [view, setView] = useState<{ y: number; m: number } | null>(null);
  const [days, setDays] = useState<Days | null>(null);
  const [failed, setFailed] = useState(false);
  const [date, setDate] = useState<string | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [h24, setH24] = useState(false);
  const [step, setStep] = useState<Step>("pick");
  const [sending, setSending] = useState(false);
  const [msg, setMsg] = useState("");
  const [booked, setBooked] = useState<{ start: string; email: string; name: string } | null>(null);
  const autoPicked = useRef(false);

  // Time zone and month are only known in the browser.
  useEffect(() => {
    const z = localTz();
    setTz(z);
    const t = todayIn(z);
    setView({ y: t.y, m: t.m });
  }, []);

  // The inline calendar loads when it comes near the screen, so it never slows the first paint.
  useEffect(() => {
    if (active || !root.current) return;
    const io = new IntersectionObserver((es) => es.some((e) => e.isIntersecting) && setActive(true), { rootMargin: "1200px 0px" });
    io.observe(root.current);
    return () => io.disconnect();
  }, [active]);

  const key = view ? monthKey(view.y, view.m) : "";
  useEffect(() => {
    if (!active || !view) return;
    let live = true;
    setDays(null);
    setFailed(false);
    loadMonth(key, tz)
      .then((d) => {
        if (!live) return;
        const firstDay = Object.keys(d).filter((k) => d[k].length).sort()[0];
        // The rest of this month is fully booked: show next month once, automatically.
        if (!firstDay && !autoPicked.current) {
          autoPicked.current = true;
          setView((v) => (v ? (v.m === 11 ? { y: v.y + 1, m: 0 } : { y: v.y, m: v.m + 1 }) : v));
          return;
        }
        setDays(d);
        if (!autoPicked.current || !date || !date.startsWith(key)) {
          autoPicked.current = true;
          setDate(firstDay || null);
        }
        // Warm the next month so the arrow feels instant.
        const n = view.m === 11 ? monthKey(view.y + 1, 0) : monthKey(view.y, view.m + 1);
        loadMonth(n, tz).catch(() => {});
      })
      .catch(() => live && setFailed(true));
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, key, tz]);

  const today = useMemo(() => todayIn(tz), [tz]);
  const isCurrentMonth = view ? view.y === today.y && view.m === today.m : true;

  const cells = useMemo(() => {
    if (!view) return [];
    const first = new Date(Date.UTC(view.y, view.m, 1)).getUTCDay();
    const count = new Date(Date.UTC(view.y, view.m + 1, 0)).getUTCDate();
    const out: (string | null)[] = Array.from({ length: first }, () => null);
    for (let d = 1; d <= count; d++) out.push(`${key}-${pad(d)}`);
    return out;
  }, [view, key]);

  const timeFmt = useMemo(
    () => new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", hour12: !h24, timeZone: tz }),
    [h24, tz],
  );
  const longFmt = useMemo(() => new Intl.DateTimeFormat("en-US", { weekday: "long", day: "numeric", month: "long", timeZone: tz }), [tz]);
  const longDate = (iso: string) => longFmt.format(new Date(iso));
  const dayFmt = useMemo(() => new Intl.DateTimeFormat("en-US", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }), []);
  const dayTitle = (k: string) => {
    const [y, m, d] = k.split("-").map(Number);
    return dayFmt.format(new Date(Date.UTC(y, m - 1, d)));
  };
  const monthTitle = useMemo(
    () => (view ? new Intl.DateTimeFormat("en-US", { month: "long", timeZone: "UTC" }).format(new Date(Date.UTC(view.y, view.m, 1))) : ""),
    [view],
  );
  const tzLabel = tz.replace(/_/g, " ");
  const times = date && days ? days[date] || [] : [];
  useEffect(() => {
    const id = requestAnimationFrame(readEdge);
    return () => cancelAnimationFrame(id);
  }, [times.length, h24, readEdge]);

  const move = (dir: number) =>
    setView((v) => {
      if (!v) return v;
      const m = v.m + dir;
      return m < 0 ? { y: v.y - 1, m: 11 } : m > 11 ? { y: v.y + 1, m: 0 } : { y: v.y, m };
    });

  const pickSlot = (s: string) => {
    setSlot(s);
    setMsg("");
    setStep("form");
  };

  const submit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (!slot || sending) return;
      const f = new FormData(e.currentTarget);
      const body = {
        start: slot,
        tz,
        name: String(f.get("name") || ""),
        email: String(f.get("email") || ""),
        notes: String(f.get("notes") || ""),
        company: String(f.get("company") || ""),
        page: location.pathname,
        ...readTouch(),
      };
      setSending(true);
      setMsg("");
      try {
        const r = await fetch("/api/booking", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
        const j = (await r.json()) as { ok: boolean; error?: string; start?: string };
        if (j.ok) {
          setBooked({ start: j.start || slot, email: body.email, name: body.name.split(/\s+/)[0] });
          setStep("done");
          track("book_call_completed", { method: "site_calendar", page_path: location.pathname });
          (window as unknown as { rampify?: { trackConversion?: (e: { label: string }) => void } }).rampify?.trackConversion?.({ label: "booking" });
          return;
        }
        if (j.error === "taken") {
          cache.delete(`${key}|${tz}`);
          setMsg("Someone just took that time. Please pick another one.");
          setStep("pick");
          setSlot(null);
          loadMonth(key, tz).then(setDays).catch(() => {});
        } else if (j.error === "invalid") {
          setMsg("Please check your name and email.");
        } else {
          setMsg("That didn't go through. Please try again, or email me.");
        }
      } catch {
        setMsg("That didn't go through. Please try again, or email me.");
      } finally {
        setSending(false);
      }
    },
    [slot, sending, tz, key],
  );

  if (failed) {
    return (
      <div ref={root} className={`bk bk-${variant} bk-failed-wrap`}>
        <div className="cal-failed">
          <h3>Pick a time on Cal.com</h3>
          <a className="cal-open" href={site.cal.url} target="_blank" rel="noopener">Open the booking calendar</a>
          <p>or email <a href={`mailto:${site.email}`}>{site.email}</a></p>
        </div>
      </div>
    );
  }

  return (
    <div ref={root} className={`bk bk-${variant}`} data-step={step}
      // only the pop-up scrolls inside itself (and Lenis is stopped then); the inline card scrolls with the page
      data-lenis-prevent={variant === "modal" ? "" : undefined}>
      <div className="bk-glow" aria-hidden="true" />
      <aside className="bk-info">
        <div className="bk-who">
          <span className="bk-avatar" aria-hidden="true">SR</span>
          <span>
            <b>{site.name}</b>
            <i>Lead generation specialist</i>
          </span>
        </div>
        <h3 className="bk-title">
          15-minute <em>website &amp; leads</em> chat
        </h3>
        <p className="bk-dek">Where you&apos;re losing leads and what I&apos;d fix first. No pressure, and you keep the ideas either way.</p>
        <ul className="bk-meta">
          <li><span aria-hidden="true">◷</span>15 minutes · free</li>
          <li><span aria-hidden="true">◉</span>Google Meet</li>
          <li className="bk-tz">
            <span aria-hidden="true">◍</span>
            <label>
              <span className="x-sr">Your time zone</span>
              <select value={tz} onChange={(e) => { setTz(e.target.value); setSlot(null); setStep("pick"); }}>
                {allZones().includes(tz) ? null : <option value={tz}>{tzLabel}</option>}
                {allZones().map((z) => <option key={z} value={z}>{z.replace(/_/g, " ")}</option>)}
              </select>
            </label>
          </li>
        </ul>
        {slot && step !== "pick" && (
          <div className="bk-picked">
            <span className="bk-k">Your time</span>
            <b>{longDate(slot)}</b>
            <span>{timeFmt.format(new Date(slot))} · {tzLabel}</span>
          </div>
        )}
      </aside>

      <div className="bk-main">
        {step === "pick" && (
          <div className="bk-pick">
            <div className="bk-cal">
              <div className="bk-cal-head">
                <h4 className="bk-month" aria-live="polite">
                  <em>{monthTitle}</em> <span>{view?.y}</span>
                </h4>
                <div className="bk-nav">
                  <button type="button" onClick={() => move(-1)} disabled={isCurrentMonth} aria-label="Previous month">‹</button>
                  <button type="button" onClick={() => move(1)} aria-label="Next month">›</button>
                </div>
              </div>
              <div className="bk-week" aria-hidden="true">{WEEK.map((w) => <span key={w}>{w}</span>)}</div>
              <div className={`bk-grid${days ? "" : " is-loading"}`} role="group" aria-label={`${monthTitle} ${view?.y ?? ""}`}>
                {cells.map((c, i) => {
                  if (!c) return <span key={`e${i}`} />;
                  const n = Number(c.slice(-2));
                  const open = !!days?.[c]?.length;
                  const on = c === date;
                  return (
                    <button
                      key={c}
                      type="button"
                      className={`bk-day${open ? " is-open" : ""}${on ? " is-on" : ""}${c === today.key ? " is-today" : ""}`}
                      disabled={!open}
                      aria-pressed={on}
                      aria-label={`${dayTitle(c)}${open ? `, ${days![c].length} times free` : ", no times"}`}
                      onClick={() => { setDate(c); setMsg(""); }}
                      style={{ ["--i" as string]: i }}
                    >
                      {n}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="bk-times">
              <div className="bk-times-head">
                <h4>{date ? dayTitle(date) : days ? "No free times this month" : "Loading times…"}</h4>
                <div className="bk-pager" role="group" aria-label="More times">
                  <button type="button" aria-label="Earlier times" disabled={edge.start} onClick={() => page(-1)}>‹</button>
                  <button type="button" aria-label="Later times" disabled={edge.end} onClick={() => page(1)}>›</button>
                </div>
                <div className="bk-hfmt" role="group" aria-label="Time format">
                  <button type="button" aria-pressed={!h24} onClick={() => setH24(false)}>12h</button>
                  <button type="button" aria-pressed={h24} onClick={() => setH24(true)}>24h</button>
                </div>
              </div>
              {msg && <p className="bk-msg" role="alert">{msg}</p>}
              <div className="bk-slots" key={`${date}-${tz}`} ref={strip} onScroll={readEdge}>
                {!days && Array.from({ length: 6 }, (_, i) => <span key={i} className="bk-skel" />)}
                {times.map((s, i) => (
                  <button key={s} type="button" className="bk-slot" style={{ ["--i" as string]: i }} onClick={() => pickSlot(s)}>
                    <span>{timeFmt.format(new Date(s))}</span>
                    <i aria-hidden="true">Book →</i>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === "form" && slot && (
          <form className="bk-form" onSubmit={submit}>
            <button type="button" className="bk-back" onClick={() => setStep("pick")}>← Change time</button>
            <h4>Almost there</h4>
            <p className="bk-when">
              <b>{longDate(slot)}</b> at <b>{timeFmt.format(new Date(slot))}</b>
            </p>
            <div className="bk-fields">
              <label>
                <span>Your name</span>
                <input name="name" required autoComplete="name" maxLength={120} autoFocus />
              </label>
              <label>
                <span>Email</span>
                <input name="email" type="email" required autoComplete="email" maxLength={200} />
              </label>
              <label className="bk-wide">
                <span>Your website, or what you&apos;d like help with <i>(optional)</i></span>
                <textarea name="notes" rows={3} maxLength={1500} />
              </label>
              <label className="bk-hp" aria-hidden="true">
                Company
                <input name="company" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            {msg && <p className="bk-msg" role="alert">{msg}</p>}
            <button type="submit" className="bk-confirm" disabled={sending}>
              <span>{sending ? "Booking…" : "Confirm booking"}</span>
              <i aria-hidden="true" />
            </button>
            <p className="bk-small">The Google Meet invite goes to your email straight away.</p>
          </form>
        )}

        {step === "done" && booked && (
          <div className="bk-done" role="status">
            <svg className="bk-tick" viewBox="0 0 64 64" aria-hidden="true">
              <circle cx="32" cy="32" r="29" />
              <path d="M20 33l8 8 16-17" />
            </svg>
            <h4>You&apos;re booked{booked.name ? `, ${booked.name}` : ""}.</h4>
            <p className="bk-when">
              <b>{longDate(booked.start)}</b> at <b>{timeFmt.format(new Date(booked.start))}</b>
              <br />
              <span>{tzLabel}</span>
            </p>
            <p className="bk-small">
              The Google Meet invite is on its way to {booked.email}. You can reschedule or cancel from that email.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
