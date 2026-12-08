import Image from "next/image";
import { gallery } from "@/content";
import { Folio } from "./Bits";

// A contact sheet of pages and funnels from the Graydots portfolio.
export function Gallery() {
  return (
    <section id="sheet" data-build className="page" aria-labelledby="sheet-title">
      <Folio left="Contact sheet" page="13" />
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 id="sheet-title" className="pc head head-xl" style={{ "--x": "140px" } as React.CSSProperties}>
          Pages I&apos;ve <span className="serif font-semibold italic normal-case text-red">built.</span>
        </h2>
        <p className="pc max-w-[38ch] text-[17px] text-soft" style={{ "--y": "60px" } as React.CSSProperties}>
          Funnels, landing pages and sites for coaches, clinics, e-commerce, SaaS and local services. Built with the Graydots team.
        </p>
      </div>
      <ul className="mt-[clamp(24px,4vw,56px)] grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
        {gallery.map((g, i) => (
          <li
            key={g.src}
            className={`pc sheet-frame ${i >= 8 ? "max-md:hidden" : ""}`}
            style={{ "--y": `${80 + (i % 4) * 60}px`, "--r": `${[-3, 2, -1.5, 3][i % 4]}deg` } as React.CSSProperties}
          >
            <figure>
              <div className="relative aspect-[4/3] overflow-hidden bg-paper-2">
                <Image
                  src={g.src}
                  alt={g.alt}
                  fill
                  sizes="(min-width: 768px) 24vw, 46vw"
                  className="sheet-img object-cover"
                />
              </div>
              <figcaption className="mono mt-2 flex justify-between gap-2 text-soft">
                <span>{g.kind}</span>
                <span className="text-red">{String(i + 1).padStart(2, "0")}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <p className="mono mt-4 text-soft">Graydots work, shown with permission.</p>
    </section>
  );
}
