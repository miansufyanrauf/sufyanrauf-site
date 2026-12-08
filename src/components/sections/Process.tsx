import { process } from "@/content";
import { Reveal } from "../motion/Reveal";

export function Process() {
  return (
    <section id="how" aria-labelledby="how-title" className="border-t border-rule py-[clamp(90px,12vw,170px)]">
      <div className="wrap">
        <Reveal lines={["How we'd work"]} className="display h2 text-white" id="how-title" />
        <ol className="mt-[clamp(40px,6vw,90px)] grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((s, i) => (
            <li key={s.name} className="relative border-t border-rule pt-8">
              <span className="absolute -top-px left-0 h-[2px] bg-lamp" style={{ width: `${(i + 1) * 25}%` }} aria-hidden="true" />
              <span className="text-[clamp(64px,7vw,110px)] font-extrabold leading-none text-[#1f2a5c] [font-stretch:125%]">{i + 1}</span>
              <h3 className="mt-4 text-[22px] font-bold text-white [font-stretch:90%]">{s.name}</h3>
              <p className="mt-2 text-[16px] leading-relaxed text-mist">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
