import type { Metadata } from "next";
// @ts-expect-error plain JS art module
import { scene, head, handPose } from "@/components/operator/art.mjs";

export const metadata: Metadata = {
  title: "Character sheet (lab)",
  robots: { index: false, follow: false },
};

const Svg = ({ html, label }: { html: string; label: string }) => (
  <figure className="rounded-[16px] border border-line bg-[#0d1534] p-3">
    <div className="aspect-square" dangerouslySetInnerHTML={{ __html: html }} />
    <figcaption className="mt-2 text-center text-[14px] text-dim">{label}</figcaption>
  </figure>
);

export default function CharacterSheet() {
  const mouths = ["neutral", "smile", "o"] as const;
  const hands = ["open", "point", "grab"] as const;
  return (
    <main id="main" className="wrap py-[120px]">
      <h1 className="text-[32px] font-semibold tracking-[-0.02em]">The Operator: character sheet</h1>
      <p className="mt-2 text-dim">Phase 1. Idle at the desk, the three mouth shapes and the three hand poses. All inline SVG, no images.</p>
      <div className="mt-8 overflow-hidden rounded-[18px] border border-line" dangerouslySetInnerHTML={{ __html: scene() }} />
      <h2 className="mt-12 text-[20px] font-semibold">Mouths</h2>
      <div className="mt-4 grid grid-cols-3 gap-4">
        {mouths.map((m) => (
          <Svg key={m} label={m === "o" ? "\"o\"" : m} html={`<svg viewBox="-110 -150 220 270" width="100%" height="100%">${head(m)}</svg>`} />
        ))}
      </div>
      <h2 className="mt-12 text-[20px] font-semibold">Hands</h2>
      <div className="mt-4 grid grid-cols-3 gap-4">
        {hands.map((h) => (
          <Svg key={h} label={h === "point" ? "pointing" : h === "grab" ? "grabbing" : "open"} html={`<svg viewBox="-20 -60 110 120" width="100%" height="100%">${handPose(h)}</svg>`} />
        ))}
      </div>
    </main>
  );
}
