import Image from "next/image";
import me from "../../../public/images/me.jpg";
import { credentials, proof, site } from "@/content";
import { Reveal } from "../motion/Reveal";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-[clamp(90px,14vw,200px)]">
      <div className="wrap grid items-center gap-[clamp(40px,6vw,110px)] md:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)]">
        <div className="relative">
          <div className="overflow-hidden rounded-[28px]">
            <Image
              src={me}
              alt="Portrait of Sufyan Rauf in a navy blazer"
              sizes="(min-width: 768px) 42vw, 100vw"
              placeholder="blur"
              className="aspect-square w-full object-cover"
            />
          </div>
          <p className="absolute -bottom-5 left-6 rounded-full bg-lamp px-5 py-2.5 text-[14px] font-bold text-night shadow-xl">
            {site.city}, {site.country}
          </p>
        </div>
        <div>
          <Reveal lines={["The person", "behind the system"]} className="display h2 text-white" id="about-title" />
          <p className="lede mt-7 text-mist">
            I&apos;m {site.fullName}. I work with service businesses in {proof.countries.slice(0, 4).join(", ").replace(/, ([^,]*)$/, " and $1")},
            and I build the whole path a lead takes: the ad, the page, the form, the CRM and the follow-up. When something
            breaks between those pieces, I&apos;m the one who finds it.
          </p>
          <ul className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-rule bg-rule sm:grid-cols-2">
            {credentials.map((c) => (
              <li key={c} className="flex items-center gap-3 bg-night px-5 py-4 text-[15px] font-semibold text-white">
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" className="shrink-0 text-lamp">
                  <path d="M4 12.5l5 5L20 6.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
