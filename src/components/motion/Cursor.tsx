"use client";
import { useEffect, useRef } from "react";
import { isFinePointerDesktop, prefersReducedMotion } from "@/lib/motion";

// A dot that follows the pointer with a slight lag. Grows over links, shows "View" over [data-cursor="view"].
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !isFinePointerDesktop()) return;
    let x = -100, y = -100, cx = -100, cy = -100, raf = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const t = (e.target as HTMLElement).closest<HTMLElement>("a, button, [data-cursor], input, summary, label");
      const mode = t?.dataset.cursor ?? (t ? "link" : "");
      if (el.dataset.mode !== mode) {
        el.dataset.mode = mode;
        el.textContent = mode === "view" ? "View" : "";
      }
    };
    const loop = () => {
      cx += (x - cx) * 0.2;
      cy += (y - cy) * 0.2;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    const hide = () => (el.style.opacity = "0");
    const show = () => (el.style.opacity = "1");
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    document.documentElement.addEventListener("pointerenter", show);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", hide);
      document.documentElement.removeEventListener("pointerenter", show);
    };
  }, []);
  return <div ref={ref} className="cursor" aria-hidden="true" />;
}
