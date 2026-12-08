"use client";
import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import { getGsap } from "@/lib/gsap";

type Props = {
  lines: string[];
  as?: "h2" | "h3" | "p";
  className?: string;
  id?: string;
};

// Heading whose lines rise from a mask when scrolled into view. Text is in the HTML from the start.
export function Reveal({ lines, as: Tag = "h2", className = "", id }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const { gsap } = getGsap();
    const inner = el.querySelectorAll<HTMLElement>(".reveal-line > span");
    const ctx = gsap.context(() => {
      gsap.from(inner, {
        yPercent: 110,
        duration: 1.1,
        ease: "expo.out",
        stagger: 0.08,
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      });
    });
    return () => ctx.revert();
  }, []);
  return (
    <Tag ref={ref as React.Ref<HTMLHeadingElement>} className={className} id={id} aria-label={lines.join(" ")}>
      {lines.map((l, i) => (
        <span key={i} className="reveal-line" aria-hidden="true">
          <span>{l}</span>
        </span>
      ))}
    </Tag>
  );
}
