import { Folio } from "./Bits";

// Illustration of how one lead moves through the system. Example names and times, labelled as such.
const S = { stroke: "#121110", strokeWidth: 2.5, fill: "none" } as const;
const panels: { cap: string; rot: string; art: React.ReactNode }[] = [
  {
    cap: "10:02. Jason searches for a quote.",
    rot: "-1deg",
    art: (
      <>
        <rect x="40" y="70" width="220" height="24" rx="12" {...S} />
        <circle cx="58" cy="82" r="6" {...S} />
        <rect x="40" y="104" width="220" height="62" fill="url(#ht)" stroke="#121110" strokeWidth="2.5" />
        <rect x="52" y="116" width="120" height="10" fill="#7d1426" />
        <rect x="52" y="134" width="170" height="7" fill="#121110" />
        <rect x="52" y="148" width="140" height="7" fill="#121110" />
        <path d="M210 128 l0 40 l10 -10 l8 16 l7 -3 l-8 -16 l14 0z" fill="#efe9dd" stroke="#121110" strokeWidth="2.5" />
      </>
    ),
  },
  {
    cap: "10:02. He fills in your form.",
    rot: "1deg",
    art: (
      <>
        {[56, 86, 116].map((y) => <rect key={y} x="70" y={y} width="160" height="22" {...S} />)}
        <rect x="70" y="148" width="160" height="26" fill="#7d1426" />
        <text x="80" y="72" fontSize="12" fill="#121110">Jason</text>
        <text x="80" y="102" fontSize="12" fill="#121110">(•••) ••• 0218</text>
        <text x="80" y="132" fontSize="12" fill="#121110">I&apos;d like a quote</text>
      </>
    ),
  },
  {
    cap: "Same second. He's in the CRM.",
    rot: "-.5deg",
    art: (
      <>
        {[30, 94, 158, 222].map((x) => <rect key={x} x={x} y="56" width="54" height="124" {...S} />)}
        <rect x="36" y="66" width="42" height="30" fill="#7d1426" />
        {[[100, 66], [164, 66], [164, 104], [228, 66]].map(([x, y]) => (
          <rect key={`${x}${y}`} x={x} y={y} width="42" height="30" fill="url(#ht)" stroke="#121110" strokeWidth="2" />
        ))}
      </>
    ),
  },
  {
    cap: "47 seconds later.",
    rot: "1.2deg",
    art: (
      <>
        <path d="M40 60 h190 a14 14 0 0 1 14 14 v46 a14 14 0 0 1 -14 14 h-150 l-24 22 v-22 h-16 a14 14 0 0 1 -14 -14 v-46 a14 14 0 0 1 14 -14z" fill="#f6f1e6" stroke="#121110" strokeWidth="2.5" />
        <text x="46" y="88" fontSize="13" fontWeight="600" fill="#121110">Hi Jason, thanks for reaching</text>
        <text x="46" y="106" fontSize="13" fontWeight="600" fill="#121110">out. Quick call today?</text>
        <rect x="170" y="150" width="96" height="30" rx="15" fill="#7d1426" />
        <text x="218" y="170" textAnchor="middle" fontSize="13" fontWeight="700" fill="#efe9dd">After 2 works</text>
      </>
    ),
  },
  {
    cap: "He picks Thursday, 10:30.",
    rot: "-1.4deg",
    art: (
      <>
        {Array.from({ length: 15 }).map((_, i) => {
          const x = 45 + (i % 5) * 44, y = 56 + Math.floor(i / 5) * 36;
          return i === 8 ? (
            <g key={i}>
              <rect x={x} y={y} width="38" height="30" fill="#7d1426" />
              <text x={x + 19} y={y + 20} textAnchor="middle" fontWeight="800" fontSize="11" fill="#efe9dd">10:30</text>
            </g>
          ) : (
            <rect key={i} x={x} y={y} width="38" height="30" fill="none" stroke="#121110" strokeWidth="2" />
          );
        })}
      </>
    ),
  },
  {
    cap: "New customer.",
    rot: "1deg",
    art: (
      <g transform="rotate(-10 150 112)">
        <rect x="56" y="78" width="188" height="66" fill="none" stroke="#7d1426" strokeWidth="7" />
        <text x="150" y="128" textAnchor="middle" fontWeight="900" fontSize="48" fill="#7d1426" style={{ fontStretch: "70%" }}>BOOKED</text>
      </g>
    ),
  },
];

export function Comic() {
  return (
    <section id="comic" data-comic className="page !p-0 min-[900px]:h-[260svh]" aria-labelledby="comic-title">
      <div className="flex flex-col p-[var(--pad)] min-[900px]:sticky min-[900px]:top-0 min-[900px]:h-[100svh]">
        <Folio left="Illustrated · Names and times are examples" page="08" />
        <h2 id="comic-title" className="head text-[clamp(40px,5.4vw,92px)]">One lead, followed.</h2>
        <p className="mt-3 max-w-[56ch] text-[16px] text-soft">The whole system in six panels: the ad, the page, the form, the CRM and the follow-up, connected so nobody waits.</p>
        <ol className="mt-5 grid min-h-0 flex-1 grid-cols-2 gap-2 sm:gap-3 min-[900px]:grid-cols-3 min-[900px]:grid-rows-2">
          {panels.map((p, i) => (
            <li key={i} className="pan relative min-h-[150px] overflow-hidden border-[2.5px] border-ink bg-card" style={{ "--rot": p.rot } as React.CSSProperties}>
              <span className="absolute left-2 top-2 z-10 max-w-[85%] bg-ink px-2 py-1.5 text-[11px] font-bold leading-tight text-paper sm:text-[13px]">{p.cap}</span>
              <svg viewBox="0 0 300 200" className="absolute inset-0 h-full w-full" aria-hidden="true" style={{ fontFamily: "var(--font-archivo)" }}>
                {p.art}
              </svg>
              <span className="serif absolute bottom-1 right-2 text-[28px] font-black text-red" aria-hidden="true">{i + 1}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
