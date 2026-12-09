"use client";

import { useEffect } from "react";

// Microsoft Clarity. It starts once the page has loaded and gone idle, so it never competes
// with the first paint. It lives in the JS bundle rather than an inline <Script>, so the page
// carries exactly one copy of the snippet, and it never sits in an element with id="clarity"
// (an element id becomes a window property, so window.clarity would be that element and the
// snippet would never create its queue function).
const CLARITY_ID = "zqj62wo3zb";

type W = Window & { clarity?: ((...a: unknown[]) => void) & { q?: unknown[] } };

export function ClarityInit() {
  useEffect(() => {
    const w = window as W;
    if (document.querySelector('script[src*="clarity.ms/tag/"]')) return;
    const start = () => {
      if (typeof w.clarity !== "function") {
        const q = function (...a: unknown[]) {
          (q.q = q.q || []).push(a);
        } as ((...a: unknown[]) => void) & { q?: unknown[] };
        w.clarity = q;
      }
      const s = document.createElement("script");
      s.async = true;
      s.src = `https://www.clarity.ms/tag/${CLARITY_ID}`;
      document.head.appendChild(s);
    };
    const idle = () => ("requestIdleCallback" in w ? w.requestIdleCallback(start, { timeout: 4000 }) : setTimeout(start, 1500));
    if (document.readyState === "complete") idle();
    else addEventListener("load", idle, { once: true });
  }, []);
  return null;
}
