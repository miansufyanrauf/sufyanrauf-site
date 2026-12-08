"use client";

import { useState } from "react";
import { showVideoPlaceholders, videoTestimonials } from "@/content";
import { Folio } from "./Bits";

function Letter({ v, i }: { v: (typeof videoTestimonials)[number]; i: number }) {
  const [on, setOn] = useState(false);
  return (
    <li className="pc w-[68vw] max-w-[300px] shrink-0 snap-start sm:w-auto sm:max-w-none" style={{ "--y": `${100 + i * 50}px`, "--r": `${i % 2 ? 2 : -2}deg` } as React.CSSProperties}>
      <figure className="border-[1.5px] border-ink bg-card p-2.5">
        <div className="relative aspect-[9/16] overflow-hidden bg-ink">
          {on ? (
            <video src={v.src} poster={v.poster} controls autoPlay playsInline className="absolute inset-0 h-full w-full object-cover" />
          ) : (
            <button
              type="button"
              onClick={() => setOn(true)}
              className="group absolute inset-0 grid place-items-center"
              aria-label={`Play video from ${v.name}, ${v.company}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={v.poster} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover grayscale transition duration-500 group-hover:grayscale-0" />
              <span className="relative grid size-16 place-items-center rounded-full bg-red text-paper transition-transform group-hover:scale-110">
                <svg viewBox="0 0 24 24" className="ml-1 size-6" aria-hidden="true"><path d="M6 4l14 8-14 8z" fill="currentColor" /></svg>
              </span>
            </button>
          )}
        </div>
        <figcaption className="px-1 pt-3">
          <p className="serif text-[20px] italic leading-snug">&ldquo;{v.quote}&rdquo;</p>
          <p className="mono mt-2 text-soft">
            {v.name}, {v.company}
            {v.where ? ` · ${v.where}` : ""}
          </p>
        </figcaption>
      </figure>
    </li>
  );
}

function Empty({ i }: { i: number }) {
  return (
    <li className="pc w-[68vw] max-w-[300px] shrink-0 snap-start sm:w-auto sm:max-w-none" style={{ "--y": `${100 + i * 50}px`, "--r": `${i % 2 ? 2 : -2}deg` } as React.CSSProperties}>
      <figure className="border-[1.5px] border-ink bg-card p-2.5">
        <div className="relative grid aspect-[9/16] place-items-center border-2 border-dashed border-rule bg-paper-2">
          <span className="grid size-16 place-items-center rounded-full border-2 border-dashed border-soft text-soft" aria-hidden="true">
            <svg viewBox="0 0 24 24" className="ml-1 size-6"><path d="M6 4l14 8-14 8z" fill="currentColor" /></svg>
          </span>
        </div>
        <figcaption className="mono px-1 pt-3 text-soft">Client video {String(i + 1).padStart(2, "0")} · coming soon</figcaption>
      </figure>
    </li>
  );
}

// Letters to the editor, on video. Real testimonials fill the frames; empty ones show only while showVideoPlaceholders is on.
export function Videos() {
  const empty = showVideoPlaceholders ? Math.max(0, 3 - videoTestimonials.length) : 0;
  if (videoTestimonials.length === 0 && empty === 0) return null;
  return (
    <section id="letters" data-build className="page" aria-labelledby="letters-title">
      <Folio left="Letters" page="17" />
      <h2 id="letters-title" className="pc head head-xl" style={{ "--x": "-140px" } as React.CSSProperties}>
        Letters <span className="serif font-semibold italic normal-case text-red">from clients.</span>
      </h2>
      <ul className="mt-[clamp(24px,4vw,56px)] -mx-[var(--pad)] flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--pad)] pb-3 [scroll-padding-inline:var(--pad)] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3" aria-label="Client videos">
        {videoTestimonials.map((v, i) => (
          <Letter key={v.src} v={v} i={i} />
        ))}
        {Array.from({ length: empty }, (_, k) => (
          <Empty key={k} i={videoTestimonials.length + k} />
        ))}
      </ul>
    </section>
  );
}
