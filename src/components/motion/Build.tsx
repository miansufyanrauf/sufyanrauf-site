"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { prefersReducedMotion } from "@/lib/motion";

// One scroll listener for the whole site:
// - [data-build] pages get --p (0 to 1) as they slide into view, which the .pc pieces use to assemble
// - [data-comic] panels pop in one by one
// - the header pill hides while the cover is on screen
export function Build() {
  const path = usePathname();
  useEffect(() => {
    const reduce = prefersReducedMotion();
    const builds = [...document.querySelectorAll<HTMLElement>("[data-build]")];
    const comic = document.querySelector<HTMLElement>("[data-comic]");
    const panels = comic ? [...comic.querySelectorAll<HTMLElement>(".pan")] : [];
    const cover = document.querySelector<HTMLElement>("[data-cover]");
    const header = document.getElementById("site-nav");
    const wide = window.matchMedia("(min-width: 900px)");
    if (comic) comic.dataset.armed = "";
    let raf = 0;
    let lastY = window.scrollY;
    const update = () => {
      raf = 0;
      const H = window.innerHeight;
      // Phones: pages are taller than the screen, so pieces stay put and only the comic panels animate.
      const still = reduce || !wide.matches;
      for (const el of builds) {
        const top = el.getBoundingClientRect().top;
        const p = Math.min(1, Math.max(0, 1 - top / (H * 0.9)));
        el.style.setProperty("--p", still ? "1" : (1 - Math.pow(1 - p, 3)).toFixed(3));
      }
      if (comic) {
        const r = comic.getBoundingClientRect();
        const cp = (-r.top + H * 0.35) / (r.height - H * 0.6);
        panels.forEach((pn, i) => {
          const on = reduce || (wide.matches ? cp > i / 6.5 : pn.getBoundingClientRect().top < H * 0.88);
          if (on || wide.matches) pn.dataset.on = String(on); // on phones a panel stays once shown
        });
      }
      if (header) {
        const y = window.scrollY;
        const down = y > lastY + 4, up = y < lastY - 4;
        if (cover && y < H * 0.6) header.dataset.hidden = "true";
        else if (down && y > H) header.dataset.hidden = "true";
        else if (up || y <= H) header.dataset.hidden = "false";
        if (down || up) lastY = y;
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [path]);
  return null;
}
