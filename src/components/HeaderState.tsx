"use client";
import { useEffect } from "react";

// Marks the header as scrolled, and on phones hides it while scrolling down (it returns on scroll up).
export function HeaderState() {
  useEffect(() => {
    const h = document.getElementById("site-nav");
    if (!h) return;
    let last = scrollY, raf = 0;
    const update = () => {
      raf = 0;
      const y = scrollY;
      h.dataset.scrolled = String(y > 40);
      if (Math.abs(y - last) > 6) {
        h.dataset.hidden = String(y > last && y > innerHeight * 0.6);
        last = y;
      }
    };
    const on = () => (raf ||= requestAnimationFrame(update));
    update();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return null;
}
