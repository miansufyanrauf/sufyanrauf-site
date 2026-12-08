import { process } from "@/content";
import { Words } from "./Words";

export function Process() {
  return (
    <section id="process" className="relative border-t border-line py-[clamp(90px,12vw,180px)]" aria-labelledby="process-title">
      <div className="wrap">
        <p className="eyebrow fade">Working together</p>
        <Words id="process-title" className="h2 mt-5" parts={["Four steps, ", { em: "no surprises." }]} />
        <ol className="mt-[clamp(40px,5vw,72px)] grid gap-px overflow-hidden rounded-[22px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {process.map((s, i) => (
            <li key={s.name} className="fade bg-night p-6 md:p-8" style={{ "--d": `${i * 90}ms` } as React.CSSProperties}>
              <span className="display block text-[64px] text-cobalt-2">{i + 1}</span>
              <h3 className="mt-8 text-[22px] font-semibold tracking-[-0.02em]">{s.name}</h3>
              <p className="mt-2 text-[16px] leading-relaxed text-dim">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
