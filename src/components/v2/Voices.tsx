"use client";

import { useState } from "react";
import { showVideoPlaceholders, videoTestimonials } from "@/content";

type V = (typeof videoTestimonials)[number];

function Clip({ v }: { v: V }) {
  const [on, setOn] = useState(false);
  return (
    <figure>
      <div className="relative aspect-[9/16] overflow-hidden rounded-[18px] bg-night-2">
        {on ? (
          <video src={v.src} poster={v.poster} controls autoPlay playsInline className="absolute inset-0 h-full w-full object-cover" />
        ) : (
          <button type="button" onClick={() => setOn(true)} className="group absolute inset-0 grid place-items-center" aria-label={`Play video from ${v.name}, ${v.company}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={v.poster} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
            <span className="relative grid size-16 place-items-center rounded-full bg-cobalt text-white transition-transform group-hover:scale-110">
              <svg viewBox="0 0 24 24" className="ml-1 size-6" aria-hidden="true"><path d="M6 4l14 8-14 8z" fill="currentColor" /></svg>
            </span>
          </button>
        )}
      </div>
      <figcaption className="pt-4">
        <p className="text-[18px] leading-snug">&ldquo;{v.quote}&rdquo;</p>
        <p className="mt-2 text-[14px] text-dim">{v.name}, {v.company}{v.where ? ` · ${v.where}` : ""}</p>
      </figcaption>
    </figure>
  );
}

function Empty({ n }: { n: number }) {
  return (
    <div className="grid aspect-[9/16] place-items-center rounded-[18px] border border-dashed border-[#2c3240] text-center">
      <span className="px-6">
        <span className="mx-auto grid size-14 place-items-center rounded-full border border-[#2c3240] text-dim" aria-hidden="true">
          <svg viewBox="0 0 24 24" className="ml-0.5 size-5"><path d="M6 4l14 8-14 8z" fill="currentColor" /></svg>
        </span>
        <span className="mt-4 block text-[14px] text-dim">Client video {n} · coming soon</span>
      </span>
    </div>
  );
}

// Client video testimonials. Only real clients in their own words; empty frames until then.
export function Voices() {
  const vids = videoTestimonials;
  if (!vids.length && !showVideoPlaceholders) return null;
  const slots = Math.max(3, vids.length);
  return (
    <section id="voices" className="relative border-t border-line py-[clamp(90px,12vw,180px)]" aria-labelledby="voices-title">
      <div className="wrap">
        <p className="eyebrow fade">Clients</p>
        <h2 id="voices-title" className="h2 fade mt-5">In their <span className="em">own words.</span></h2>
      </div>
      <ul className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--pad)] [scrollbar-width:none] md:grid md:grid-cols-3 md:overflow-visible">
        {Array.from({ length: slots }, (_, i) => (
          <li key={i} className="fade w-[68vw] max-w-[320px] flex-none snap-start md:w-auto md:max-w-none" style={{ "--d": `${i * 90}ms` } as React.CSSProperties}>
            {vids[i] ? <Clip v={vids[i]} /> : <Empty n={i + 1} />}
          </li>
        ))}
      </ul>
    </section>
  );
}
