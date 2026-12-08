"use client";
import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";

const text =
  "I don't just run your ads. I build everything between the click and the booked job, and I check every link in that chain until nothing leaks.";

// Words light up one by one as the block scrolls through the screen.
export function Statement() {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const words = Array.from(el.querySelectorAll<HTMLElement>("span"));
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect(), H = innerHeight;
      const p = Math.min(1, Math.max(0, (H * 0.85 - r.top) / (r.height + H * 0.35)));
      const lit = p * words.length;
      words.forEach((w, i) => (w.style.opacity = String(Math.min(1, Math.max(0.28, lit - i + 0.28)))));
    };
    const onScroll = () => (raf ||= requestAnimationFrame(update));
    update();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);
  return (
    <section aria-label="What I do, in one sentence" className="wrap py-[clamp(90px,14vw,220px)]">
      <p ref={ref} className="max-w-[22ch] text-[clamp(34px,5vw,84px)] font-semibold leading-[1.04] tracking-[-0.035em]">
        {text.split(" ").map((w, i) => (
          <span key={i} className="transition-opacity duration-200">{w} </span>
        ))}
      </p>
    </section>
  );
}
