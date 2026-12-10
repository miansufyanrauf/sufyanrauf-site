"use client";

import { useEffect, useState } from "react";

// Analytics consent and Microsoft Clarity (+ the Meta pixel when NEXT_PUBLIC_META_PIXEL_ID is set).
// - Visitors whose device is set to a European time zone (EU, EEA, UK, Switzerland) see a small banner;
//   Clarity and the pixel wait for "Accept". Google Analytics runs in Consent Mode (see Analytics.tsx),
//   which applies Google's own location rules on top of this.
// - Everyone else gets no banner. Clarity still waits for the first scroll/tap or 8 seconds, so it never
//   competes with the first paint. Anyone can change their choice later from /privacy ("Cookie settings").
// The snippet lives in the bundle, not an inline <Script id="clarity">: an element id becomes a window
// property, and window.clarity would then be that element instead of the queue function.
const CLARITY_ID = "zqj62wo3zb";
const KEY = "sr-consent";

type Fn = ((...a: unknown[]) => void) & { q?: unknown[] };
type W = Window & { clarity?: Fn; gtag?: (...a: unknown[]) => void; fbq?: Fn };

export const inEurope = () => {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    return tz.startsWith("Europe/") || tz === "Atlantic/Reykjavik" || tz === "Atlantic/Canary" || tz === "Atlantic/Madeira" || tz === "Atlantic/Azores";
  } catch {
    return false;
  }
};
const read = () => {
  try { return localStorage.getItem(KEY); } catch { return null; }
};

function loadClarity(consented: boolean) {
  const w = window as W;
  if (document.querySelector('script[src*="clarity.ms/tag/"]')) return;
  if (typeof w.clarity !== "function") {
    const q = function (...a: unknown[]) { (q.q = q.q || []).push(a); } as Fn;
    w.clarity = q;
  }
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.clarity.ms/tag/${CLARITY_ID}`;
  document.head.appendChild(s);
  if (consented) w.clarity!("consentv2", { ad_Storage: "granted", analytics_Storage: "granted" });
}

function loadPixel() {
  const id = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  const w = window as W & { _fbq?: unknown };
  if (!id || w.fbq) return;
  // Meta's standard base code: a queue until fbevents.js arrives
  type Q = Fn & { callMethod?: (...a: unknown[]) => void; queue: unknown[]; push: unknown; loaded: boolean; version: string };
  const n = function (...a: unknown[]) { if (n.callMethod) n.callMethod(...a); else n.queue.push(a); } as Q;
  n.push = n; n.loaded = true; n.version = "2.0"; n.queue = [];
  w.fbq = n; w._fbq = n;
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(s);
  n("init", id);
  n("track", "PageView");
}

function startTracking(consented: boolean) {
  let done = false;
  const go = () => {
    if (done) return;
    done = true;
    loadClarity(consented);
    loadPixel();
  };
  if (consented) { go(); return; }
  ["scroll", "pointerdown", "keydown", "touchstart"].forEach((e) => addEventListener(e, go, { once: true, passive: true }));
  setTimeout(go, 8000);
}

export function setConsent(v: "granted" | "denied") {
  try { localStorage.setItem(KEY, v); } catch {}
  const w = window as W;
  w.gtag?.("consent", "update", { analytics_storage: v, ad_storage: v, ad_user_data: v, ad_personalization: v });
  if (v === "granted") startTracking(true);
  else if (typeof w.clarity === "function") w.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "denied" });
}

export function ClarityInit() {
  const [ask, setAsk] = useState(false);
  useEffect(() => {
    const c = read();
    const eu = inEurope();
    if (c === "granted") startTracking(true);
    else if (c === "denied") { /* nothing loads */ }
    else if (eu) setAsk(true);
    else startTracking(false);
    const open = () => setAsk(true);
    addEventListener("sr-consent-open", open);
    return () => removeEventListener("sr-consent-open", open);
  }, []);
  if (!ask) return null;
  const pick = (v: "granted" | "denied") => { setConsent(v); setAsk(false); };
  return (
    <div className="x-consent" role="dialog" aria-label="Cookie choice" aria-live="polite">
      <p>I use analytics cookies to see which pages help and which don&apos;t. Nothing is sold. <a href="/privacy">Privacy policy</a></p>
      <div>
        <button type="button" onClick={() => pick("denied")}>Decline</button>
        <button type="button" className="is-yes" onClick={() => pick("granted")}>Accept</button>
      </div>
    </div>
  );
}

/* "Cookie settings" button for /privacy */
export function ConsentButton() {
  return (
    <button type="button" className="x-consent-btn" onClick={() => dispatchEvent(new Event("sr-consent-open"))}>
      Cookie settings
    </button>
  );
}
