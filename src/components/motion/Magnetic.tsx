"use client";
import { useEffect, useRef } from "react";
import { isFinePointerDesktop, prefersReducedMotion } from "@/lib/motion";

// Pulls its child toward the pointer when hovered (desktop only).
export function Magnetic({ children, strength = 0.35 }: { children: React.ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !isFinePointerDesktop()) return;
    const target = el.firstElementChild as HTMLElement | null;
    if (!target) return;
    target.style.transition = "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)";
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      target.style.transform = `translate3d(${dx * strength}px, ${dy * strength}px, 0)`;
    };
    const leave = () => (target.style.transform = "");
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [strength]);
  return (
    <span ref={ref} className="inline-block p-3 -m-3">
      {children}
    </span>
  );
}
