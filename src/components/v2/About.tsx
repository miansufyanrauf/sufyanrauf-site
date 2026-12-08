import Image from "next/image";
import me from "../../../public/images/me.jpg";
import { credentials, site } from "@/content";
import { Words } from "./Words";

export function About() {
  return (
    <section id="about" className="relative border-t border-line py-[clamp(90px,12vw,180px)]" aria-labelledby="about-title">
      <div className="wrap grid items-start gap-x-[6vw] gap-y-10 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <figure className="fade relative">
          <Image src={me} alt="Portrait of Sufyan Rauf in a navy blazer" sizes="(min-width: 768px) 40vw, 100vw" placeholder="blur" className="aspect-[4/5] w-full rounded-[22px] object-cover object-top" />
          <figcaption className="mt-3 text-[14px] text-dim">{site.fullName}, {site.city}</figcaption>
        </figure>
        <div>
          <p className="eyebrow fade">About</p>
          <Words id="about-title" className="h2 mt-5" parts={["Hi, I'm ", { em: "Sufyan." }]} />
          <div className="fade mt-8 max-w-[52ch] space-y-5 text-[clamp(18px,1.4vw,21px)] leading-relaxed text-fg/85">
            <p>I work from {site.city} with businesses in Australia, the US, the UK and Canada.</p>
            <p>I build the whole path a lead takes: the ad, the page, the form, the CRM and the follow-up. When something breaks between those pieces, I&apos;m the one who finds it. You deal with me, not an account manager.</p>
            <p>I&apos;m also a co-founder of Graydots, a digital marketing team based in Pakistan. Some of the projects here were delivered with that team.</p>
          </div>
          <ul className="fade mt-10 grid gap-x-8 gap-y-4 border-t border-line pt-8 sm:grid-cols-2">
            {credentials.map((c) => (
              <li key={c} className="flex items-start gap-3 text-[16px]">
                <span className="mt-1 grid h-5 w-5 flex-none place-items-center rounded-full bg-cobalt text-[11px] text-white" aria-hidden="true">✓</span>
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
