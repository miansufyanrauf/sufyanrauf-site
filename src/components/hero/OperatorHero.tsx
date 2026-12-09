import { bookingHref, offer } from "@/content";

// "The machine that books your jobs." Two painted frames (seated, standing) and code that moves them.
// Everything a visitor or Google needs is in the HTML at load: headline, buttons, frame A.
// public/motion/operator.js runs the scroll story (desktop, pinned) or a short autoplay (phones).

const words = ["Leads", "Ads", "Websites", "Funnels", "CRMs", "Automations", "AI agents", "PR", "Organic growth", "Done for you"];
// Words that fly onto the website panel, and the part each one becomes.
const snap: Record<string, string> = { Websites: "nav", Funnels: "head", Leads: "form", Automations: "cta" };

const A = "/hero/frame-a-1920.webp";
const A_SET = "/hero/frame-a-960.webp 960w, /hero/frame-a-1920.webp 1920w";
const B_SET = "/hero/frame-b-960.webp 960w, /hero/frame-b-1920.webp 1920w";

export function OperatorHero() {
  return (
    <section data-op className="op" aria-labelledby="op-title">
      <div className="op-stage" data-op-stage>
        {/* Frames */}
        <div className="op-media" aria-hidden="true">
         <div className="op-art" data-op-art style={{ "--hx": "35%", "--hy": "45%" } as React.CSSProperties}>
          <div className="op-push" data-op-par="6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img data-op-a src={A} srcSet={A_SET} sizes="100vw" alt="" fetchPriority="high" decoding="async" className="op-frame" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img data-op-b data-srcset={B_SET} sizes="100vw" alt="" decoding="async" className="op-frame op-frame-b" />
          </div>
          <div className="op-shade" />
          {/* Light traces between the panels (paths are drawn by the script from the panels' positions) */}
        <svg className="op-traces" data-op-traces aria-hidden="true">
          <path data-trace="web-pipe" pathLength={1} />
          <path data-trace="pipe-cal" pathLength={1} />
          <path data-trace="chart-pipe" pathLength={1} />
        </svg>

        {/* Glass panels */}
        <div className="op-panels" aria-hidden="true">
          <div className="op-par" data-op-par="18" style={{ "--x": "45%", "--y": "12%", "--w": "21%" } as React.CSSProperties}>
            <div className="op-panel" data-panel="pipe">
              <p className="op-ptitle">Pipeline</p>
              <div className="op-cols">
                {["New", "Contacted", "Quoted", "Booked"].map((c, i) => (
                  <div key={c} className="op-col" data-col={i}>
                    <span>{c}</span>
                    {Array.from({ length: [3, 2, 2, 1][i] }, (_, k) => <i key={k} />)}
                  </div>
                ))}
                <b className="op-movecard" data-op-pipecard>New lead</b>
              </div>
            </div>
          </div>

          <div className="op-par" data-op-par="14" style={{ "--x": "84.5%", "--y": "4%", "--w": "13.5%" } as React.CSSProperties}>
            <div className="op-panel" data-panel="chart">
              <p className="op-ptitle">Cost per lead</p>
              <svg viewBox="0 0 200 70" className="op-chart">
                <path d="M0 62 H200 M0 40 H200 M0 18 H200" className="op-grid" />
                <path data-op-line pathLength={1} d="M2 14 C30 18 40 30 64 28 S104 46 124 44 S168 58 198 56" />
              </svg>
            </div>
          </div>

          <div className="op-par" data-op-par="20" style={{ "--x": "72%", "--y": "64%", "--w": "20%" } as React.CSSProperties}>
            <div className="op-panel op-web" data-panel="web">
              <div className="op-chrome"><i /><i /><i /><span data-op-slug>yourbusiness.com</span></div>
              <div className="op-slot" data-slot="nav"><span className="op-fill"><b data-op-name>Your Business</b><em>Services</em><em>Reviews</em><em>Contact</em></span></div>
              <div className="op-slot op-slot-head" data-slot="head"><span className="op-fill"><strong data-op-name>Your Business</strong><small>Free quotes within 24 hours</small></span></div>
              <div className="op-row">
                <div className="op-slot" data-slot="form"><span className="op-fill op-form"><i>Name</i><i>Phone</i><i>What do you need?</i></span></div>
                <div className="op-slot op-slot-cta" data-slot="cta"><span className="op-fill op-btn">Get a quote</span></div>
              </div>
            </div>
          </div>

          <div className="op-par" data-op-par="16" style={{ "--x": "83%", "--y": "45%", "--w": "15%" } as React.CSSProperties}>
            <div className="op-panel" data-panel="cal">
              <p className="op-ptitle">Thursday</p>
              <ul className="op-slots">
                <li><span>8am</span><i /></li>
                <li data-op-booked><span>9am</span><i><b>Site visit · <span data-op-name>Your Business</span></b></i></li>
                <li><span>10am</span><i /></li>
                <li><span>11am</span><i /></li>
              </ul>
              <div className="op-stamp" data-op-stamp>Job booked</div>
            </div>
          </div>
        </div>
        {/* The lead */}
          <div className="op-lead" data-op-lead aria-hidden="true">
            <span className="op-lead-a"><svg viewBox="0 0 24 24"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.6 3.6a1 1 0 0 1-.25 1z" /></svg>Missed call, 7:42pm</span>
            <span className="op-lead-b"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>Replied in 4 seconds</span>
          </div>

         </div>
        </div>

        {/* Drifting words */}
        <div className="op-words" aria-hidden="true">
          {words.map((w, i) => (
            <span key={w} data-op-word={snap[w] ?? ""} className="op-word" style={{ "--i": i } as React.CSSProperties}>{w}</span>
          ))}
        </div>

        {/* Headline and buttons: in the HTML at load */}
        <div className="op-copy" data-op-copy>
          <h1 id="op-title" className="op-h1">I build the machine that books your jobs.</h1>
          <p className="op-sub">Ads, website, CRM and instant follow-up, built as one system for service businesses.</p>
          <div className="op-btns">
            <a href={bookingHref} data-book="lab_hero" className="btn"><span className="lbl"><span className="roll">{offer.cta}</span></span> <span className="arrow" aria-hidden="true">→</span></a>
            <a href="/#work" className="btn-ghost"><span className="lbl"><span className="roll">See the results</span></span></a>
          </div>
        </div>
      </div>
    </section>
  );
}
