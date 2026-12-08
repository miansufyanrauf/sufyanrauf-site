import Image from "next/image";
import { gallery } from "@/content";

// A slow strip of real pages and funnels. It pauses on hover; with reduced motion it simply scrolls by hand.
export function Pages() {
  const row = gallery.filter((g) => g.w >= 900);
  return (
    <section aria-labelledby="pages-title" className="relative overflow-hidden pb-[clamp(90px,12vw,180px)]">
      <div className="wrap flex flex-wrap items-end justify-between gap-4">
        <h2 id="pages-title" className="fade text-[clamp(26px,2.6vw,40px)] font-semibold tracking-[-0.03em]">Websites and funnels I&apos;ve built</h2>
        <p className="fade text-[15px] text-dim">Built with Graydots, the team I co-founded.</p>
      </div>
      <div className="strip mt-8 overflow-x-auto [scrollbar-width:none]">
        <ul className="strip-track flex w-max gap-4 px-[var(--pad)]">
          {[...row, ...row].map((g, i) => (
            <li key={i} className="w-[min(78vw,460px)] flex-none" aria-hidden={i >= row.length || undefined}>
              <figure className="overflow-hidden rounded-[16px] border border-line bg-night-2">
                <Image src={g.src} alt={i < row.length ? g.alt : ""} width={g.w} height={g.h} sizes="(min-width: 768px) 460px, 78vw" loading="lazy" className="aspect-[900/667] w-full object-cover" />
              </figure>
              <p className="mt-3 text-[14px] text-dim">{g.kind}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
