import type { Metadata } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import "../x.css";
import "./heroes.css";

/*
 * Three hero concepts to choose from. Each is a full-screen section; the chosen one moves into /preview.
 * Not linked from anywhere, not indexed.
 */

const mono = localFont({
  src: "../../../fonts/geist-mono-variable.woff2",
  variable: "--font-xmono",
  weight: "100 900",
  display: "swap",
  adjustFontFallback: false,
});

export const metadata: Metadata = { title: "Hero concepts", robots: { index: false, follow: false } };

const Arrow = () => <svg className="hz-arr" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" /></svg>;
const Cta = ({ light }: { light?: boolean }) => (
  <a href="/#book" className={light ? "hz-btn hz-btn-d" : "hz-btn"}><span>Book a free call</span><Arrow /></a>
);
const Tag = ({ k, t }: { k: string; t: string }) => <p className="hz-tag"><b>{k}</b>{t}</p>;

/* A: the switch */
function Switch() {
  return (
    <section className="hz hz-a" data-hz-switch>
      <Tag k="A" t="The switch" />
      <div className="hz-a-glow" aria-hidden="true" />
      <div className="hz-a-in">
        <p className="hz-eye">Sufyan Rauf · Lead generation specialist</p>
        <h2 className="hz-a-h">
          <span className="hz-a-off">Your ads are on.<br /><em>Are your leads?</em></span>
          <span className="hz-a-on" aria-hidden="true">Now they are.</span>
        </h2>
        <div className="hz-sw-wrap">
          <span className="hz-sw-l">Off</span>
          <button type="button" className="hz-sw" role="switch" aria-checked="false" aria-label="Leads" data-hz-sw>
            <span className="hz-sw-k" />
          </button>
          <span className="hz-sw-l">On</span>
        </div>
        <p className="hz-a-hint">Flip it</p>
        <div className="hz-a-after">
          <ul>
            <li>Every form lands in your CRM</li>
            <li>Every lead gets a reply in seconds</li>
            <li>Every call gets booked and reported</li>
          </ul>
          <Cta light />
        </div>
      </div>
    </section>
  );
}

/* B: the flashlight */
const leaks = [
  { t: "Website form", n: "stopped sending enquiries 3 weeks ago", x: 62, y: 14 },
  { t: "Missed call, 9:14 PM", n: "no text back", x: 82, y: 34 },
  { t: "Quote sent", n: "never followed up", x: 64, y: 52 },
  { t: "Ad clicks", n: "no tracking, no idea which ad worked", x: 6, y: 68 },
  { t: "New lead", n: "sat in an inbox until Monday", x: 38, y: 72 },
];
function Light() {
  return (
    <section className="hz hz-b" data-hz-light>
      <Tag k="B" t="The flashlight" />
      <div className="hz-b-base">
        <p className="hz-eye">Sufyan Rauf · Lead generation specialist</p>
        <h2 className="hz-b-h">Most businesses leak leads <span>in the dark.</span></h2>
      </div>
      <div className="hz-b-lit" aria-hidden="true">
        <p className="hz-eye">Sufyan Rauf · Lead generation specialist</p>
        <h2 className="hz-b-h">Most businesses leak leads <span>in the dark.</span></h2>
        {leaks.map((l) => (
          <p key={l.t} className="hz-leak" style={{ left: `${l.x}%`, top: `${l.y}%` }}><b>{l.t}</b>{l.n}</p>
        ))}
      </div>
      <div className="hz-b-foot">
        <p className="hz-b-hint" data-hz-light-hint>Move your cursor to look around</p>
        <div className="hz-b-cta">
          <p>I find them. Then I fix them.</p>
          <Cta />
        </div>
      </div>
      <ul className="hz-sr">
        {leaks.map((l) => <li key={l.t}>{l.t}: {l.n}</li>)}
      </ul>
    </section>
  );
}

/* C: the clocks */
const zones = [
  { c: "Sydney", z: "Australia/Sydney", e: "A homeowner asks for a demolition quote" },
  { c: "London", z: "Europe/London", e: "A missed call gets a text back" },
  { c: "New York", z: "America/New_York", e: "A Facebook lead books a call" },
  { c: "Toronto", z: "America/Toronto", e: "A form comes in at lunch" },
  { c: "Islamabad", z: "Asia/Karachi", e: "Your Monday lead report goes out" },
];
function Clocks() {
  return (
    <section className="hz hz-c" data-hz-clocks>
      <Tag k="C" t="The clocks" />
      <div className="hz-c-in">
        <p className="hz-eye">Sufyan Rauf · Lead generation specialist</p>
        <h2 className="hz-c-h">It&apos;s <span data-hz-time="Asia/Karachi">--:--</span> in Islamabad.</h2>
        <p className="hz-c-sub">Somewhere, one of your customers is filling in a form right now. The system I build answers them in seconds, whatever the time, wherever you are.</p>
        <div className="hz-c-rows">
          <p className="hz-c-label"><span>Example activity</span><span>Local time</span></p>
          {zones.map((r, i) => (
            <div key={r.c} className="hz-c-row" data-hz-row={i}>
              <span className="hz-c-city">{r.c}</span>
              <span className="hz-c-ev">{r.e}</span>
              <span className="hz-c-st" data-hz-st>Answered</span>
              <span className="hz-c-t" data-hz-time={r.z} data-hz-sec>--:--:--</span>
            </div>
          ))}
        </div>
        <div className="hz-c-cta"><Cta light /><span>Clients in Australia, the US, the UK, Canada and Pakistan.</span></div>
      </div>
    </section>
  );
}

export default function Heroes() {
  return (
    <div className={`x ${mono.variable}`}>
      <main>
        <Switch />
        <Light />
        <Clocks />
      </main>
      <Script src="/motion/heroes.js" strategy="afterInteractive" />
    </div>
  );
}
