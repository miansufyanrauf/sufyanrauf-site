"use client";
import { useEffect, useRef } from "react";

// The magazine name, sized so it fills the page width exactly.
export function Masthead({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      el.style.fontSize = "100px";
      const range = document.createRange();
      range.selectNodeContents(el.lastChild as Node); // the visible text node
      const w = range.getBoundingClientRect().width;
      const box = el.parentElement!.clientWidth;
      if (w) el.style.fontSize = `${(100 * box) / w * 0.99}px`;
    };
    fit();
    document.fonts?.ready.then(fit);
    const ro = new ResizeObserver(fit);
    ro.observe(el.parentElement!);
    return () => ro.disconnect();
  }, []);
  return (
    <span ref={ref} className="mast relative z-[2] block">
      <span className="mast-reg" aria-hidden="true" data-text={text} />
      {text}
    </span>
  );
}
