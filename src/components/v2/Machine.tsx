// "The lead machine". A tall section with a sticky stage: the particle field (public/motion/machine.js,
// drawn on the fixed canvas in page.tsx) moves through the system while these captions switch.
// Without JavaScript, or with reduced motion, the captions are simply a numbered list.

const steps = [
  { t: "0:00", k: "Click", title: "Someone clicks your ad.", body: "Google and Meta ads aimed at people who want the job done now. Without a system behind the ad, some of those clicks never become a conversation." },
  { t: "0:18", k: "Form", title: "They fill in your form, and it actually arrives.", body: "A form that looks fine but never delivers is more common than you'd think. Checking that is always step one." },
  { t: "0:19", k: "CRM", title: "The lead lands in your pipeline.", body: "Every enquiry in one place, tagged with where it came from. Nothing waits in an inbox." },
  { t: "0:24", k: "Reply", title: "They get a text within seconds.", body: "An instant SMS and email while they're still holding their phone, before they call the next business." },
  { t: "2:10", k: "Booked", title: "The call books itself.", body: "They pick a time that suits them. It lands in your calendar, with reminders sent for you." },
  { t: "Mon", k: "Won", title: "You win the job, and see what it cost.", body: "A weekly report shows every lead, where it came from and how far it got." },
];

export function Machine() {
  return (
    <section id="system" data-machine className="machine relative" aria-labelledby="machine-title">
      <div className="machine-stage">
        <div className="wrap relative flex h-full flex-col">
          <div className="pt-[clamp(84px,11vh,120px)]">
            <p className="eyebrow">The lead machine</p>
            <h2 id="machine-title" className="mt-4 max-w-[18ch] text-[clamp(22px,2.2vw,32px)] font-semibold leading-[1.1] tracking-[-0.02em]">
              Watch one lead become a <span className="em text-cobalt-2">booked job.</span>
            </h2>
          </div>

          <ol className="machine-caps relative mt-auto mb-[clamp(28px,8vh,90px)] lg:mb-0 lg:mt-0 lg:flex lg:flex-1 lg:items-center">
            {steps.map((s, i) => (
              <li key={s.k} data-cap data-t={s.t} className={`machine-cap lg:max-w-[min(520px,40vw)] ${i === 0 ? "is-on" : ""}`}>
                <p className="flex items-center gap-3 text-[14px] font-medium tabular-nums text-cobalt-2">
                  <span>{String(i + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}</span>
                  <span className="h-px w-8 bg-line" aria-hidden="true" />
                  <span>{s.k}</span>
                </p>
                <h3 className="mt-3 text-[clamp(30px,4.4vw,68px)] font-semibold leading-[1.0] tracking-[-0.035em]">{s.title}</h3>
                <p className="mt-4 max-w-[40ch] text-[clamp(16px,1.3vw,19px)] leading-relaxed text-dim">{s.body}</p>
              </li>
            ))}
          </ol>

          <div className="machine-rail hidden items-center justify-between gap-6 border-t border-line py-5 text-[13px] text-dim lg:flex" aria-hidden="true">
            <ol className="flex gap-6">
              {steps.map((s, i) => (
                <li key={s.k} data-rail className={`flex items-center gap-2 ${i === 0 ? "is-on" : ""}`}>
                  <span className="rail-dot h-1.5 w-1.5 rounded-full" />
                  {s.k}
                </li>
              ))}
            </ol>
            <span className="flex items-center gap-4">
              <span>An illustration of the system, not client data</span>
              <span className="rounded-full border border-line px-3 py-1 tabular-nums text-fg" data-mclock>0:00</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
