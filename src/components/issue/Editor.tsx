import portrait from "../../../public/images/portrait-bw.jpg";
import { credentials, process, site } from "@/content";
import { Folio } from "./Bits";
import { Halftone } from "./Halftone";

export function Editor() {
  return (
    <section id="editor" data-build className="page" aria-labelledby="editor-title">
      <Folio left="From the editor" page="18" />
      <div className="grid items-start gap-[var(--pad)] md:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)]">
        <div className="pc" style={{ "--x": "-160px", "--r": "-6deg" } as React.CSSProperties}>
          <Halftone image={portrait} alt="Portrait of Sufyan Rauf" sizes="(min-width: 768px) 40vw, 100vw" density={110} fy={0.2} className="aspect-square w-full border-[1.5px] border-ink" />
          <p className="mono mt-2">{site.fullName}, {site.city}</p>
        </div>
        <div className="pc" style={{ "--x": "160px" } as React.CSSProperties}>
          <h2 id="editor-title" className="serif text-[clamp(44px,6vw,100px)] font-bold italic leading-[0.88] tracking-[-0.04em]">A note from the editor.</h2>
          <div className="serif mt-2 max-w-[40ch] text-[clamp(19px,1.5vw,23px)] leading-[1.45]">
            <p className="mt-4">I&apos;m {site.fullName}. I work from {site.city} with businesses in Australia, the US, the UK and Canada.</p>
            <p className="mt-4">I build the whole path a lead takes: the ad, the page, the form, the CRM and the follow-up. When something breaks between those pieces, I&apos;m the one who finds it. You deal with me, not an account manager.</p>
            <p className="mt-4">I&apos;m also a co-founder of Graydots, a digital marketing team based in Pakistan. Some of the work in this issue was delivered with that team.</p>
          </div>
          <p className="serif mt-4 text-[44px] font-semibold italic text-red">Sufyan</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {credentials.map((c) => (
              <li key={c} className="rounded-full border-[1.5px] border-ink px-3 py-1.5 text-[13px] font-bold">{c}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-[clamp(50px,7vw,100px)] border-t-[1.5px] border-ink pt-6">
        <h3 className="mono">How we&apos;d work</h3>
        <ol className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((s, i) => (
            <li key={s.name} className="pc" style={{ "--y": `${80 + i * 40}px` } as React.CSSProperties}>
              <span className="serif text-[64px] font-black leading-[0.8] text-red">{i + 1}</span>
              <p className="mt-2 text-[20px] font-bold [font-stretch:85%]">{s.name}</p>
              <p className="mt-1 text-[15.5px] leading-relaxed text-soft">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
