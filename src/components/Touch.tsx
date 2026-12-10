"use client";

import { useEffect } from "react";

// Remembers how a visitor found the site, so every lead (and booking) says which path it took:
// - first touch (kept 90 days): the first page they landed on, the site that sent them, the utm tags
// - this visit: the pages they viewed, and the last button that led to the form or the calendar
// Stored only in the visitor's own browser until they send the form; nothing is sent anywhere before that.
const FT = "sr-ft", TRAIL = "sr-trail", CTA = "sr-cta";
const UTM = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];

export type Touch = {
  first_landing: string; first_ref: string; first_utm: string; first_at: string;
  cta: string; trail: string;
};

function get(store: Storage, k: string) { try { return store.getItem(k); } catch { return null; } }
function set(store: Storage, k: string, v: string) { try { store.setItem(k, v); } catch {} }

export function readTouch(): Touch {
  let ft: Record<string, string> = {};
  try { ft = JSON.parse(get(localStorage, FT) || "{}"); } catch {}
  let trail: string[] = [];
  try { trail = JSON.parse(get(sessionStorage, TRAIL) || "[]"); } catch {}
  return {
    first_landing: ft.landing || "",
    first_ref: ft.ref || "direct",
    first_utm: ft.utm || "",
    first_at: ft.at || "",
    cta: get(sessionStorage, CTA) || "",
    trail: trail.join(" > "),
  };
}

// what a click on this element should be called in the lead record, if it leads to the form or a booking
function label(el: HTMLElement): string | null {
  const a = el.closest("a, button") as HTMLAnchorElement | HTMLButtonElement | null;
  if (!a) return null;
  const href = a.getAttribute("href") || "";
  const toForm = /free-audit/.test(href) || a.hasAttribute("data-offer");
  const toBook = a.hasAttribute("data-book") || /book-call|cal\.com/.test(href);
  if (!toForm && !toBook) return null;
  const where = a.getAttribute("data-book") || a.closest("section[id], header, nav, aside, footer")?.getAttribute("id") || a.closest("nav, header, aside, footer")?.tagName.toLowerCase() || "";
  const text = (a.textContent || "").replace(/\s+/g, " ").trim().slice(0, 40);
  return `${toBook ? "Booking" : "Audit"}: "${text}"${where ? ` (${where})` : ""} on ${location.pathname}`;
}

export function TouchTracker() {
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const utm = UTM.filter((k) => q.get(k)).map((k) => `${k.slice(4)}=${q.get(k)}`).join(" ");
    let ft: Record<string, string> = {};
    try { ft = JSON.parse(get(localStorage, FT) || "{}"); } catch {}
    const fresh = !ft.at || Date.now() - Date.parse(ft.at) > 90 * 864e5;
    if (fresh) {
      let ref = "";
      try { const r = document.referrer && new URL(document.referrer); if (r && r.host !== location.host) ref = r.host; } catch {}
      set(localStorage, FT, JSON.stringify({ landing: location.pathname + location.search, ref: ref || "direct", utm, at: new Date().toISOString() }));
    }
    let trail: string[] = [];
    try { trail = JSON.parse(get(sessionStorage, TRAIL) || "[]"); } catch {}
    if (trail[trail.length - 1] !== location.pathname) trail.push(location.pathname);
    set(sessionStorage, TRAIL, JSON.stringify(trail.slice(-15)));
    // window + capture: the site-wide link handler stops propagation before the document would see the click
    const on = (e: MouseEvent) => { const l = label(e.target as HTMLElement); if (l) set(sessionStorage, CTA, l); };
    window.addEventListener("click", on, true);
    return () => window.removeEventListener("click", on, true);
  }, []);
  return null;
}
