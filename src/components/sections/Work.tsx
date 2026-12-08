"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { projects } from "@/content";
import { Reveal } from "../motion/Reveal";
import { FlowDiagram } from "../FlowDiagram";
import { isFinePointerDesktop, prefersReducedMotion } from "@/lib/motion";

const featured = projects[0];
const rest = projects.slice(1);

export function Work() {
  const list = useRef<HTMLUListElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<number | null>(null);

  // A preview card that trails the cursor over the project list (desktop only).
  useEffect(() => {
    const ul = list.current, c = card.current;
    if (!ul || !c || !isFinePointerDesktop()) return;
    const still = prefersReducedMotion();
    let x = 0, y = 0, tx = 0, ty = 0, raf = 0;
    const loop = () => {
      x += (tx - x) * (still ? 1 : 0.14);
      y += (ty - y) * (still ? 1 : 0.14);
      c.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) rotate(${still ? 0 : (tx - x) * 0.03}deg)`;
      raf = requestAnimationFrame(loop);
    };
    const move = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };
    ul.addEventListener("pointermove", move);
    raf = requestAnimationFrame(loop);
    return () => {
      ul.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  const p = hover === null ? null : rest[hover];

  return (
    <section id="work" aria-labelledby="work-title" className="relative py-[clamp(90px,14vw,200px)]">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal lines={["Selected work"]} className="display h2 text-white" id="work-title" />
          <p className="max-w-[34ch] text-[15px] text-dim">Real projects for real businesses. Numbers are only shown where they were measured.</p>
        </div>

        {/* Featured: Monash */}
        <article className="mt-[clamp(48px,7vw,96px)] grid gap-10 rounded-[28px] border border-rule bg-night-2 p-[clamp(22px,4vw,56px)] lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-lamp">
              Case study · {featured.sector}, {featured.where}
            </p>
            <h3 className="display mt-4 text-[clamp(44px,6vw,92px)] text-white">{featured.name}</h3>
            <p className="lede mt-5 text-mist">{featured.problem}</p>
            {featured.result && (
              <p className="mt-8 flex items-baseline gap-4">
                <span className="text-[clamp(64px,8vw,128px)] font-extrabold leading-none text-lamp [font-stretch:125%]">{featured.result.big}</span>
                <span className="max-w-[16ch] text-[17px] leading-snug text-white">{featured.result.small}</span>
              </p>
            )}
            <Link href={`/work/${featured.slug}`} className="btn btn-line mt-8" data-cursor="view">
              Read the case study <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="flex flex-col justify-center gap-8 border-t border-rule pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            {featured.before && <FlowDiagram flow={featured.before} label="Before" accent="#ff5a5a" />}
            <FlowDiagram flow={featured.after} label="After" accent={featured.accent} />
          </div>
        </article>

        {/* Index */}
        <ul ref={list} className="work-list mt-[clamp(40px,6vw,80px)] border-t border-rule" onPointerLeave={() => setHover(null)}>
          {rest.map((proj, i) => (
            <li key={proj.slug} className="border-b border-rule">
              <Link
                href={`/work/${proj.slug}`}
                data-cursor="view"
                onPointerEnter={() => setHover(i)}
                onFocus={() => setHover(null)}
                className="work-row group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-2 py-[clamp(22px,3vw,36px)] md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_auto]"
              >
                <span className="display text-[clamp(30px,4.4vw,64px)] text-white transition-colors duration-300" style={{ color: hover === i ? proj.accent : undefined }}>
                  {proj.name}
                </span>
                <span className="col-span-2 row-start-2 text-[15px] leading-snug text-dim md:col-span-1 md:row-start-auto">
                  {[proj.sector, proj.where, proj.graydots ? "Graydots project" : null].filter(Boolean).join(" · ") || proj.tags.slice(0, 2).join(" · ")}
                  {proj.result && <span className="block font-semibold text-mist">{proj.result.big} {proj.result.small}</span>}
                </span>
                <span aria-hidden="true" className="text-[28px] text-dim transition-transform duration-500 group-hover:translate-x-1 group-hover:text-white">→</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[14px] text-dim">
          Graydots projects were delivered as part of the Graydots team and are shown with their permission.
        </p>
      </div>

      {/* Cursor preview */}
      <div
        ref={card}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-40 hidden w-[340px] rounded-2xl p-6 shadow-2xl transition-[opacity,scale] duration-300 min-[900px]:block"
        style={{ opacity: p ? 1 : 0, scale: p ? "1" : "0.85", background: p?.accent ?? "#FFB238" }}
      >
        {p && (
          <>
            <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-night/70">{p.tags.slice(0, 3).join(" · ")}</p>
            <p className="mt-3 text-[17px] font-semibold leading-snug text-night">{p.summary}</p>
            <ol className="mt-4 flex flex-wrap gap-1.5">
              {p.after.map((s) => (
                <li key={s.label} className="rounded-full bg-night/90 px-2.5 py-1 text-[12px] font-semibold text-white">{s.label}</li>
              ))}
            </ol>
          </>
        )}
      </div>
    </section>
  );
}
