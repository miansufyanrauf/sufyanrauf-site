import { Fragment } from "react";
import { bookingHref, brands, builds, credentials, faq, site, videoTestimonials } from "@/content";
import { Clock, VisitorTime } from "@/components/Clock";
import { Booker } from "@/components/booking/Booker";
import { ConsultViz } from "@/components/x/ConsultViz";
import { AuditForm } from "@/components/x/AuditForm";
import { countryNames, countrySlugs, serviceNames, serviceSlugs } from "@/seo/routes";

/*
 * sufyanrauf.com: the whole site in one file of sections.
 * Monochrome chapters, dark and light, joined by a stripe wipe. Two set-pieces: the hero field you can play with
 * and the services core where the four words break apart. Everything else stays calm.
 * Every number comes from content.ts / CLAUDE.md. No testimonials until real ones exist.
 */

const css = (o: Record<string, string | number>) => o as React.CSSProperties;
export const Arrow = () => <svg className="x-arr" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" /></svg>;

export function Mono({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <p className={`x-mono ${className}`}>{children}</p>;
}

export function Line({ href, children, book, ext }: { href: string; children: React.ReactNode; book?: string; ext?: boolean }) {
  return (
    <a href={href} className="x-line-link" data-book={book} {...(ext || book ? { target: "_blank", rel: "noopener" } : {})}>
      <span>{children}</span>
      <Arrow />
    </a>
  );
}

/* ---------- Nav + menu ---------- */
const menuItems = [
  ["Work", "#work", "Projects and results"],
  ["Services", "#services", "Ads, sites, CRM, automation, AI, consulting"],
  ["Industries", "#industries", "Your niche, your system"],
  ["Process", "#process", "How we start"],
  ["About", "#about", "Who you'd work with"],
  ["FAQ", "#faq", "Straight answers"],
  ["Contact", "#contact", "Free audit and call"],
];
// The SR mark: one stroke, drawn like a signature. It re-signs itself every few seconds,
// with the amber lead riding the pen.
const LOGO_D = "M2 15c2.2 2 9 2.4 9-1.8C11 9 2.5 11 2.5 6.4 2.5 2.6 8.6 2.3 10.6 4.2M15 18V2.5h5.2a4.2 4.2 0 0 1 0 8.4H15m5.2 0L26 18";
export function Nav() {
  return (
    <>
      <header className="x-nav" data-x-nav>
        <a href="/" className="x-logo">
          <svg viewBox="0 0 28 20" aria-hidden="true">
            <path className="x-logo-ghost" d={LOGO_D} />
            <path className="x-logo-ink" d={LOGO_D} pathLength={1} />
            <circle className="x-logo-pen" r="1.6" style={css({ offsetPath: `path("${LOGO_D}")` })} />
          </svg>
          <span className="x-logo-name"><span>Sufyan Rauf</span><span aria-hidden="true">Sufyan Rauf</span></span>
        </a>
        <div className="x-nav-r">
          <a href="/#services" className="x-pill x-nav-link" data-x-mag>Services</a>
          <a href="/#free-audit" className="x-pill x-nav-link" data-x-mag>Free audit</a>
          <a href={bookingHref} target="_blank" rel="noopener" data-book="x_nav" className="x-pill x-pill-solid" data-x-mag>Let&apos;s talk</a>
          <button type="button" className="x-pill" data-x-menu-btn data-x-mag aria-expanded="false" aria-controls="x-menu">
            <span>Menu</span><i aria-hidden="true" />
          </button>
        </div>
      </header>
      <div className="x-menu-veil" data-x-menu-veil aria-hidden="true" />
      <div id="x-menu" className="x-menu" data-x-menu hidden data-lenis-prevent>
        <nav aria-label="Main">
          {menuItems.map(([t, h, d], i) => (
            <Fragment key={t}>
              <a href={`/${h}`} data-x-menu-link style={css({ "--i": i })}>
                <sup>0{i + 1}</sup>
                <span className="x-menu-t">{t}</span>
                <em>{d}</em>
              </a>
              {t === "Services" && (
                <ul className="x-menu-svcs" aria-label="All services" style={css({ "--i": i })}>
                  {serviceSlugs.map((s) => <li key={s}><a href={`/services/${s}`}>{serviceNames[s]}</a></li>)}
                  <li><a href="/services" className="x-menu-svcs-all">All services →</a></li>
                </ul>
              )}
            </Fragment>
          ))}
        </nav>
        <div className="x-menu-foot">
          <a href={bookingHref} target="_blank" rel="noopener" data-book="x_menu" className="x-menu-book">Book a free call <Arrow /></a>
          <a href="/#free-audit" className="x-menu-audit" data-x-menu-link>Get a free audit <Arrow /></a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <span>{site.city} · <Clock zone={site.timeZone} /></span>
        </div>
      </div>
    </>
  );
}

/* ---------- 1. Hero: a field of lines you can stir, and launch ---------- */
// Hero: the rotating headline over a real 3D core of light needles (WebGL, /motion/core3d.js). Drag, hold, release.
const rotating = ["bring leads.", "book calls.", "fill calendars.", "close sales."];

// One real result per niche, cycling, so nobody reads this as a site for one trade.
const heroProofs = [
  { href: "/work/excelerate-you", big: "$110K+", t: "total earnings, 200+ clients", who: "Excelerate You · Coaching" },
  { href: "#work", big: "64+", t: "companies worked with", who: "Across 7 countries" },
  { href: "/work/done-by-one", big: "60%+", t: "repeat clients, 150+ clients", who: "Done By One · SaaS" },
  { href: "/work/cabinets-liquidators", big: "$80K+", t: "total earnings in 90 days", who: "Cabinets Liquidators · Retail" },
];
// Typed one after another under the name.
const taglines = [
  "Lead generation for any business that sells",
  "Google and Meta Ads that bring buyers",
  "Websites and funnels that convert",
  "GoHighLevel CRM, set up properly",
  "Follow-up that replies in seconds",
  "From first click to booked call",
];

function Hero() {
  return (
    <section className="x-hero x-dark" aria-labelledby="x-title" data-x-hero data-x-cursor="Hold">
      <canvas className="x-field" data-x-gl aria-hidden="true" />
      <h1 id="x-title" className="x-h1">
        <span className="x-hero-id x-mono">
          <span className="x-hero-name">{site.fullName}</span><i aria-hidden="true" data-x-lead-home />
          <span className="x-sr">, lead generation and GoHighLevel CRM specialist. </span>
          <span className="x-hero-role" aria-hidden="true">Lead generation specialist</span>
          <span className="x-type" aria-hidden="true" data-x-type={JSON.stringify(taglines)}>{taglines[0]}</span><b className="x-caret" aria-hidden="true" />
        </span>
        <span className="x-sr">Built to bring leads, book calls, fill calendars and close sales.</span>
        <span className="x-h1-l" aria-hidden="true"><span>Built to</span></span>
        <span className="x-h1-l x-rot" data-x-rot aria-hidden="true">
          {rotating.map((w, i) => <span key={w} className={i === 0 ? "is-on" : ""}>{w.split("").map((c, k) => <span key={k} className="x-rc" style={css({ "--k": k })}>{c === " " ? "\u00a0" : c}</span>)}</span>)}
        </span>
      </h1>
      <div className="x-hero-cta">
        <a href={bookingHref} target="_blank" rel="noopener" data-book="x_hero" className="x-hero-btn" data-x-mag>
          <span>Book a free call</span><Arrow />
        </a>
        <a href="#work" className="x-hero-sub">See the work</a>
      </div>
      <div className="x-hero-proofs" data-x-proofs>
        {heroProofs.map((h, i) => (
          <a key={h.who} href={h.href} className={i === 0 ? "x-hero-proof is-on" : "x-hero-proof"} tabIndex={i === 0 ? 0 : -1} aria-hidden={i === 0 ? undefined : true}>
            <b>{h.big}</b>
            <span>{h.t}<br /><em>{h.who}</em></span>
            <Arrow />
          </a>
        ))}
      </div>
      <p className="x-hold" aria-hidden="true">
        <span data-x-hold-a><span className="x-hold-fine">Drag to spin</span><span className="x-hold-touch">Tap the light</span></span>
        <span data-x-hold-b>Hold to <b>launch a lead</b></span>
      </p>
      <a href="#book-call" className="x-hero-card" data-x-tz>
        <span className="x-tz">
          <span className="x-tz-row"><em>Your time</em><b><Clock /></b></span>
          <span className="x-tz-row"><em>Mine · {site.city}</em><b><Clock zone={site.timeZone} /></b></span>
          <span className="x-tz-bar" aria-hidden="true"><i /></span>
        </span>
        <span className="x-tz-foot">
          <span className="x-tz-where">Clients in <b data-x-cycle={JSON.stringify(["Australia", "the US", "the UK", "Canada", "the Netherlands", "the UAE", "Pakistan"])}>Australia</b></span>
          <span className="x-tz-go">Pick a time that suits you <Arrow /></span>
        </span>
      </a>
      <a href="#about-intro" className="x-scroll" aria-label="Scroll down"><i /></a>
    </section>
  );
}

/* ---------- 2. Statement: the short version ---------- */
function Statement() {
  return (
    <section id="about-intro" className="x-statement x-dark" aria-labelledby="x-st-title">
      <Mono className="x-st-label">The short version</Mono>
      <h2 id="x-st-title" className="x-st-text" data-x-scrub-words>
        Most businesses don&apos;t have a lead problem. They have a leak problem. I find where buyers slip away, then build the ads, pages, CRM and follow-up that turn them into booked calls and sales.
      </h2>
      <div className="x-st-foot">
        <Mono>One person. One system.<br />No hand-offs.</Mono>
        <div>
          <p>I run the ads, build the website or funnel, set up the CRM, write the follow-up and report the numbers. One person owns every step, so nothing falls between three agencies.</p>
          <Line href="#about">Who you&apos;d work with</Line>
        </div>
      </div>
    </section>
  );
}

/* ---------- 3. Marquee ---------- */
function Marquee() {
  const words = ["Ads", "Websites", "CRM", "Automation"];
  const row = (k: string) => (
    <div className="x-mq-row" aria-hidden={k !== "a" || undefined} key={k}>
      {words.map((w) => (
        <span key={w}><b>{w}</b><i>+</i></span>
      ))}
    </div>
  );
  return (
    <section className="x-marquee x-dark" aria-label="Ads, websites, CRM, automation">
      <Mono className="x-mq-top">Focused system.<br />Measured results.</Mono>
      <div className="x-mq" data-x-marquee>{["a", "b", "c"].map(row)}</div>
      <Mono className="x-mq-bot">✦ From click to customer</Mono>
    </section>
  );
}

/* ---------- Stripe wipe between chapters ---------- */
function Wipe({ to }: { to: "light" | "dark" }) {
  return (
    <div className={`x-wipe x-wipe-${to}`} data-x-wipe aria-hidden="true">
      {Array.from({ length: 9 }, (_, i) => <i key={i} style={css({ "--i": i })} />)}
    </div>
  );
}

/* ---------- 4. Key facts ---------- */
const earn = [
  { n: "Excelerate You", v: 110 },
  { n: "Cabinets Liquidators", v: 80 },
  { n: "Done By One", v: 70 },
];
function Facts() {
  return (
    <section id="facts" className="x-facts x-light" aria-labelledby="x-facts-title">
      <h2 id="x-facts-title" className="x-h2 x-center" data-x-split>Proof, not <em className="x-it">promises</em></h2>
      <p className="x-sub x-center">Three numbers you can check,<br />then the work behind them.</p>
      <div className="x-cards" data-x-cards>
        <article className="x-card x-card-dark">
          <Mono>Three client projects</Mono>
          <span className="x-card-earn" aria-hidden="true">
            {earn.map((e, i) => (
              <span key={e.n} style={css({ "--v": e.v / 110, "--i": i })}><i /><em>{e.n}</em><b>${e.v}K+</b></span>
            ))}
          </span>
          <p>Total earnings across Excelerate You, Cabinets Liquidators and Done By One.</p>
          <b data-count>$260K+</b>
        </article>
        <article className="x-card x-card-map" data-x-map>
          <div className="x-map-head">
            <Mono>Where my clients are</Mono>
            <Mono className="x-map-live"><i />Run from Islamabad</Mono>
          </div>
          <canvas className="x-map-cv" aria-hidden="true" />
          <div className="x-map-foot">
            <p className="x-map-big"><b data-x-map-n>64+</b><span>companies worked with</span></p>
            <p><b>17+</b><span>of them in the US</span></p>
            <p><b>7</b><span>countries · 7 years</span></p>
            <ul className="x-map-cc" aria-label="Countries">
              {[["us", "United States"], ["ca", "Canada"], ["uk", "United Kingdom"], ["au", "Australia"], ["nl", "Netherlands"], ["ae", "UAE"], ["pk", "Pakistan"]].map(([k, n]) => <li key={k} data-cc={k}><i />{n}</li>)}
            </ul>
          </div>
        </article>
      </div>
      <ul className="x-creds" aria-label="Credentials">
        {credentials.map((c) => <li key={c}>{/Upwork/.test(c) ? <a href={site.upwork} target="_blank" rel="noopener" className="x-ext">{c}</a> : c}</li>)}
      </ul>
      <div className="x-brands" aria-label="Brands worked with">
        <div className="x-brands-track">
          {[...brands, ...brands].map((b, i) => <span key={i} aria-hidden={i >= brands.length || undefined}>{b}</span>)}
        </div>
      </div>
    </section>
  );
}

/* ---------- 5. Selected work: horizontal on desktop ---------- */
type Card = {
  key: string; name: string; tag: string; dek: string; res?: string; href?: string; ac: string;
  kind: "photo" | "browser" | "stat" | "mockup"; img?: { src: string; w: number; h: number; alt: string }; stat?: { big: string; small: string; k: string };
};
const work: Card[] = [
  { key: "ey", href: "/work/excelerate-you", name: "Excelerate You", tag: "Coaching · With Graydots", ac: "#9B8CFF", kind: "photo", dek: "Funnels, Facebook ads, webinar setup and CRM.", res: "$110K+ total earnings · 200+ clients · 120 days", img: { src: "/images/work/m22.webp", w: 900, h: 714, alt: "Excelerate You landing page on a laptop" } },
  { key: "cl", href: "/work/cabinets-liquidators", name: "Cabinets Liquidators", tag: "Retail · With Graydots", ac: "#F2C14E", kind: "browser", dek: "Website, paid marketing, CRO and CRM.", res: "$80K+ total earnings in 90 days", img: { src: "/images/work/real-cabinets.webp", w: 1100, h: 587, alt: "Cabinets Liquidators homepage" } },
  { key: "sk", href: "/work/smog-king", name: "Smog King", tag: "Automotive education · US", ac: "#ff9f2e", kind: "mockup", img: { src: "/work/mockups/smog-king-mockup.webp", w: 1600, h: 1000, alt: "Smog King website on desktop and mobile" }, dek: "GoHighLevel account and organic funnels built from day one, plus the setter and closer copy.", res: "6,798 leads captured" },
  { key: "mo", href: "/work/monash-demolition", name: "Monash Demolition", tag: "Demolition · Australia", ac: "#e0473c", kind: "mockup", img: { src: "/work/mockups/monash-demolition-mockup.webp", w: 1600, h: 1000, alt: "Monash Demolition website on desktop" }, dek: "Lead system set up from scratch: fixed the broken website form, wired it into GoHighLevel and ran Google Ads.", res: "~34 quote requests and calls a month" },
  { key: "fo", href: "/work/forge-demolition", name: "Forge Demolition", tag: "Demolition · Australia", ac: "#FF7A59", kind: "mockup", img: { src: "/work/mockups/forge-demolition-mockup.webp", w: 1600, h: 1000, alt: "Forge Demolition website on desktop and mobile" }, dek: "Lead system set up from scratch: Google Ads, GoHighLevel pipeline and instant follow-up.", res: "60 quote requests a month" },
  { key: "db", href: "/work/done-by-one", name: "Done By One", tag: "SaaS · With Graydots", ac: "#5FD38D", kind: "browser", dek: "Strategy, branding, funnels, CRM and automation.", res: "$70K+ total earnings · 150+ clients · 60%+ repeat", img: { src: "/images/work/real-donebyone.webp", w: 1100, h: 865, alt: "Done By One demo booking page" } },
  { key: "rg", href: "/work/rouge-ink-ora-studios", name: "Rouge Ink / Ora Studios", tag: "Beauty studio · US", ac: "#E58BB0", kind: "mockup", img: { src: "/work/mockups/rouge-ink-ora-studios-mockup.webp", w: 1600, h: 1000, alt: "Rouge Ink / Ora Studios website on desktop and mobile" }, dek: "GoHighLevel set up, with a flow passing contacts into Flodesk.", res: "GoHighLevel to Flodesk" },
  { key: "nl", href: "/work/next-lvl-peptides", name: "Next LVL Peptides", tag: "E-commerce", ac: "#6FD3C1", kind: "mockup", img: { src: "/work/mockups/next-lvl-peptides-mockup.webp", w: 1600, h: 1000, alt: "Next LVL Peptides website on desktop and mobile" }, dek: "Homepage built in GoHighLevel from a Figma design, with Stripe payments.", res: "Homepage + Stripe payments" },
  { key: "pe", href: "/work/pro-elite-service", name: "Pro Elite Service", tag: "Legal documents", ac: "#B9C4F5", kind: "mockup", img: { src: "/work/mockups/pro-elite-service-mockup.webp", w: 1600, h: 1000, alt: "Pro Elite Service website on desktop and mobile" }, dek: "Case studies page built in GoHighLevel.", res: "Case studies page" },
  { key: "rp", name: "Raf Power", tag: "Solar · Australia", ac: "#ff6a3d", kind: "browser", dek: "Instant quote funnel for a solar installer, built with the Graydots team.", res: "Quote funnel", img: { src: "/images/work/real-rafpower.webp", w: 1100, h: 676, alt: "Raf Power solar website with an instant quote form" } },
  { key: "km", name: "Kingsmen", tag: "Luxury transport · US", ac: "#c9a96e", kind: "browser", dek: "Website for an elite protection and luxury transport company, built with the Graydots team.", res: "Brand website", img: { src: "/images/work/real-kingsmen.webp", w: 1100, h: 625, alt: "Kingsmen website: elite protection, luxury transportation" } },
  { key: "fh", name: "Fast Home Buyer", tag: "Real estate", ac: "#4d7cff", kind: "browser", dek: "Cash offer lead page with the form above the fold, built with the Graydots team.", res: "Lead page", img: { src: "/images/work/real-fasthome.webp", w: 1100, h: 763, alt: "Fast Home Buyer cash offer page" } },
];

// Projects without a screenshot show their real result as type, never a drawn interface.
export function StatArt({ big, small, k }: { big: string; small: string; k: string }) {
  return (
    <span className="x-stat-art">
      <span className="x-stat-rings" aria-hidden="true"><i /><i /><i /></span>
      <span className="x-stat-k">{k}</span>
      <b data-count>{big}</b>
      <span className="x-stat-s">{small}</span>
    </span>
  );
}

function WorkMedia({ w }: { w: Card }) {
  return (
    <>
      {w.kind === "photo" && w.img && <img className="x-wm-img" src={w.img.src} width={w.img.w} height={w.img.h} alt="" loading="lazy" decoding="async" />}
      {w.kind === "browser" && w.img && (
        <span className="x-bw">
          <span className="x-bw-bar"><i /><i /><i /><em>{w.name}</em></span>
          <img src={w.img.src} width={w.img.w} height={w.img.h} alt="" loading="lazy" decoding="async" />
        </span>
      )}
      {w.kind === "mockup" && w.img && (
        <span className="x-wm-mock">
          <img src={w.img.src} width={w.img.w} height={w.img.h} alt={w.img.alt} loading="lazy" decoding="async" />
        </span>
      )}
      {w.kind === "stat" && w.stat && <StatArt {...w.stat} />}
      <Mono className="x-wcard-tag">{w.tag}</Mono>
    </>
  );
}

function Work() {
  return (
    <section id="work" className="x-work x-light" aria-labelledby="x-work-title" data-x-work>
      <div className="x-work-bar" aria-hidden="true"><i data-x-work-bar /></div>
      <div className="x-work-track" data-x-work-track>
        <div className="x-work-intro">
          <h2 id="x-work-title" className="x-h2" data-x-blur>Selected work &amp; results</h2>
          <Mono className="x-work-hint">Twelve projects · Eleven niches</Mono>
          <Mono className="x-swipe-hint" aria-hidden="true">Swipe to see all 12 →</Mono>
        </div>
        <div className="x-work-row">
        {work.map((w) => (
          <article key={w.key} className="x-wcard" data-x-cursor={w.href ? "View" : ""} style={css({ "--ac": w.ac })}>
            {w.href ? (
              <a href={w.href} className={`x-wcard-media x-wm-${w.kind}`} tabIndex={-1} aria-hidden="true"><WorkMedia w={w} /></a>
            ) : (
              <div className={`x-wcard-media x-wm-${w.kind}`} aria-hidden="true"><WorkMedia w={w} /></div>
            )}
            <h3>{w.name}</h3>
            <p>{w.dek}</p>
            <div className="x-wcard-foot">
              {w.res ? <Mono className="x-wcard-res">{w.res}</Mono> : <span />}
              {w.href ? <Line href={w.href}>Explore project<span className="x-sr">: {w.name}</span></Line> : <Mono className="x-wcard-gd">Built with Graydots</Mono>}
            </div>
          </article>
        ))}
        </div>
        <div className="x-work-end">
          <p>Coaching, retail, SaaS, solar, real estate. The niche changes. The system doesn&apos;t.</p>
          <Line href="#contact">Get a free mockup</Line>
        </div>
      </div>
    </section>
  );
}

/* ---------- Video testimonials ---------- */
// Five frames. Each real video from content.ts (videoTestimonials) fills one; until then the frame says so.
function Testimonials() {
  const slots = Array.from({ length: Math.max(5, videoTestimonials.length) }, (_, i) => videoTestimonials[i]);
  return (
    <section id="clients" className="x-vt x-light" aria-labelledby="x-vt-title" data-x-vt>
      <div className="x-vt-head">
        <Mono>Clients, on camera</Mono>
        <h2 id="x-vt-title" className="x-h2" data-x-split>Don&apos;t take <em className="x-it">my word</em> for it.</h2>
        <p className="x-sub">Unscripted videos from the people<br />I&apos;ve built for. Press play.</p>
      </div>
      <ol className="x-vt-row" data-x-cards>
        {slots.map((v, i) => (
          <li key={i} className={v ? "x-vt-card" : "x-vt-card is-soon"} style={css({ "--i": i })}>
            {v ? (
              <>
                <video src={v.src} poster={v.poster} preload="none" playsInline controls aria-label={`${v.name}, ${v.company}`} />
                <div className="x-vt-meta"><p>&ldquo;{v.quote}&rdquo;</p><Mono>{v.name} · {v.company}</Mono></div>
              </>
            ) : (
              <>
                <span className="x-vt-wave" aria-hidden="true">{Array.from({ length: 18 }, (_, k) => <i key={k} style={css({ "--k": k })} />)}</span>
                <span className="x-vt-play" aria-hidden="true"><Arrow /></span>
                <div className="x-vt-meta"><Mono>Client video 0{i + 1}</Mono><Mono className="x-dim">Coming soon</Mono></div>
              </>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ---------- 6. Services: the six words break, the core appears, cards orbit ---------- */
const services: { h: string; p: string; ic: string; href?: string; go: [string, string][] }[] = [
  { h: "Ads that ring", p: "Google and Meta ads aimed at people ready to buy now, tracked all the way to the sale.", ic: "ads", go: [["Google Ads", "/services/google-ads"], ["Meta Ads", "/services/meta-ads"]] },
  { h: "Websites that convert", p: "Fast pages and funnels that say one thing clearly, with a form that actually delivers.", ic: "web", go: [["Websites", "/services/websites"]] },
  { h: "A CRM that never forgets", p: "GoHighLevel set up properly: one pipeline, every lead, every stage, nothing lost in an inbox.", ic: "crm", go: [["GoHighLevel CRM", "/services/gohighlevel"]] },
  { h: "Follow-up in seconds", p: "Instant text and email, AI chat and DM replies, day or night, so the lead talks to you first.", ic: "auto", go: [["Automation", "/services/automation"]] },
  { h: "AI that works while you sleep", p: "AI chat, voice and text-back agents that answer every lead in seconds, qualify them and book the call, plus custom AI tools built into your workflow.", ic: "ai", go: [["AI Solutions", "/services/ai-solutions"]] },
  { h: "Know exactly what to fix next", p: "I show your team how to get more leads and run them efficiently with the right CRM, automation and AI, then guide you while you do it.", ic: "consult", href: "/services/growth-systems-consulting", go: [["Consulting", "/services/growth-systems-consulting"]] },
];

function Icon({ k }: { k: string }) {
  const d = (i: number) => css({ "--k": i });
  return (
    <svg className={`x-sic x-sic-${k}`} viewBox="0 0 48 48" aria-hidden="true">
      {k === "ads" && <>{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx="24" cy="24" r={4 + i * 4.5} style={d(i)} />)}<circle className="x-sic-dot" cx="24" cy="24" r="1.4" /></>}
      {k === "web" && <>{[0, 1, 2, 3].map((i) => <rect key={i} x={6 + i * 3} y={8 + i * 3} width={36 - i * 6} height={32 - i * 6} rx="2" style={d(i)} />)}</>}
      {k === "crm" && <>{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${8 + i * 5.3} 40V${36 - [6, 14, 10, 22, 18, 28, 24][i]}`} style={d(i)} />)}</>}
      {k === "auto" && <>{[0, 1, 2, 3].map((i) => <path key={i} d={`M${24 - 4 - i * 4} 8a${4 + i * 4} ${4 + i * 4} 0 1 0 ${0.01} 0`} transform={`rotate(${i * 30} 24 24)`} style={d(i)} />)}</>}
      {k === "ai" && <><g className="x-sic-star">{[0, 1, 2].map((i) => <path key={i} d={`M24 ${6 + i * 5}Q${25.5 + i * 0.6} ${22.5 - i * 0.4} ${42 - i * 5} 24Q${25.5 + i * 0.6} ${25.5 + i * 0.4} 24 ${42 - i * 5}Q${22.5 - i * 0.6} ${25.5 + i * 0.4} ${6 + i * 5} 24Q${22.5 - i * 0.6} ${22.5 - i * 0.4} 24 ${6 + i * 5}Z`} />)}</g><circle className="x-sic-tw" cx="38" cy="10" r="2.5" style={d(0)} /><circle className="x-sic-tw" cx="10" cy="38" r="1.8" style={d(1)} /></>}
    </svg>
  );
}

function Services() {
  const words = ["Ads", "Websites", "CRM", "Automation", "AI", "Consulting"];
  return (
    <section id="services" className="x-svc x-dark" aria-labelledby="x-svc-title" data-x-svc>
      <div className="x-svc-stage" data-x-svc-stage>
        <Mono className="x-svc-label">Services<a href="/services" className="x-svc-all">See all {serviceSlugs.length} services →</a></Mono>
        <canvas className="x-core" data-x-core aria-hidden="true" />
        <h2 id="x-svc-title" className="x-svc-words" data-x-svc-words>
          {words.map((w) => (
            <span key={w} className="x-svc-w">{w.split("").map((c, i) => <span key={i} className="x-ch">{c}</span>)}</span>
          ))}
        </h2>
        <ul className="x-svc-cards" data-x-svc-cards>
          {services.map((s, i) => (
            <li key={s.h} className="x-scard" style={css({ "--i": i })}>
              <div>
                <h3><a href={s.go[0][1]}>{s.h}</a></h3>
                <p>{s.p}</p>
                <p className="x-scard-go">{s.go.map(([t, h]) => <a key={h} href={h}>{t} <span aria-hidden="true">→</span></a>)}</p>
              </div>
              {s.ic === "consult" ? <ConsultViz /> : <Icon k={s.ic} />}
            </li>
          ))}
        </ul>
        <div className="x-svc-foot">
          <Mono>✦ Six parts. One system.</Mono>
          <Line href={bookingHref} book="x_services">Book a free call</Line>
        </div>
      </div>
    </section>
  );
}

/* ---------- 7. The work, in short (instead of testimonials, until real ones arrive) ---------- */
const notes = [
  { slug: "excelerate-you", n: "Excelerate You", w: "Coaching", t: "Funnels, social media, video editing, UI design, CRM, Facebook ads and the webinar setup, with the strategy behind them. $110K+ total earnings and 200+ clients in 120 days." },
  { slug: "smog-king", n: "Smog King", w: "Automotive education · US", t: "A coach who teaches people to open their own smog check stations, through courses and mentorship. I built the GoHighLevel account from day one and the organic funnels that feed it, then wrote the SMS and email copy for the phone setter, DM setter and closer. 6,798 leads captured through the CRM and organic funnels I built." },
  { slug: "rouge-ink-ora-studios", n: "Rouge Ink / Ora Studios", w: "Beauty studio · US", t: "Set up GoHighLevel and built a flow that passes every new contact straight into Flodesk, so no enquiry sits unanswered." },
  { slug: "done-by-one", n: "Done By One", w: "SaaS", t: "Strategy, branding, content, CRM setup, SaaS selling, UI design, funnels and automation. $70K+ total earnings, 150+ clients and 60%+ repeat clients." },
  { slug: "next-lvl-peptides", n: "Next LVL Peptides", w: "E-commerce", t: "Built the homepage in GoHighLevel from the Figma design and connected Stripe payments." },
  { slug: "cabinets-liquidators", n: "Cabinets Liquidators", w: "Retail", t: "Website and web design, paid marketing, KPI tracking, lead generation, conversion rate optimisation and CRM setup. $80K+ total earnings in 90 days." },
  { slug: "pro-elite-service", n: "Pro Elite Service", w: "Legal documents", t: "Built a case studies page in GoHighLevel that shows the work before asking for the enquiry." },
  { slug: "monash-demolition", n: "Monash Demolition", w: "Demolition · Australia", t: "Set up from scratch. The website form looked fine but a broken reCAPTCHA meant it never delivered. I fixed it, wired it into GoHighLevel by webhook, ran Google Ads and set up a Monday lead report. Around 34 quote requests and calls a month, from Google Ads alone." },
  { slug: "forge-demolition", n: "Forge Demolition", w: "Demolition · Australia", t: "Set up from scratch: Google Ads bringing in quote requests, a GoHighLevel pipeline to track every one and automated follow-up so no lead goes cold. 60 quote requests a month, from Google Ads alone." },
];

function Notes() {
  return (
    <section id="notes" className="x-notes x-light" aria-labelledby="x-notes-title" data-x-notes data-x-cursor="">
      <div className="x-notes-head">
        <h2 id="x-notes-title" className="x-h2" data-x-split>Every client, <em className="x-it">every niche</em></h2>
        <p className="x-sub">Nine businesses, nine different markets.<br />What I actually did for each.</p>
      </div>
      <hr className="x-rule" />
      <div className="x-notes-body">
        <div className="x-notes-list" role="tablist" aria-label="Clients">
          {notes.map((n, i) => (
            <button key={n.n} type="button" role="tab" id={`x-tab-${i}`} aria-selected={i === 0} aria-controls={`x-note-${i}`} tabIndex={i === 0 ? 0 : -1} data-x-note-btn={i}><span>{n.n}</span><em>{n.w}</em><Arrow /></button>
          ))}
        </div>
        <div className="x-notes-panels">
          {notes.map((n, i) => (
            <div key={n.n} id={`x-note-${i}`} role="tabpanel" aria-labelledby={`x-tab-${i}`} className={i === 0 ? "x-note is-on" : "x-note"} data-x-note={i}>
              <Mono className="x-note-niche">{n.w}</Mono>
              <p className="x-note-t">{n.t.split(" ").map((wd, k) => <span key={k} style={css({ "--k": k })}>{wd} </span>)}</p>
              <div className="x-note-foot">
                <Mono>{n.n}</Mono>
                <Line href={`/work/${n.slug}`}>Read the case study<span className="x-sr">: {n.n}</span></Line>
              </div>
            </div>
          ))}
          <div className="x-notes-ctrl">
            <button type="button" data-x-note-prev aria-label="Previous client">←</button>
            <button type="button" data-x-note-next aria-label="Next client">→</button>
            <Line href={bookingHref} book="x_notes">Become a client</Line>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 8. Builds in motion: a curved ribbon ---------- */
function Ribbon() {
  return (
    <section className="x-ribbon x-light" aria-labelledby="x-rib-title" data-x-ribbon>
      <div className="x-rib-pin">
      <Mono className="x-rib-label">Websites, funnels and client lead systems · Some built with the Graydots team</Mono>
      <h2 id="x-rib-title" className="x-rib-words" aria-label="Built to convert">
        <span data-x-rib-a>Built to</span>
        <span data-x-rib-b>convert</span>
      </h2>
      <div className="x-rib-track" data-x-rib-track>
        {[...builds, ...builds].map((b, i) => (
          <figure key={i} className={`x-rib-card${b.mock ? " x-rib-mock" : ""}`} aria-hidden={i >= builds.length || undefined}>
            <img src={b.src} width={b.w} height={b.h} alt={i < builds.length ? b.alt : ""} loading="lazy" decoding="async" />
            <figcaption><b>{b.name}</b> {b.what}</figcaption>
          </figure>
        ))}
      </div>
      <div className="x-rib-foot">
        <Mono>Pages, funnels and lead systems,<br />for clients across seven countries.</Mono>
        <Line href={bookingHref} book="x_ribbon">Get one built for you</Line>
      </div>
      </div>
    </section>
  );
}

/* ---------- 9. About: the only photo on the page ---------- */
function About() {
  return (
    <section id="about" className="x-about x-dark" aria-labelledby="x-about-title">
      <div className="x-about-grid">
        <figure className="x-about-ph" data-x-reveal-img>
          <img src="/x/bw-700.webp" width={700} height={700} alt={`Portrait of ${site.name}`} loading="lazy" decoding="async" />
          <figcaption><Mono>{site.fullName}</Mono><Mono>{site.city}, {site.country}</Mono></figcaption>
        </figure>
        <div className="x-about-copy">
          <Mono>About me</Mono>
          <h2 id="x-about-title" className="x-h2" data-x-split>Hi, I&apos;m Sufyan.</h2>
          <p className="x-lede">
            I set up the ads, build the pages, wire the CRM and write the follow-up myself. When something breaks, the person who built it is the person who fixes it.
          </p>
          <p className="x-lede x-dim">
            Over seven years I&apos;ve worked with 64+ companies across seven countries, 17+ of them in the US: coaching, SaaS, e-commerce, retail, automotive education, demolition, solar and more. Some directly, some through Graydots and other agencies.
          </p>
          <dl className="x-about-facts">
            <div><dt>Certified</dt><dd>HubSpot Digital Marketing<br />HubSpot Social Media Marketing</dd></div>
            <div><dt>Upwork</dt><dd><a href={site.upwork} target="_blank" rel="noopener" className="x-ext">Rising Talent<br />100% Job Success <Arrow /></a></dd></div>
            <div><dt>Local time</dt><dd>{site.city}<br /><Clock zone={site.timeZone} /></dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}


/* ---------- Round 3: capabilities index (Halo-style list) ---------- */
const caps = [
  { n: "Get found", t: "Be the first business they see.", items: ["Google Ads", "Meta Ads", "SEO", "Local SEO & Google Business Profile", "Content marketing", "Social media management"] },
  { n: "Convert", t: "Turn the visit into an enquiry.", items: ["Web design", "Landing pages & funnels", "WordPress", "Webflow", "GoHighLevel sites & funnels", "E-commerce & Stripe", "Conversion rate optimisation"] },
  { n: "Follow up", t: "Answer in seconds. Book the call.", items: ["GoHighLevel CRM", "SMS & email automation", "AI agents & chatbots", "ManyChat DM automation", "Email marketing", "Webhooks & integrations"] },
  { n: "Brand & measure", t: "Look the part. Know your numbers.", items: ["Branding", "UI/UX design", "Video editing", "KPI dashboards", "Tracking & analytics", "Weekly lead reports"] },
];
// A hologram: a projector beams the active group onto a floating glass panel,
// while a ring of every skill orbits it. Groups cycle on their own; click to pick one.
function Caps() {
  const all = caps.flatMap((c, gi) => c.items.map((it) => ({ it, gi })));
  return (
    <section className="x-caps x-dark" aria-labelledby="x-caps-title" data-x-holo>
      <div className="x-caps-head">
        <Mono className="x-dim">Full capabilities</Mono>
        <h2 id="x-caps-title" className="x-h2" data-x-split>Everything a lead <em className="x-it">touches.</em></h2>
        <p className="x-lede x-dim">If it sits between a stranger and a sale, I build it. Pick one piece, or hand me the whole system.</p>
      </div>
      <div className="x-holo">
        <div className="x-holo-tabs" role="tablist" aria-label="Capability groups">
          {caps.map((c, i) => (
            <button key={c.n} type="button" role="tab" id={`x-holot-${i}`} aria-selected={i === 0} aria-controls={`x-holop-${i}`} tabIndex={i === 0 ? 0 : -1} className="x-holo-tab" data-x-holo-tab={i}>
              <span className="x-holo-no">0{i + 1}</span>
              <span className="x-holo-tn">{c.n}</span>
              <em>{c.t}</em>
              <i className="x-holo-prog" aria-hidden="true" />
            </button>
          ))}
        </div>
        <div className="x-holo-stage" data-x-holo-stage>
          <div className="x-holo-ring" aria-hidden="true">
            <div className="x-holo-spin">
              {all.map((a, i) => (
                <span key={a.it} data-g={a.gi} style={css({ "--a": `${(i * 360) / all.length}deg` })}>{a.it}</span>
              ))}
            </div>
          </div>
          <div className="x-holo-beam" aria-hidden="true" />
          <div className="x-holo-base" aria-hidden="true"><i /><i /><i /></div>
          <div className="x-holo-panel" data-x-holo-core>
            {caps.map((c, i) => (
              <div key={c.n} id={`x-holop-${i}`} role="tabpanel" aria-labelledby={`x-holot-${i}`} className={i === 0 ? "x-holo-p is-on" : "x-holo-p"} data-x-holo-p={i}>
                <Mono>0{i + 1} / 04 · {c.n}</Mono>
                <h3>{c.t}</h3>
                <ul>{c.items.map((it, k) => <li key={it} style={css({ "--k": k })}>{it}</li>)}</ul>
              </div>
            ))}
            <span className="x-holo-scan" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Round 3: why me (six reasons, every one checkable) ---------- */
const reasons = [
  { t: "One person, the whole system", b: "Ads, site, CRM and follow-up built by the same person. Nothing gets lost between three agencies blaming each other." },
  { t: "Leads, not likes", b: "I judge the work by quotes, calls and sales. Clicks and impressions are only useful if they turn into those." },
  { t: "Replies in seconds", b: "Every new enquiry gets an SMS and email straight away, at any hour, so the first business to answer is yours." },
  { t: "I hunt the leaks first", b: "Broken forms, slow replies, leads parked in an inbox. On one account the website form had quietly stopped sending anything. Leaks get fixed before a cent more goes on ads." },
  { t: "Numbers you can read", b: "A plain weekly report: what came in, what it cost, where it went. No dashboard you need a manual for." },
  { t: "Proven in 7 countries", b: "64+ companies in seven years: the US, Canada, the UK, Australia, the Netherlands, the UAE and Pakistan. 100% job success on Upwork." },
];
// Little line pictures, drawn in when the grid appears, then gently alive.
const whyIc = [
  <g key="0"><path className="d" pathLength={1} d="M28 28L11 13M28 28L45 13M28 28L11 43M28 28L45 43" /><circle className="d" pathLength={1} cx="28" cy="28" r="5" /><circle className="n" cx="11" cy="13" r="3.5" /><circle className="n" cx="45" cy="13" r="3.5" /><circle className="n" cx="45" cy="43" r="3.5" /><circle className="n" cx="11" cy="43" r="3.5" /></g>,
  <g key="1"><path className="d" pathLength={1} d="M8 14h40L34 30v11l-12 6V30z" /><circle className="drop" cx="28" cy="6" r="2.5" /><circle className="drop drop2" cx="20" cy="6" r="2" /><circle className="drop drop3" cx="36" cy="6" r="2" /></g>,
  <g key="2"><circle className="d" pathLength={1} cx="28" cy="31" r="17" /><path className="d" pathLength={1} d="M23 7h10M28 7v7M42 17l3-3" /><path className="hand" d="M28 31V19" /></g>,
  <g key="3"><path className="d" pathLength={1} d="M4 16h30a12 12 0 0 1 12 12v6M4 26h28a4 4 0 0 1 4 4v4" /><path className="d" pathLength={1} d="M34 34h14" /><circle className="drip" cx="41" cy="38" r="2.2" /></g>,
  <g key="4"><path className="d" pathLength={1} d="M6 48h44" /><path className="bar" d="M13 45V34" /><path className="bar" d="M23 45V26" /><path className="bar" d="M33 45V30" /><path className="bar bar-a" d="M43 45V14" /></g>,
  <g key="5"><circle className="d" pathLength={1} cx="28" cy="28" r="19" /><path className="d" pathLength={1} d="M9 28h38M28 9c7 7 7 31 0 38M28 9c-7 7-7 31 0 38" /><circle className="pin" cx="17" cy="19" r="2" /><circle className="pin" cx="38" cy="22" r="2" /><circle className="pin" cx="33" cy="36" r="2" /><circle className="pin" cx="20" cy="34" r="2" /><circle className="pin" cx="41" cy="31" r="2" /></g>,
];
function Why() {
  return (
    <section className="x-why x-light" aria-labelledby="x-why-title">
      <div className="x-why-head">
        <h2 id="x-why-title" className="x-h2" data-x-split>Why owners hire&nbsp;me</h2>
        <p className="x-sub">Six reasons to hire one person<br />instead of an agency.</p>
      </div>
      <ol className="x-why-grid" data-x-cards data-x-spot>
        {reasons.map((r, i) => (
          <li key={r.t} style={css({ "--i": i })}>
            <div className="x-why-top">
              <span className="x-why-no">0{i + 1}</span>
              <svg className="x-why-ic" viewBox="0 0 56 56" aria-hidden="true">{whyIc[i]}</svg>
            </div>
            <h3>{r.t}</h3>
            <p>{r.b}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ---------- Round 3: process, four cards that fan out on scroll (MWG-style) ---------- */
const steps = [
  { n: "Lead-leak check", tag: "Free", b: "We look at where your enquiries come from today and where they slip away. You leave with notes either way." },
  { n: "Audit and plan", tag: "Plan", b: "I go through your ads, site, forms, CRM and follow-up, then show you what to fix first and why." },
  { n: "Build and launch", tag: "Build", b: "Ads, pages, the GoHighLevel pipeline and the automations, connected end to end and tested with real enquiries." },
  { n: "Report and improve", tag: "Every week", b: "A lead report every week, and changes based on what actually turned into sales, not on clicks." },
];
// Line drawings for the four steps: a leak found, a plan, a system wired up, a line that climbs.
const procIc = [
  <g key="0"><path d="M10 20h60a12 12 0 0 1 12 12v8" /><path d="M10 32h54a6 6 0 0 1 6 6v2" /><path d="M66 40h20" /><circle className="x-pi-drip" cx="76" cy="50" r="3" /><circle className="x-pi-ring" cx="76" cy="44" r="16" /></g>,
  <g key="1"><rect x="14" y="10" width="56" height="62" rx="4" /><path d="M24 26h26M24 38h34M24 50h20" /><path className="x-pi-tick" d="M80 36l8 8 18-20" /></g>,
  <g key="2"><circle cx="16" cy="40" r="7" /><circle cx="60" cy="16" r="7" /><circle cx="60" cy="64" r="7" /><circle cx="104" cy="40" r="7" /><path className="x-pi-flow" d="M23 40L53 16M23 40L53 64M67 16L97 40M67 64L97 40" /></g>,
  <g key="3"><path d="M8 70h104" /><path className="x-pi-flow" d="M10 62L36 50L56 56L80 30L110 12" /><circle cx="110" cy="12" r="4" /></g>,
];
function Process() {
  return (
    <section id="process" className="x-proc x-light" aria-labelledby="x-proc-title" data-x-proc>
      <div className="x-proc-pin">
        <div className="x-proc-head">
          <Mono>How it works</Mono>
          <h2 id="x-proc-title" className="x-h2" data-x-split>Four steps. No surprises.</h2>
        </div>
        <ol className="x-proc-deck">
          {steps.map((s, i) => (
            <li key={s.n} className="x-pcard" data-x-pcard={i} style={css({ "--i": i })}>
              <div className="x-pcard-top"><span>0{i + 1}</span><span>{s.tag}</span></div>
              <svg className="x-pcard-ic" viewBox="0 0 120 80" aria-hidden="true">{procIc[i]}</svg>
              <h3>{s.n}</h3>
              <p>{s.b}</p>
            </li>
          ))}
        </ol>
        <div className="x-proc-foot"><Line href={bookingHref} book="x_process">Start with step one</Line></div>
      </div>
    </section>
  );
}

/* ---------- Round 3: industries ---------- */
type Ind = { n: string; h: string; path: string[]; proof?: string };
const inds: Ind[] = [
  { n: "Coaching & courses", h: "Funnels and webinars that fill themselves.", path: ["Meta Ads", "Funnel + webinar sign-up", "Reminders and replays", "Sales calls booked"], proof: "Excelerate You: $110K+ total earnings and 200+ clients in 120 days. Smog King: the GoHighLevel account behind a smog check station mentorship program, rebuilt." },
  { n: "SaaS", h: "Demos booked, trials followed up.", path: ["Ads + content", "Landing page + demo booking", "Onboarding emails", "KPI dashboard"], proof: "Done By One: $70K+ total earnings, 150+ clients and 60%+ repeat clients, built with the Graydots team." },
  { n: "E-commerce & retail", h: "A storefront that sells, then follows up.", path: ["Meta Ads + email", "Store + Stripe checkout", "Follow-up emails", "Sales tracking"], proof: "Cabinets Liquidators: $80K+ total earnings in 90 days. Next LVL Peptides: GoHighLevel store with Stripe." },
  { n: "Construction & trades", h: "Every call and form answered, even on site.", path: ["Google Ads", "Form into GoHighLevel", "Instant SMS + email", "Monday lead report"], proof: "Two demolition companies, 90+ quote requests a month combined, from Google Ads alone. Monash Demolition and Forge Demolition, Australia." },
  { n: "Local services", h: "The first business to answer gets the customer.", path: ["Google Ads + Business Profile", "Calls and forms in one pipeline", "Missed-call text back", "Weekly lead report"] },
  { n: "Real estate", h: "Appraisal requests booked straight into the calendar.", path: ["Meta + Google Ads", "Appraisal landing page", "Auto-reply with booking link", "Long-term nurture emails"], proof: "Fast Home Buyer cash offer page and real estate investor deal pages, built with the Graydots team." },
  { n: "Solar & energy", h: "Leads qualified before your rep picks up the phone.", path: ["Meta Ads lead forms", "Landing page with qualifying questions", "SMS follow-up + booking", "Pipeline by stage"], proof: "Raf Power: solar quote funnel in Australia, built with the Graydots team." },
  { n: "Professional services", h: "Trust first, then the enquiry.", path: ["Google Ads + SEO", "Case studies page + form", "Instant reply + booking", "Pipeline by case type"], proof: "Pro Elite Service: case studies page built in GoHighLevel." },
  { n: "Finance", h: "Applications sorted and followed up the same day.", path: ["Google + Meta Ads", "Application form into the CRM", "Routed by type + SMS reply", "Weekly report"], proof: "CMG Financial: loan lead page, built with the Graydots team." },
];
function Industries() {
  return (
    <section id="industries" className="x-ind x-dark" aria-labelledby="x-ind-title" data-x-ind data-x-cursor="">
      <div className="x-ind-head">
        <Mono className="x-dim">Who I build for</Mono>
        <h2 id="x-ind-title" className="x-h2" data-x-split>Pick your industry.</h2>
        <p className="x-lede x-dim">Nine examples, not a limit. If people find you, ask you something and then buy, the same system works. It is only tuned to how your customers decide.</p>
      </div>
      <div className="x-ind-grid">
        {inds.map((d, i) => (
          <div key={d.n} className={i === 0 ? "x-ind-item is-on" : "x-ind-item"} data-x-ind-item={i}>
            <button type="button" className="x-ind-btn" id={`x-indb-${i}`} aria-expanded={i === 0} aria-controls={`x-indp-${i}`} data-x-ind-btn={i}>
              <span className="x-ind-no">0{i + 1}</span>
              <span className="x-ind-n">{d.n}</span>
              <Arrow />
            </button>
            <div className="x-ind-panel" id={`x-indp-${i}`} role="region" aria-labelledby={`x-indb-${i}`}>
              <div className="x-ind-in">
                <Mono className="x-dim">The system for {d.n.toLowerCase()}</Mono>
                <h3>{d.h}</h3>
                <ol className="x-ind-path">
                  {d.path.map((st, k) => (
                    <li key={st} style={css({ "--k": k })}>
                      <i />
                      <span className="x-mono">{["Find", "Capture", "Follow up", "Measure"][k]}</span>
                      <b>{st}</b>
                    </li>
                  ))}
                </ol>
                {d.proof ? <p className="x-ind-proof"><em>Proof</em>{d.proof}</p> : <p className="x-ind-proof x-ind-proof-n"><em>Plan</em>Built from the same four parts as every system on this page.</p>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- Round 3: FAQ ---------- */
export const faqX = [
  ...faq,
  { q: "Do you do SEO as well?", a: "Yes: on-page SEO, local SEO and Google Business Profile, alongside the ads. Ads bring calls this week. SEO builds the enquiries that keep coming without a click cost." },
];
function Faq() {
  return (
    <section id="faq" className="x-faq x-dark" aria-labelledby="x-faq-title">
      <div className="x-faq-head">
        <h2 id="x-faq-title" className="x-h2" data-x-split>Questions</h2>
        <p className="x-lede x-dim">Straight answers. Anything else, ask me on the call.</p>
      </div>
      <div className="x-faq-list">
        {faqX.map((f) => (
          <details key={f.q} className="x-qa">
            <summary><span>{f.q}</span><i aria-hidden="true" /></summary>
            <div className="x-qa-a"><p>{f.a}</p></div>
          </details>
        ))}
      </div>
    </section>
  );
}

/* ---------- 10. Contact ---------- */
const offers = [
  { k: "audit", t: "Free lead-leak audit", b: "Your ads, site, forms and follow-up checked. You get the list of where buyers slip away." },
  { k: "mockup", t: "Free website mockup", b: "A homepage mockup that shows how your site could turn more visits into enquiries." },
  { k: "flow", t: "Free lead-flow map", b: "A flowchart of how every enquiry should move through your business, from first click to booked call." },
  { k: "crm", t: "Free CRM review", b: "Your pipeline reviewed stage by stage, with what to fix so no lead sits untouched." },
  { k: "auto", t: "Free automation plan", b: "Which follow-ups to automate first, what they should say and when they should go out." },
];
function Contact() {
  return (
    <section id="contact" className="x-contact x-dark" aria-labelledby="x-ct-title" data-x-cursor="Hold">
      <canvas className="x-field x-field-soft" data-x-field="soft" aria-hidden="true" />
      <Mono className="x-ct-label">Free, no strings</Mono>
      <div className="x-ct-head">
        <h2 id="x-ct-title" className="x-ct-title" data-x-split>Your first win is <em className="x-it">on me.</em></h2>
        <a href={bookingHref} target="_blank" rel="noopener" data-book="x_round" className="x-round" data-x-mag>
          <span className="x-sr">Book a free call</span>
          <svg viewBox="0 0 200 200" aria-hidden="true">
            <defs><path id="x-circ" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" /></defs>
            <text textLength="500" lengthAdjust="spacing"><textPath href="#x-circ" textLength="500" lengthAdjust="spacing">Book a free call ✦ Book a free call ✦ Book a free call ✦</textPath></text>
          </svg>
          <span className="x-round-c"><Arrow /></span>
        </a>
      </div>
      <ol className="x-offers" data-x-cards>
        {offers.map((o, i) => (
          <li key={o.t} style={css({ "--i": i })}>
            <a href="#free-audit" data-offer={o.k} className="x-offer">
              <span className="x-offer-no">0{i + 1}</span>
              <h3>{o.t}</h3>
              <p>{o.b}</p>
              <span className="x-offer-go">Claim it <Arrow /></span>
            </a>
          </li>
        ))}
      </ol>
      <div className="x-af-wrap" id="free-audit">
        <div className="x-af-intro">
          <Mono className="x-dim">Claim yours</Mono>
          <h3>Tell me about your business. I&apos;ll do the digging.</h3>
          <p>Send your website and a few details. I&apos;ll go through it properly and email you what you picked, with no call needed unless you want one.</p>
        </div>
        <AuditForm id="audit-form" />
      </div>
      <div className="x-ct-grid">
        <div className="x-ct-links">
          <Line href={bookingHref} book="x_contact">Book a free call</Line>
          <Line href={`mailto:${site.email}?subject=${encodeURIComponent("Project enquiry")}`}>Discuss your project</Line>
        </div>
        <div className="x-ct-info">
          <Mono>Email</Mono>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <Mono>Based in</Mono>
          <span>{site.city}, {site.country}</span>
          <Mono>Elsewhere</Mono>
          <span className="x-ct-social">
            <a href={site.linkedin} target="_blank" rel="me noopener">LinkedIn</a>
            <a href={site.upwork} target="_blank" rel="me noopener">Upwork</a>
          </span>
        </div>
        <p className="x-ct-offer">Pick one, or ask for all five. You keep everything I send, even if we never work together.</p>
      </div>
      <div className="x-cal" id="book-call" data-x-cursor="">
        <div className="x-cal-head">
          <Mono>Pick a time · 15 minutes · Free</Mono>
          <p>Choose a slot that suits you. Times show in your own time zone, and the invite lands in your inbox straight away.</p>
        </div>
        <Booker variant="inline" lazy />
      </div>
    </section>
  );
}

export function Foot() {
  return (
    <footer className="x-foot x-dark">
      <nav className="x-foot-nav" aria-label="Footer">
        <div>
          <p className="x-mono x-dim">Services</p>
          <ul>
            {serviceSlugs.map((s) => <li key={s}><a href={`/services/${s}`}>{serviceNames[s]}</a></li>)}
          </ul>
        </div>
        <div>
          <p className="x-mono x-dim">Where I work</p>
          <ul>
            {countrySlugs.map((s) => <li key={s}><a href={`/locations/${s}`}>{countryNames[s]}</a></li>)}
            <li><a href="/locations/australia/melbourne">Melbourne</a></li>
          </ul>
        </div>
        <div>
          <p className="x-mono x-dim">Site</p>
          <ul>
            <li><a href="/about">About Mian Sufyan Rauf</a></li>
            <li><a href="/services">All services</a></li>
            <li><a href="/industries">Industries</a></li>
            <li><a href="/guides">Guides</a></li>
            <li><a href="/#work">Case studies</a></li>
            <li><a href="/#book-call">Book a free call</a></li>
            <li><a href="/privacy">Privacy policy</a></li>
          </ul>
        </div>
        <div>
          <p className="x-mono x-dim">Profiles</p>
          <ul>
            <li><a href={site.linkedin} target="_blank" rel="me noopener">LinkedIn</a></li>
            <li><a href={site.upwork} target="_blank" rel="me noopener">Upwork</a></li>
            <li><a href={site.instagram} target="_blank" rel="me noopener">Instagram</a></li>
            <li><a href={site.facebook} target="_blank" rel="me noopener">Facebook</a></li>
            <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
          </ul>
        </div>
      </nav>
      <div className="x-foot-row">
        <span>© 2026 {site.fullName}</span>
        <span className="x-foot-time">{site.city} <Clock zone={site.timeZone} /> <i aria-hidden="true">·</i> <VisitorTime /></span>
        <span className="x-foot-links">
          <a href="#x-title" className="x-top">Back to top ↑</a>
        </span>
      </div>
      <p className="x-foot-name" aria-hidden="true" data-x-foot>
        {"Sufyan Rauf".split("").map((c, i) => <span key={i} style={css({ "--i": i })}>{c === " " ? "\u00a0" : c}</span>)}
      </p>
    </footer>
  );
}

export function XPage() {
  return (
    <div className="x">
      <Nav />
      <main id="main">
        <Hero />
        <Statement />
        <Marquee />
        <Services />
        <Wipe to="light" />
        <Facts />
        <Work />
        {videoTestimonials.length >= 2 && <Testimonials />}
        <Wipe to="dark" />
        <Caps />
        <Industries />
        <Wipe to="light" />
        <Notes />
        <Ribbon />
        <Process />
        <Why />
        <Wipe to="dark" />
        <About />
        <Faq />
        <Contact />
      </main>
      <Foot />
    </div>
  );
}
