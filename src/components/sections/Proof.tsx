import { proof, projects } from "@/content";

export function Proof() {
  const names = projects.map((p) => p.name);
  return (
    <section aria-label="Results" className="pb-[clamp(60px,8vw,110px)] pt-[clamp(90px,13vw,180px)]">
      <div className="wrap">
        <p className="max-w-[24ch] text-[clamp(32px,4.4vw,68px)] font-medium leading-[1.08] tracking-[-0.01em] text-white [font-stretch:80%]">
          {proof.parts.map((part, i) =>
            "n" in part ? (
              <span key={i} className="proof-word font-extrabold text-lamp [font-stretch:125%]">{part.n}</span>
            ) : (
              part.t!.split(/(\s+)/).map((w, j) =>
                w.trim() ? (
                  <span key={`${i}-${j}`} className={`proof-word ${part.dim ? "text-dim" : ""}`}>{w}</span>
                ) : (
                  w
                ),
              )
            ),
          )}
        </p>
      </div>
      <div className="mt-14 border-y border-rule py-7">
        <div className="marquee text-[clamp(18px,1.8vw,26px)] font-semibold text-dim [font-stretch:112%]" aria-label="Clients and projects">
          {[0, 1].map((k) => (
            <ul key={k} className="marquee-track" aria-hidden={k === 1 || undefined}>
              {names.map((n) => (
                <li key={n} className="whitespace-nowrap">{n}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
