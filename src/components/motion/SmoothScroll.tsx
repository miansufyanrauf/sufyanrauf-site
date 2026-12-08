"use client";
import { useEffect } from "react";
import { getGsap, isFinePointerDesktop, prefersReducedMotion } from "@/lib/motion";

// Lenis smooths wheel scrolling on desktop only. Touch devices keep native scrolling.
export function SmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion() || !isFinePointerDesktop()) return;
    let destroyed = false;
    let cleanup = () => {};
    import("lenis").then(({ default: Lenis }) => {
      if (destroyed) return;
      const { gsap, ScrollTrigger } = getGsap();
      const lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1 });
      lenis.on("scroll", ScrollTrigger.update);
      const raf = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      const onClick = (e: MouseEvent) => {
        const a = (e.target as HTMLElement).closest('a[href^="#"], a[href^="/#"]') as HTMLAnchorElement | null;
        if (!a || e.defaultPrevented || a.hasAttribute("data-book") || location.pathname !== "/" && a.getAttribute("href")!.startsWith("/#")) return;
        const id = a.getAttribute("href")!.split("#")[1];
        const el = id ? document.getElementById(id) : null;
        if (!el) return;
        e.preventDefault();
        lenis.scrollTo(el, { offset: -20, duration: 1.4 });
        history.replaceState(null, "", `#${id}`);
        (el as HTMLElement).focus?.({ preventScroll: true });
      };
      document.addEventListener("click", onClick);
      cleanup = () => {
        document.removeEventListener("click", onClick);
        gsap.ticker.remove(raf);
        lenis.destroy();
      };
    });
    return () => {
      destroyed = true;
      cleanup();
    };
  }, []);
  return null;
}
