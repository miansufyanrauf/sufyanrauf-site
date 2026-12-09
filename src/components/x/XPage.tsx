import Link from "next/link";
import { bookingHref, brands, builds, credentials, faq, site } from "@/content";
import { Clock, VisitorTime } from "@/components/Clock";

/*
 * sufyanrauf.com, next version (built at /preview).
 * Monochrome chapters, dark and light, joined by a stripe wipe. Two set-pieces: the hero field you can play with
 * and the services core where the four words break apart. Everything else stays calm.
 * Every number comes from content.ts / CLAUDE.md. No testimonials until real ones exist.
 */

const css = (o: Record<string, string | number>) => o as React.CSSProperties;
const Arrow = () => <svg className="x-arr" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" /></svg>;

function Mono({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <p className={`x-mono ${className}`}>{children}</p>;
}

function Line({ href, children, book, ext }: { href: string; children: React.ReactNode; book?: string; ext?: boolean }) {
  return (
    <a href={href} className="x-line-link" data-book={book} {...(ext ? { target: "_blank", rel: "noopener" } : {})}>
      <span>{children}</span>
      <Arrow />
    </a>
  );
}

/* ---------- Nav + menu ---------- */
function Nav() {
  return (
    <>
      <header className="x-nav" data-x-nav>
        <Link href="/preview" className="x-logo" aria-label={`${site.name}, home`}>
          <svg viewBox="0 0 28 20" aria-hidden="true"><path d="M2 15c2.2 2 9 2.4 9-1.8C11 9 2.5 11 2.5 6.4 2.5 2.6 8.6 2.3 10.6 4.2M15 18V2.5h5.2a4.2 4.2 0 0 1 0 8.4H15m5.2 0L26 18" /></svg>
          <span>Sufyan Rauf</span>
        </Link>
        <div className="x-nav-r">
          <a href={bookingHref} data-book="x_nav" className="x-pill x-pill-solid" data-x-mag>Let&apos;s talk</a>
          <button type="button" className="x-pill" data-x-menu-btn data-x-mag aria-expanded="false" aria-controls="x-menu">
            <span>Menu</span><i aria-hidden="true" />
          </button>
        </div>
      </header>
      <div id="x-menu" className="x-menu" data-x-menu hidden>
        <nav aria-label="Main">
          {[["Work", "#work"], ["Results", "#facts"], ["Services", "#services"], ["Process", "#process"], ["About", "#about"], ["FAQ", "#faq"], ["Contact", "#contact"]].map(([t, h], i) => (
            <a key={t} href={h} data-x-menu-link style={css({ "--i": i })}><sup>0{i + 1}</sup>{t}</a>
          ))}
        </nav>
        <div className="x-menu-foot">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <span>{site.city}, <Clock zone={site.timeZone} /></span>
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
  { slug: "excelerate-you", big: "$110K+", t: "total earnings, 200+ clients", who: "Excelerate You · Coaching" },
  { slug: "monash-demolition", big: "~34", t: "enquiries and calls a month", who: "Monash Demolition · Construction" },
  { slug: "done-by-one", big: "60%+", t: "repeat clients, 150+ clients", who: "Done By One · SaaS" },
  { slug: "cabinets-liquidators", big: "$80K+", t: "total earnings in 90 days", who: "Cabinets Liquidators · Retail" },
];

function Hero() {
  return (
    <section className="x-hero x-dark" aria-labelledby="x-title" data-x-hero data-x-cursor="Hold">
      <canvas className="x-field" data-x-gl aria-hidden="true" />
      <p className="x-hero-id x-mono"><span>{site.name}</span><i aria-hidden="true" data-x-lead-home />Lead generation for any business that sells</p>
      <h1 id="x-title" className="x-h1">
        <span className="x-sr">{site.name}, lead generation specialist. Built to bring leads, book calls, fill calendars and close sales.</span>
        <span className="x-h1-l" aria-hidden="true"><span>Built to</span></span>
        <span className="x-h1-l x-rot" data-x-rot aria-hidden="true">
          {rotating.map((w, i) => <span key={w} className={i === 0 ? "is-on" : ""}>{w.split("").map((c, k) => <span key={k} className="x-rc" style={css({ "--k": k })}>{c === " " ? "\u00a0" : c}</span>)}</span>)}
        </span>
      </h1>
      <div className="x-hero-cta">
        <a href={bookingHref} data-book="x_hero" className="x-hero-btn" data-x-mag>
          <span>Book a free call</span><Arrow />
        </a>
        <a href="#work" className="x-hero-sub">See the work</a>
      </div>
      <div className="x-hero-proofs" data-x-proofs>
        {heroProofs.map((h, i) => (
          <Link key={h.slug} href={`/work/${h.slug}`} className={i === 0 ? "x-hero-proof is-on" : "x-hero-proof"} tabIndex={i === 0 ? 0 : -1} aria-hidden={i === 0 ? undefined : true}>
            <b>{h.big}</b>
            <span>{h.t}<br /><em>{h.who}</em></span>
            <Arrow />
          </Link>
        ))}
      </div>
      <p className="x-hold" aria-hidden="true">
        <span data-x-hold-a><span className="x-hold-fine">Drag to spin</span><span className="x-hold-touch">Tap the light</span></span>
        <span data-x-hold-b>Hold to <b>launch a lead</b></span>
      </p>
      <div className="x-hero-card">
        <div className="x-badge">
          <span className="x-badge-l">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></svg>
            <em>5 countries</em>
          </span>
          <span className="x-badge-r">{site.city}<br /><Clock zone={site.timeZone} /></span>
        </div>
        <p>Ads, websites, GoHighLevel CRM and automations, built as one system that turns clicks into customers.</p>
      </div>
      <a href="#about-intro" className="x-scroll" aria-label="Scroll down"><i /></a>
    </section>
  );
}

/* ---------- 2. Statement ---------- */
function Statement() {
  return (
    <section id="about-intro" className="x-statement x-dark" aria-labelledby="x-st-title">
      <Mono className="x-st-label">About</Mono>
      <h2 id="x-st-title" className="x-st-text" data-x-scrub-words>
        I&apos;m an independent lead generation specialist. I build the system that turns ad clicks into booked calls and paying customers, for businesses in any niche, in Australia, the US, the UK and Canada.
      </h2>
      <div className="x-st-foot">
        <Mono>One person. One system.<br />No hand-offs.</Mono>
        <div>
          <p>My job is simple: every enquiry you pay for gets answered in seconds, followed up and booked, and you can see it all in one place.</p>
          <Line href="#about">More about me</Line>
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
function Facts() {
  return (
    <section id="facts" className="x-facts x-light" aria-labelledby="x-facts-title">
      <h2 id="x-facts-title" className="x-h2 x-center" data-x-split>Proof, not promises</h2>
      <p className="x-sub x-center">Three numbers you can check,<br />then the work behind them.</p>
      <div className="x-cards" data-x-cards>
        <article className="x-card x-card-dark">
          <Mono>One client · One month</Mono>
          <span className="x-card-dots" aria-hidden="true">{Array.from({ length: 34 }, (_, i) => <i key={i} style={css({ "--i": i })} />)}</span>
          <p>Enquiries and calls a month for Monash Demolition, after fixing a form that had silently stopped sending.</p>
          <b data-count>~34</b>
        </article>
        <article className="x-card x-card-mid">
          <Mono>US companies</Mono>
          <span className="x-card-ring"><b data-count>17+</b></span>
          <p>US companies worked with, across ads, funnels and GoHighLevel.</p>
        </article>
        <article className="x-card x-card-dark">
          <Mono>Countries</Mono>
          <svg className="x-card-globe" viewBox="0 0 100 100" aria-hidden="true">
            <circle cx="50" cy="50" r="38" />
            <ellipse cx="50" cy="50" rx="16" ry="38" />
            <ellipse cx="50" cy="50" rx="38" ry="13" />
            <path d="M12 50h76M50 12v76" />
          </svg>
          <p>Australia, the US, the UK, Canada and Pakistan.</p>
          <b data-count>5</b>
        </article>
      </div>
      <ul className="x-creds" aria-label="Credentials">
        {credentials.map((c) => <li key={c}>{c}</li>)}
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
type Card = { slug: string; name: string; dek: string; res?: string; img?: { src: string; w: number; h: number; alt: string }; big?: string; tag: string };
const work: Card[] = [
  { slug: "excelerate-you", name: "Excelerate You", tag: "Coaching · With Graydots", dek: "Funnels, Facebook ads, webinar and CRM.", res: "$110K+ total earnings · 200+ clients · 120 days", img: { src: "/images/work/m22.webp", w: 900, h: 714, alt: "Excelerate You landing page on a laptop" } },
  { slug: "monash-demolition", name: "Monash Demolition", tag: "Construction · Australia", dek: "Found the broken form, wired it into GoHighLevel, relaunched Google Ads and added Meta Ads.", big: "~34", res: "enquiries and calls a month" },
  { slug: "cabinets-liquidators", name: "Cabinets Liquidators", tag: "Retail · With Graydots", dek: "Website, paid marketing, CRO and CRM.", res: "$80K+ total earnings in 90 days", img: { src: "/images/work/real-cabinets.webp", w: 1100, h: 587, alt: "Cabinets Liquidators homepage" } },
  { slug: "smog-king", name: "Smog King", tag: "GoHighLevel ops · US", dek: "Audited and mapped every workflow in the GoHighLevel account, rebuilt them and rewrote the setter and closer copy.", big: "GHL", res: "whole account rebuilt" },
  { slug: "done-by-one", name: "Done By One", tag: "SaaS · With Graydots", dek: "Strategy, branding, funnels, CRM and automation.", res: "$70K+ total earnings · 150+ clients · 60%+ repeat", img: { src: "/images/work/real-donebyone.webp", w: 1100, h: 865, alt: "Done By One demo booking page" } },
  { slug: "forged-demolition", name: "Forged Demolition", tag: "Construction · Australia", dek: "Ads, a GoHighLevel pipeline and automated follow-up for every new lead.", big: "~60", res: "leads a month" },
];

function Work() {
  return (
    <section id="work" className="x-work x-light" aria-labelledby="x-work-title" data-x-work>
      <div className="x-work-bar" aria-hidden="true"><i data-x-work-bar /></div>
      <div className="x-work-track" data-x-work-track>
        <div className="x-work-intro">
          <h2 id="x-work-title" className="x-h2" data-x-blur>Selected work &amp; results</h2>
          <Mono className="x-work-hint">Scroll to explore · {work.length} projects</Mono>
        </div>
        {work.map((w) => (
          <article key={w.slug} className="x-wcard" data-x-cursor="View">
            <Link href={`/work/${w.slug}`} className="x-wcard-media" tabIndex={-1} aria-hidden="true">
              {w.img ? (
                <img src={w.img.src} width={w.img.w} height={w.img.h} alt="" loading="lazy" decoding="async" />
              ) : (
                <span className="x-wcard-type"><b>{w.big}</b><em>{w.res}</em></span>
              )}
              <Mono className="x-wcard-tag">{w.tag}</Mono>
            </Link>
            <h3>{w.name}</h3>
            <p>{w.dek}</p>
            <div className="x-wcard-foot">
              {w.img && w.res ? <Mono className="x-wcard-res">{w.res}</Mono> : <span />}
              <Line href={`/work/${w.slug}`}>Explore project<span className="x-sr">: {w.name}</span></Line>
            </div>
          </article>
        ))}
        <div className="x-work-end">
          <p>Those are the highlights. Next: every client, and exactly what I did for each.</p>
          <Line href="#notes">Every client, in short</Line>
        </div>
      </div>
    </section>
  );
}

/* ---------- 6. Services: the four words break, the core appears, cards orbit ---------- */
const services = [
  { h: "Ads that ring", p: "Google and Meta ads aimed at people ready to buy now, tracked all the way to the sale.", ic: "ads" },
  { h: "Websites that convert", p: "Fast pages and funnels that say one thing clearly, with a form that actually delivers.", ic: "web" },
  { h: "A CRM that never forgets", p: "GoHighLevel set up properly: one pipeline, every lead, every stage, nothing lost in an inbox.", ic: "crm" },
  { h: "Follow-up in seconds", p: "Instant text and email, AI chat and DM replies, day or night, so the lead talks to you first.", ic: "auto" },
];

function Icon({ k }: { k: string }) {
  return (
    <svg className="x-sic" viewBox="0 0 48 48" aria-hidden="true">
      {k === "ads" && <>{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx="24" cy="24" r={4 + i * 4.5} />)}</>}
      {k === "web" && <>{[0, 1, 2, 3].map((i) => <rect key={i} x={6 + i * 3} y={8 + i * 3} width={36 - i * 6} height={32 - i * 6} rx="2" />)}</>}
      {k === "crm" && <>{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${8 + i * 5.3} 40V${36 - [6, 14, 10, 22, 18, 28, 24][i]}`} />)}</>}
      {k === "auto" && <>{[0, 1, 2, 3].map((i) => <path key={i} d={`M${24 - 4 - i * 4} 8a${4 + i * 4} ${4 + i * 4} 0 1 0 ${0.01} 0`} transform={`rotate(${i * 30} 24 24)`} />)}</>}
    </svg>
  );
}

function Services() {
  const words = ["Ads", "Websites", "CRM", "Automation"];
  return (
    <section id="services" className="x-svc x-dark" aria-labelledby="x-svc-title" data-x-svc>
      <div className="x-svc-stage" data-x-svc-stage>
        <Mono className="x-svc-label">Services</Mono>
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
                <h3>{s.h}</h3>
                <p>{s.p}</p>
              </div>
              <Icon k={s.ic} />
            </li>
          ))}
        </ul>
        <div className="x-svc-foot">
          <Mono>✦ Four parts. One system.</Mono>
          <Line href={bookingHref} book="x_services">Book a free call</Line>
        </div>
      </div>
    </section>
  );
}

/* ---------- 7. The work, in short (instead of testimonials, until real ones arrive) ---------- */
const noteSlugs = ["smog-king", "monash-demolition", "next-lvl-peptides", "rouge-ink-ora-studios", "forged-demolition", "pro-elite-service"];
const notes = [
  { n: "Smog King", w: "United States", t: "Ops manager for the whole GoHighLevel account. I audited and mapped every workflow, rebuilt them into a clean structure and rewrote the SMS and email copy for the phone setter, DM setter and closer." },
  { n: "Monash Demolition", w: "Construction · Australia", t: "The website form looked fine but a broken reCAPTCHA meant it never delivered. I fixed it, wired it straight into GoHighLevel by webhook, relaunched Google Ads, added Meta Ads and set up a Monday lead report." },
  { n: "Next LVL Peptides", w: "E-commerce", t: "Built the homepage in GoHighLevel from the Figma design and connected Stripe payments." },
  { n: "Rouge Ink / Ora Studios", w: "United States", t: "Set up GoHighLevel and built a flow that passes every new contact straight into Flodesk." },
  { n: "Forged Demolition", w: "Construction · Australia", t: "The same lead system: ads bringing in enquiries, a GoHighLevel pipeline to track every one, and automated follow-up so no lead goes cold. Around 60 leads a month." },
  { n: "Pro Elite Service", w: "Legal document services", t: "Built a case studies page in GoHighLevel." },
];

function Notes() {
  return (
    <section id="notes" className="x-notes x-light" aria-labelledby="x-notes-title" data-x-notes data-x-cursor="">
      <div className="x-notes-head">
        <h2 id="x-notes-title" className="x-h2" data-x-split>The work, in short</h2>
        <p className="x-sub">What I actually did,<br />client by client.</p>
      </div>
      <hr className="x-rule" />
      <div className="x-notes-body">
        <div className="x-notes-list" role="tablist" aria-label="Clients">
          {notes.map((n, i) => (
            <button key={n.n} type="button" role="tab" id={`x-tab-${i}`} aria-selected={i === 0} aria-controls={`x-note-${i}`} tabIndex={i === 0 ? 0 : -1} data-x-note-btn={i}>{n.n}<Arrow /></button>
          ))}
        </div>
        <div className="x-notes-panels">
          {notes.map((n, i) => (
            <div key={n.n} id={`x-note-${i}`} role="tabpanel" aria-labelledby={`x-tab-${i}`} className={i === 0 ? "x-note is-on" : "x-note"} data-x-note={i}>
              <p className="x-note-t">{n.t}</p>
              <div className="x-note-foot">
                <Mono>{n.n} · {n.w}</Mono>
                <Line href={`/work/${noteSlugs[i]}`}>Read the case study<span className="x-sr">: {n.n}</span></Line>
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
      <Mono className="x-rib-label">Funnels, websites and pages · Some built with the Graydots team</Mono>
      <h2 id="x-rib-title" className="x-rib-words" aria-label="Built to convert">
        <span data-x-rib-a>Built to</span>
        <span data-x-rib-b>convert</span>
      </h2>
      <div className="x-rib-track" data-x-rib-track>
        {[...builds, ...builds].map((b, i) => (
          <figure key={i} className="x-rib-card" aria-hidden={i >= builds.length || undefined}>
            <img src={b.src} width={b.w} height={b.h} alt={i < builds.length ? b.alt : ""} loading="lazy" decoding="async" />
            <figcaption><b>{b.name}</b> {b.what}</figcaption>
          </figure>
        ))}
      </div>
      <div className="x-rib-foot">
        <Mono>Pages, funnels and dashboards,<br />built for clients across five countries.</Mono>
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
            I&apos;ve worked with 17+ US companies and with businesses in Australia, the UK and Canada: coaching, SaaS, e-commerce, retail, construction and more. Some of the biggest projects here were built with the team at Graydots.
          </p>
          <dl className="x-about-facts">
            <div><dt>Certified</dt><dd>HubSpot Digital Marketing<br />HubSpot Social Media Marketing</dd></div>
            <div><dt>Upwork</dt><dd>Rising Talent<br />100% Job Success</dd></div>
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
function Caps() {
  return (
    <section className="x-caps x-dark" aria-labelledby="x-caps-title">
      <div className="x-caps-head">
        <Mono className="x-dim">Full capabilities</Mono>
        <h2 id="x-caps-title" className="x-h2" data-x-split>Everything a lead touches.</h2>
        <p className="x-lede x-dim">If it sits between a stranger and a sale, I build it. Pick one piece, or hand me the whole system.</p>
      </div>
      <ol className="x-caps-list" data-x-cards>
        {caps.map((c, i) => (
          <li key={c.n} className="x-cap" style={css({ "--i": i })}>
            <span className="x-cap-no">0{i + 1}</span>
            <div className="x-cap-name">
              <h3>{c.n}</h3>
              <p>{c.t}</p>
            </div>
            <ul className="x-cap-items">
              {c.items.map((it) => <li key={it}>{it}</li>)}
            </ul>
          </li>
        ))}
      </ol>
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
  { t: "Proven in 5 countries", b: "17+ US companies, plus businesses in Australia, the UK, Canada and Pakistan. 100% job success on Upwork." },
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
  { n: "Coaching & courses", h: "Funnels and webinars that fill themselves.", path: ["Meta Ads", "Funnel + webinar sign-up", "Reminders and replays", "Sales calls booked"], proof: "Excelerate You: $110K+ total earnings and 200+ clients in 120 days, built with the Graydots team." },
  { n: "SaaS", h: "Demos booked, trials followed up.", path: ["Ads + content", "Landing page + demo booking", "Onboarding emails", "KPI dashboard"], proof: "Done By One: $70K+ total earnings, 150+ clients and 60%+ repeat clients, built with the Graydots team." },
  { n: "E-commerce & retail", h: "A storefront that sells, then follows up.", path: ["Meta Ads + email", "Store + Stripe checkout", "Follow-up emails", "Sales tracking"], proof: "Cabinets Liquidators: $80K+ total earnings in 90 days. Next LVL Peptides: GoHighLevel store with Stripe." },
  { n: "Construction & trades", h: "Every call and form answered, even on site.", path: ["Google + Meta Ads", "Form into GoHighLevel", "Instant SMS + email", "Monday lead report"], proof: "Monash Demolition: around 34 enquiries and calls a month. Forged Demolition: around 60 leads a month." },
  { n: "Local services", h: "The first business to answer gets the customer.", path: ["Google Ads + Business Profile", "Calls and forms in one pipeline", "Missed-call text back", "Weekly lead report"], proof: "Smog King: the whole GoHighLevel account audited and rebuilt, setter and closer copy rewritten." },
  { n: "Real estate", h: "Appraisal requests booked straight into the calendar.", path: ["Meta + Google Ads", "Appraisal landing page", "Auto-reply with booking link", "Long-term nurture emails"], proof: "Fast Home Buyer cash offer page and real estate investor deal pages, built with the Graydots team." },
  { n: "Solar & energy", h: "Leads qualified before your rep picks up the phone.", path: ["Meta Ads lead forms", "Landing page with qualifying questions", "SMS follow-up + booking", "Pipeline by stage"], proof: "Raf Power: solar quote funnel in Australia, built with the Graydots team." },
  { n: "Professional services", h: "Trust first, then the enquiry.", path: ["Google Ads + SEO", "Case studies page + form", "Instant reply + booking", "Pipeline by case type"], proof: "Pro Elite Service: case studies page built in GoHighLevel." },
  { n: "Finance", h: "Applications sorted and followed up the same day.", path: ["Google + Meta Ads", "Application form into the CRM", "Routed by type + SMS reply", "Weekly report"], proof: "CMG Financial: loan lead page, built with the Graydots team." },
];
function Industries() {
  return (
    <section className="x-ind x-dark" aria-labelledby="x-ind-title" data-x-ind data-x-cursor="">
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
const faqX = [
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
function Contact() {
  return (
    <section id="contact" className="x-contact x-dark" aria-labelledby="x-ct-title" data-x-cursor="Hold">
      <canvas className="x-field x-field-soft" data-x-field="soft" aria-hidden="true" />
      <Mono className="x-ct-label">Let&apos;s get your leads booked</Mono>
      <div className="x-ct-head">
        <h2 id="x-ct-title" className="x-ct-title" data-x-split>Ready to stop losing leads?</h2>
        <a href={bookingHref} data-book="x_round" className="x-round" data-x-mag aria-label="Book a free call">
          <svg viewBox="0 0 200 200" aria-hidden="true">
            <defs><path id="x-circ" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" /></defs>
            <text textLength="500" lengthAdjust="spacing"><textPath href="#x-circ" textLength="500" lengthAdjust="spacing">Book a free call ✦ Book a free call ✦ Book a free call ✦</textPath></text>
          </svg>
          <span className="x-round-c"><Arrow /></span>
        </a>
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
        </div>
        <p className="x-ct-offer">On the free call I look at your ads, your website and your follow-up, and show you where enquiries are slipping away. You keep the plan, even if we never work together.</p>
      </div>
      <div className="x-cal" id="book-call" data-x-cursor="">
        <div className="x-cal-head">
          <Mono>Pick a time · 30 minutes · Free</Mono>
          <p>Choose a slot that suits you. It shows in your own time zone.</p>
        </div>
        <div id="cal-inline" className="x-cal-frame">
          <p className="cal-fallback">Loading the calendar… If it doesn&apos;t appear, <a href={site.cal.url} target="_blank" rel="noopener">open it on Cal.com</a>.</p>
        </div>
      </div>
    </section>
  );
}

function Foot() {
  return (
    <footer className="x-foot x-dark">
      <div className="x-foot-row">
        <span>© {new Date().getFullYear()} {site.fullName}</span>
        <span className="x-foot-time">{site.city} <Clock zone={site.timeZone} /> <i aria-hidden="true">·</i> <VisitorTime /></span>
        <a href="#x-title" className="x-top">Back to top ↑</a>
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
        <Wipe to="light" />
        <Facts />
        <Work />
        <Notes />
        <Ribbon />
        <Wipe to="dark" />
        <Industries />
        <Services />
        <Caps />
        <Wipe to="light" />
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
