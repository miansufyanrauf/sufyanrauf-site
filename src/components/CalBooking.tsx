"use client";

import { useEffect } from "react";
import { site } from "@/content";
import { track } from "@/lib/track";

// Cal.com booking.
// - Every link marked data-book opens the Cal.com popup (modal). Its href is the Cal.com page
//   itself, so a click before the page has hydrated still reaches the calendar, in a new tab.
// - The inline calendar in #cal-inline loads when it comes near the screen.
// - Some networks get a Cloudflare check from Cal.com and the browser then blocks embed.js.
//   Six seconds after the embed starts loading it is checked: if the real script never ran,
//   the inline box shows a "Pick a time on Cal.com" block and the buttons open Cal.com in a new
//   tab instead of an empty popup.

const SRC = "https://app.cal.com/embed/embed.js";
const CHECK_MS = 6000;
const { link, url, namespace } = site.cal;
const light = { layout: "month_view", theme: "light" };
// The site is dark with one amber accent: the calendar follows it.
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
type CalFn = CalApi & { loaded?: boolean; version?: string; ns: Record<string, CalApi>; q: unknown[] };
declare global {
  interface Window {
    Cal?: CalFn;
  }
}

let state: "idle" | "loading" | "ready" | "failed" = "idle";
let waiting: Promise<void> | null = null;
let inlineReady = false;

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

// The stub keeps a .q queue even after the real script runs, so .q alone can't tell them apart.
// The real embed.js sets Cal.version; the stub never does.
const realCal = () => !!window.Cal?.version;
const inlineBox = () => document.getElementById("cal-inline");
const calFrame = (el: Element | null) => !!el?.querySelector("iframe");

function showInlineFallback() {
  const box = inlineBox();
  if (box && !inlineReady) box.setAttribute("data-failed", "");
}

function fail() {
  if (state === "failed") return;
  state = "failed";
  showInlineFallback();
}

function load(): Promise<void> {
  if (waiting) return waiting;
  state = "loading";
  stub();
  window.Cal!("init", namespace, { origin: "https://app.cal.com" });
  const api = window.Cal!.ns[namespace];
  // Booking finished in the popup or the inline calendar. Cal.com has sent both the older and
  // the V2 event name, so listen to both and count each booking once.
  let lastBooking = 0;
  const booked = () => {
    if (Date.now() - lastBooking < 5000) return;
    lastBooking = Date.now();
    track("book_call_completed", { cal_link: link, page_path: location.pathname });
  };
  ["bookingSuccessfulV2", "bookingSuccessful"].forEach((action) => api("on", { action, callback: booked }));
  // The booking page inside an iframe has rendered: the calendar really works on this network.
  api("on", {
    action: "linkReady",
    callback: () => {
      state = "ready";
      const box = inlineBox();
      if (box && calFrame(box)) {
        inlineReady = true;
        box.removeAttribute("data-failed");
        box.setAttribute("data-live", "");
      }
    },
  });
  const script = document.querySelector<HTMLScriptElement>(`script[src="${SRC}"]`);
  waiting = new Promise((resolve) => {
    const settle = () => {
      if (state === "loading") (realCal() ? (state = "ready") : fail());
      resolve();
    };
    if (!script) return fail(), resolve();
    script.addEventListener("load", () => realCal() && settle(), { once: true });
    script.addEventListener("error", () => (fail(), resolve()), { once: true });
    setTimeout(settle, CHECK_MS);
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

// Our own small popup with the Cal.com link, for when the embed failed and a new tab could not
// be opened straight from the click (browsers block window.open after a wait).
function fallbackDialog() {
  let d = document.getElementById("cal-fallback-dialog") as HTMLDialogElement | null;
  if (!d) {
    d = document.createElement("dialog");
    d.id = "cal-fallback-dialog";
    d.className = "cal-dialog";
    d.setAttribute("aria-labelledby", "cal-dialog-h");
    d.innerHTML =
      `<button type="button" class="cal-dialog-x" aria-label="Close">×</button>` +
      `<div class="cal-failed"><h2 id="cal-dialog-h">Pick a time on Cal.com</h2>` +
      `<a class="cal-open" href="${url}" target="_blank" rel="noopener">Open the booking calendar</a>` +
      `<p>or email <a href="mailto:${site.email}">${site.email}</a></p></div>`;
    const dd = d;
    dd.addEventListener("click", (e) => {
      const t = e.target as Element;
      if (t === dd || t.closest(".cal-dialog-x") || t.closest(".cal-open")) dd.close();
    });
    document.body.appendChild(dd);
  }
  if (!d.open) d.showModal();
}

export function CalBooking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.("[data-book]");
      if (!el || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      track("book_call_click", { button_location: el.getAttribute("data-book") || "unknown", page_path: location.pathname });
      if (state === "failed") {
        // Still inside the click, so the new tab is allowed.
        if (!window.open(url, "_blank", "noopener")) fallbackDialog();
        return;
      }
      if (state === "ready") return openModal();
      el.setAttribute("aria-busy", "true");
      load().then(() => {
        el.removeAttribute("aria-busy");
        if (state === "ready") openModal();
        else fallbackDialog();
      });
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
    const box = inlineBox();
    let io: IntersectionObserver | undefined;
    let check: ReturnType<typeof setTimeout> | undefined;
    let late: ReturnType<typeof setTimeout> | undefined;
    if (box) {
      io = new IntersectionObserver(
        (entries) => {
          if (!entries.some((en) => en.isIntersecting)) return;
          io?.disconnect();
          load();
          window.Cal!.ns[namespace]("inline", { elementOrSelector: "#cal-inline", calLink: link, config: cfg() });
          ui();
          // Failed if the real script never ran or no Cal.com iframe was made.
          check = setTimeout(() => {
            if (!realCal() || !calFrame(box)) showInlineFallback();
          }, CHECK_MS);
          // The iframe itself can be blocked too: if the booking page never renders, offer the link.
          late = setTimeout(() => !inlineReady && showInlineFallback(), CHECK_MS * 2.5);
        },
        { rootMargin: "2000px 0px" },
      );
      io.observe(box);
    }

    return () => {
      document.removeEventListener("click", onClick);
      evs.forEach((ev) => removeEventListener(ev, warm));
      io?.disconnect();
      clearTimeout(check);
      clearTimeout(late);
    };
  }, []);
  return null;
}
