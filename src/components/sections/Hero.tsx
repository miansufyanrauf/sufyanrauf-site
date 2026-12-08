import Image from "next/image";
import heroImg from "../../../public/images/hero.jpg";
import { PipelineSlot } from "../pipeline/PipelineSlot";
import { Magnetic } from "../motion/Magnetic";
import { bookingHref, site } from "@/content";

export function Hero() {
  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden" aria-labelledby="hero-title">
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <Image
          src={heroImg}
          alt="Sufyan Rauf at his desk, with a CRM pipeline and a lead funnel dashboard on two monitors"
          fill
          priority
          sizes="100vw"
          quality={75}
          placeholder="blur"
          className="hero-photo object-cover object-[70%_22%] md:object-[72%_40%]"
        />
      </div>
      <div
        className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,#070B1F_8%,rgba(7,11,31,.86)_42%,rgba(7,11,31,.15)_72%)] md:bg-[linear-gradient(90deg,rgba(7,11,31,.96)_0%,rgba(7,11,31,.8)_34%,rgba(7,11,31,.12)_62%,rgba(7,11,31,.04)_100%),linear-gradient(0deg,#070B1F_0%,rgba(7,11,31,0)_30%)]"
        aria-hidden="true"
      />

      <div className="pointer-events-none absolute left-[5%] top-[10%] aspect-[3/4] w-[30vw] max-w-[170px] md:left-[40%] md:top-[11%] md:w-[24vw] md:max-w-[360px]">
        <PipelineSlot />
        <span className="absolute -left-2 top-0 hidden text-[12px] md:block text-mist/80 md:-left-6">Clicks</span>
        <span className="absolute bottom-[3%] left-[64%] hidden whitespace-nowrap md:block text-[12px] text-mist/80">Booked jobs</span>
      </div>

      <div className="absolute inset-x-[var(--pad)] bottom-[clamp(28px,7vh,72px)] md:right-auto md:max-w-[min(780px,58vw)]">
        <h1 id="hero-title" className="text-white">
          <span className="block overflow-hidden">
            <span className="hero-rise hero-name display text-[clamp(84px,15.5vw,250px)] leading-[0.8]">Sufyan</span>
          </span>{" "}
          <span className="block overflow-hidden">
            <span className="hero-rise hero-name display text-[clamp(84px,15.5vw,250px)] leading-[0.8] [animation-delay:.18s]">Rauf</span>
          </span><span className="sr-only">, </span>
          <span className="hero-fade mt-5 block text-[clamp(15px,1.25vw,19px)] font-medium text-mist [animation-delay:.5s]">
            {site.role}
          </span>
        </h1>
        <p className="hero-fade mt-3 max-w-[22ch] text-[clamp(23px,2.25vw,35px)] font-[440] leading-[1.17] text-white [font-stretch:88%] [animation-delay:.6s]">
          I build the system that turns your ad clicks into <span className="font-bold text-lamp">booked jobs.</span>
        </p>
        <div className="hero-fade mt-8 flex flex-wrap items-center gap-6 [animation-delay:.75s]">
          <Magnetic>
            <a href={bookingHref} className="btn btn-lamp">Book a free call</a>
          </Magnetic>
          <a href="#work" className="link text-[15px] text-mist">See the work</a>
        </div>
      </div>
    </section>
  );
}
