"use client";
import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef } from "react";
import { isFinePointerDesktop, prefersReducedMotion } from "@/lib/motion";

type Props = {
  image: StaticImageData;
  alt: string;
  className?: string;
  sizes: string;
  priority?: boolean;
  density?: number; // dots across
  fx?: number; // focal point for cropping, 0 to 1
  fy?: number;
  coarsenOnScroll?: boolean;
};

// A real photo with a halftone dot screen printed over it. The photo keeps the face readable;
// the dots give the print look, grow in on load, and turn maroon under the pointer.
export function Halftone({ image, alt, className = "", sizes, priority, density = 120, fx = 0.5, fy = 0.3, coarsenOnScroll }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = host.current, cv = canvas.current;
    if (!el || !cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const reduce = prefersReducedMotion();
    // Phones, touch screens and reduced motion keep the cheap CSS dot screen instead.
    if (reduce || !isFinePointerDesktop()) return;
    const hover = true;
    const img = new window.Image();
    img.decoding = "async";
    const sm = document.createElement("canvas");
    const sc = sm.getContext("2d", { willReadFrequently: true })!;
    const DPR = Math.min(window.devicePixelRatio || 1, 2);
    let W = 0, H = 0, cols = 0, rows = 0, cell = 0, lum: Float32Array | null = null;
    let born = 0, raf = 0, visible = false, dirty = true, lastK = -1;
    const ptr = { x: -1e4, y: -1e4 };

    const prep = () => {
      W = el.clientWidth; H = el.clientHeight;
      if (!W || !H || !img.naturalWidth) return;
      cv.width = W * DPR; cv.height = H * DPR;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      const d = window.innerWidth < 900 ? density * 0.7 : density;
      cell = Math.max(4, W / d);
      cols = Math.ceil(W / cell); rows = Math.ceil(H / cell);
      sm.width = cols; sm.height = rows;
      const ir = img.naturalWidth / img.naturalHeight, r = cols / rows;
      let sw: number, sh: number, sx: number, sy: number;
      if (ir > r) { sh = img.naturalHeight; sw = sh * r; sx = (img.naturalWidth - sw) * fx; sy = 0; }
      else { sw = img.naturalWidth; sh = sw / r; sx = 0; sy = (img.naturalHeight - sh) * fy; }
      sc.drawImage(img, sx, sy, sw, sh, 0, 0, cols, rows);
      const px = sc.getImageData(0, 0, cols, rows).data;
      lum = new Float32Array(cols * rows);
      for (let i = 0; i < cols * rows; i++) {
        const l = (px[i * 4] * 0.3 + px[i * 4 + 1] * 0.59 + px[i * 4 + 2] * 0.11) / 255;
        lum[i] = Math.pow(1 - l, 1.2);
      }
      dirty = true;
    };

    const draw = (t: number) => {
      raf = requestAnimationFrame(draw);
      if (!lum || !visible) return;
      const grow = reduce ? 1 : Math.min(1, (t - born) / 1400);
      const k = coarsenOnScroll ? Math.round(Math.max(0, -el.getBoundingClientRect().top / window.innerHeight) * 40) / 40 : 0;
      if (!dirty && grow >= 1 && k === lastK) return;
      lastK = k;
      dirty = false;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#121110";
      const red: number[] = [];
      ctx.beginPath();
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const v = lum[y * cols + x];
          const local = Math.min(1, Math.max(0, grow * 1.8 - (x / cols + y / rows) * 0.4));
          let rad = v * cell * 0.5 * local * (1 + k * 0.9);
          const cx = x * cell + cell / 2, cy = y * cell + cell / 2;
          if (hover) {
            const dx = cx - ptr.x, dy = cy - ptr.y, d2 = dx * dx + dy * dy;
            if (d2 < 6400) {
              rad *= 1 + ((6400 - d2) / 6400) * 0.9;
              if (v > 0.3) { red.push(cx, cy, rad); continue; }
            }
          }
          if (rad < 0.35) continue;
          ctx.moveTo(cx + rad, cy);
          ctx.arc(cx, cy, rad, 0, 6.2832);
        }
      }
      ctx.fill();
      if (red.length) {
        ctx.fillStyle = "#7d1426";
        ctx.beginPath();
        for (let j = 0; j < red.length; j += 3) { ctx.moveTo(red[j] + red[j + 2], red[j + 1]); ctx.arc(red[j], red[j + 1], red[j + 2], 0, 6.2832); }
        ctx.fill();
      }
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      dirty = true;
    });
    io.observe(el);
    const ro = new ResizeObserver(prep);
    ro.observe(el);
    const move = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      ptr.x = e.clientX - r.left; ptr.y = e.clientY - r.top; dirty = true;
    };
    const leave = () => { ptr.x = ptr.y = -1e4; dirty = true; };
    if (hover) { el.addEventListener("pointermove", move); el.addEventListener("pointerleave", leave); }
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      img.onload = () => { prep(); el.dataset.live = "true"; born = performance.now(); raf = requestAnimationFrame(draw); };
      img.src = image.src;
    };
    const idle = () => ("requestIdleCallback" in window ? window.requestIdleCallback(start, { timeout: 2000 }) : setTimeout(start, 600));
    if (document.readyState === "complete") idle();
    else window.addEventListener("load", idle, { once: true });
    return () => {
      cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
      el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave);
    };
  }, [image.src, density, fx, fy, coarsenOnScroll]);

  return (
    <div ref={host} className={`group/ht relative overflow-hidden bg-paper ${className}`}>
      <Image
        src={image}
        alt={alt}
        fill
        sizes={sizes}
        {...(priority ? { preload: true, loading: "eager" as const, fetchPriority: "high" as const } : {})}
        quality={70}
        className="object-cover mix-blend-multiply transition-opacity duration-700 group-data-[live=true]/ht:opacity-[.42]"
        style={{ objectPosition: `${fx * 100}% ${fy * 100}%` }}
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgba(18,17,16,.5)_0.9px,transparent_1.4px)] bg-[length:4px_4px] mix-blend-multiply transition-opacity duration-700 group-data-[live=true]/ht:opacity-0" aria-hidden="true" />
      <canvas ref={canvas} className="absolute inset-0 h-full w-full" aria-hidden="true" />
    </div>
  );
}
