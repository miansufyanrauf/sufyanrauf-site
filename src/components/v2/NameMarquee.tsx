"use client";
import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";

// The name runs sideways forever. Scrolling down pushes it one way, scrolling up the other,
// and faster scrolling speeds it up for a moment.
export function NameMarquee({ text }: { text: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    let x = 0, dir = -1, boost = 0, lastY = scrollY, raf = 0, visible = true;
    const half = () => el.scrollWidth / 2;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);
    const loop = () => {
      const y = scrollY, dy = y - lastY;
      lastY = y;
      if (dy) dir = dy > 0 ? -1 : 1;
      boost = boost * 0.92 + Math.min(Math.abs(dy), 60) * 0.08;
      if (visible) {
        x += dir * (0.6 + boost * 0.5);
        const w = half();
        if (x <= -w) x += w;
        if (x > 0) x -= w;
        el.style.transform = `translate3d(${x}px,0,0)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);
  return (
    <div ref={ref} className="marquee" aria-hidden="true">
      {[0, 1, 2, 3].map((k) => (
        <span key={k}>{text} <span className="text-cobalt-2">—</span></span>
      ))}
    </div>
  );
}
