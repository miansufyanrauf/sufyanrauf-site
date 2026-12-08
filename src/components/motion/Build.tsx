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
    let raf = 0;
    const update = () => {
      raf = 0;
      const H = window.innerHeight;
      for (const el of builds) {
        const top = el.getBoundingClientRect().top;
        const p = Math.min(1, Math.max(0, 1 - top / (H * 0.9)));
        el.style.setProperty("--p", reduce ? "1" : (1 - Math.pow(1 - p, 3)).toFixed(3));
      }
      if (comic) {
        const r = comic.getBoundingClientRect();
        const cp = wide.matches ? (-r.top + H * 0.35) / (r.height - H * 0.6) : (H * 0.8 - r.top) / r.height * 1.4;
        panels.forEach((pn, i) => (pn.dataset.on = String(reduce || cp > i / 6.5)));
      }
      if (header) header.dataset.hidden = String(!!cover && window.scrollY < H * 0.6);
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
