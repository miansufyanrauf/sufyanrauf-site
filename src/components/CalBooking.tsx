"use client";

import { useEffect } from "react";
import { site } from "@/content";
import { track } from "@/lib/track";

// Cal.com booking. The embed script is heavy, so it loads only when it is needed:
// on the first interaction with the page, or when the inline calendar comes near the screen.
// Every link marked data-book then opens the booking popup. If the script cannot load,
// the click opens the Cal.com page itself instead.

const SRC = "https://app.cal.com/embed/embed.js";
const { link, url, namespace } = site.cal;
const light = { layout: "month_view", theme: "light" };
// The new design (/preview) is dark with one amber accent: the calendar follows it.
const dark = { layout: "month_view", theme: "dark" };
const darkVars = {
  "cal-brand": "#ff9f2e",
  "cal-brand-emphasis": "#ffb55c",
  "cal-brand-text": "#0a0a0a",
  "cal-bg": "#0f0f11",
  "cal-bg-muted": "#151518",
  "cal-bg-subtle": "#1a1a1e",
  "cal-bg-emphasis": "#26262b",
  "cal-border": "#2a2a30",
  "cal-border-default": "#2a2a30",
  "cal-border-subtle": "#1f1f24",
  "cal-border-booker": "#1f1f24",
  "cal-border-emphasis": "#3a3a40",
  "cal-text": "#e8e8ea",
  "cal-text-emphasis": "#ffffff",
  "cal-text-subtle": "#a6a7ab",
  "cal-text-muted": "#7d7e83",
};
const isDark = () => !!document.querySelector(".x");
const cfg = () => (isDark() ? dark : light);

type CalApi = ((...args: unknown[]) => void) & { q?: unknown[] };
type CalFn = CalApi & { loaded?: boolean; ns: Record<string, CalApi>; q: unknown[] };
declare global {
  interface Window {
    Cal?: CalFn;
  }
}

let state: "idle" | "loading" | "ready" | "failed" = "idle";
let waiting: Promise<void> | null = null;

// Cal.com's standard queue stub: calls made before the script loads are queued and replayed.
function stub() {
  const w = window;
  const push = (api: { q?: unknown[] }, args: unknown) => (api.q = api.q || []).push(args);
  const cal = function (...args: unknown[]) {
    const c = w.Cal!;
    if (!c.loaded) {
      c.ns = {};
      c.q = c.q || [];
      const s = document.createElement("script");
      s.src = SRC;
      s.async = true;
      document.head.appendChild(s);
      c.loaded = true;
    }
    if (args[0] === "init") {
      const ns = args[1];
      if (typeof ns === "string") {
        const api = function (...a: unknown[]) {
          push(api, a);
        } as CalApi;
        c.ns[ns] = c.ns[ns] || api;
        push(c.ns[ns], args);
        push(c, ["initNamespace", ns]);
      } else push(c, args);
      return;
    }
    push(c, args);
  } as CalFn;
  w.Cal = w.Cal || cal;
}

function load(): Promise<void> {
  if (waiting) return waiting;
  state = "loading";
  stub();
  window.Cal!("init", namespace, { origin: "https://app.cal.com" });
  // Booking finished inside the Cal.com popup or inline calendar. Cal.com has sent both the
  // older and the V2 event name, so listen to both and count each booking once.
  let lastBooking = 0;
  const booked = () => {
    if (Date.now() - lastBooking < 5000) return;
    lastBooking = Date.now();
    track("cal_booking", { cal_link: link });
  };
  ["bookingSuccessfulV2", "bookingSuccessful"].forEach((action) =>
    window.Cal!.ns[namespace]("on", { action, callback: booked }),
  );
  const script = document.querySelector<HTMLScriptElement>(`script[src="${SRC}"]`);
  waiting = new Promise((resolve) => {
    const done = (ok: boolean) => {
      state = ok ? "ready" : "failed";
      resolve();
    };
    if (!script) return done(false);
    script.addEventListener("load", () => done(true), { once: true });
    script.addEventListener("error", () => done(false), { once: true });
    setTimeout(() => state === "loading" && done(false), 8000);
  });
  return waiting;
}

function ui() {
  window.Cal?.ns[namespace]?.("ui", {
    ...cfg(),
    hideEventTypeDetails: false,
    cssVarsPerTheme: { light: { "cal-brand": "#7d1426" }, dark: darkVars },
  });
}

function openModal() {
  window.Cal?.ns[namespace]?.("modal", { calLink: link, config: cfg() });
  ui();
}

export function CalBooking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.("[data-book]");
      if (!el || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      track("book_call_click", { button_location: el.getAttribute("data-book") || "unknown", page_path: location.pathname });
      if (state === "failed") return void window.open(url, "_blank", "noopener");
      // After an async wait a new tab would be popup-blocked, so fall back in the same tab.
      load().then(() => (state === "ready" ? openModal() : location.assign(url)));
    };
    document.addEventListener("click", onClick);

    // Warm up on the first sign of a real visitor (Lighthouse never interacts, so it stays fast).
    const warm = () => {
      load();
      evs.forEach((ev) => removeEventListener(ev, warm));
    };
    const evs = ["pointerdown", "keydown", "touchstart", "scroll"];
    evs.forEach((ev) => addEventListener(ev, warm, { passive: true, once: true }));

    // Inline calendar in the contact section.
    const box = document.getElementById("cal-inline");
    let io: IntersectionObserver | undefined;
    if (box) {
      io = new IntersectionObserver(
        (entries) => {
          if (!entries.some((en) => en.isIntersecting)) return;
          io?.disconnect();
          load();
          window.Cal!.ns[namespace]("inline", { elementOrSelector: "#cal-inline", calLink: link, config: cfg() });
          ui();
          load().then(() => state === "ready" && box.setAttribute("data-live", ""));
        },
        { rootMargin: "2000px 0px" },
      );
      io.observe(box);
    }

    return () => {
      document.removeEventListener("click", onClick);
      evs.forEach((ev) => removeEventListener(ev, warm));
      io?.disconnect();
    };
  }, []);
  return null;
}
