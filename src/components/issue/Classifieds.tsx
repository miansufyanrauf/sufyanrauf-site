import { bookingHref, services } from "@/content";
import { Folio } from "./Bits";

const styles = [
  { box: "bg-paper", h: "text-[24px] font-black uppercase leading-[0.95] [font-stretch:70%]", title: "Wanted: calls, not clicks" },
  { box: "bg-ink text-paper", h: "text-[24px] font-black uppercase leading-[0.95] [font-stretch:70%]", title: "Websites & funnels that deliver" },
  { box: "bg-paper border-[5px] border-double !border-red", h: "serif text-[36px] font-black italic leading-[0.95] tracking-[-0.03em]", title: "GoHighLevel, set up properly." },
  { box: "bg-paper", h: "text-[24px] font-black uppercase leading-[0.95] [font-stretch:70%]", title: "Know what every lead cost" },
];

export function Classifieds() {
  return (
    <section id="classifieds" data-build className="page bg-paper-2" aria-labelledby="classifieds-title">
      <Folio left="Classifieds · Services" />
      <h2 id="classifieds-title" className="pc head head-xl border-y-[3px] border-double border-ink py-2.5 text-center" style={{ "--y": "-60px" } as React.CSSProperties}>
        Classifieds
      </h2>
      <div className="mt-6 gap-3.5 [column-width:250px] sm:columns-2 lg:columns-4">
        {services.map((s, i) => (
          <article
            key={s.name}
            className={`pc mb-3.5 break-inside-avoid border-[1.5px] border-ink p-4 ${styles[i].box}`}
            style={{ "--y": `${200 + i * 60}px`, "--r": `${i % 2 ? 3 : -4}deg` } as React.CSSProperties}
          >
            <h3 className={styles[i].h}>{styles[i].title}</h3>
            <p className="mt-1 text-[13px] font-bold opacity-70">{s.name}</p>
            <p className="mt-2.5 text-[15px] leading-snug">{s.body}</p>
            <ul className="mono mt-3 space-y-1 text-[12px]">
              {s.items.map((it) => (
                <li key={it}><span className="text-red" aria-hidden="true">■ </span>{it}</li>
              ))}
            </ul>
            <a href={bookingHref} data-book="services" className="mt-3 block border-t border-dashed border-current pt-2 text-[13px] font-bold hover:text-red">Ask for Sufyan →</a>
          </article>
        ))}
      </div>
    </section>
  );
}
