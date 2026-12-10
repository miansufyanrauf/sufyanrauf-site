import Script from "next/script";
import { XDoc } from "@/components/x/XDoc";
import { Mono } from "@/components/x/XPage";
import { AuditForm } from "@/components/x/AuditForm";
import { pageMeta } from "@/seo/meta";
import { ID, U, breadcrumbs, countries, faqPage, graph, webPage } from "@/seo/schema";
import type { Faq, Section } from "@/seo/types";

// One page for every "free ___ audit" and "free mockup" search a service business might make.
// The form sits right under the hero; the sections below say exactly what each free item covers.
const path = "/free-audit";
const title = "Free Google Ads, GHL & Website Audit | Mian Sufyan Rauf";
const description =
  "A free audit by a person, not a tool: your Google or Meta Ads, website, GoHighLevel CRM and follow-up, plus a free homepage mockup or lead-flow map.";
export const metadata = pageMeta(path, title, description);

const offers = [
  { name: "Free lead generation audit", d: "Ads, website, forms and follow-up checked end to end, with a list of where enquiries are lost." },
  { name: "Free Google Ads and Meta Ads audit", d: "Account structure, search terms, tracking and landing pages reviewed, with the waste and the fixes listed." },
  { name: "Free GoHighLevel and CRM audit", d: "Pipeline, workflows and follow-up messages checked stage by stage." },
  { name: "Free website audit and homepage mockup", d: "A conversion review of your site and a mockup of a homepage built to turn visits into enquiries." },
  { name: "Free lead-flow map", d: "A flowchart of how every enquiry should move through your business, from first click to booked job." },
];

const sections: Section[] = [
  {
    h2: "What a free audit covers",
    blocks: [
      { t: "p", text: "Every audit is done by me, Mian Sufyan Rauf, by hand. Not an automated score, not a sales script. I look at your business the way I start every paid project, and you get a written list of what to fix, in order. Pick any of these, or all of them:" },
      { t: "ul", items: offers.map((o) => `${o.name}: ${o.d}`) },
      { t: "p", text: "You keep everything I send, even if we never work together." },
    ],
  },
  {
    h2: "Free Google Ads and Meta Ads audit",
    blocks: [
      { t: "p", text: "I check whether your ads reach people ready to buy, and whether every enquiry they bring is tracked. That means campaign and ad group structure, keywords and the search terms you are actually paying for, negative keywords, audiences on Meta, conversion tracking, and the page each ad lands on." },
      { t: "p", text: "You get the spend that is going nowhere, the tracking gaps that hide what works, and the first changes I'd make. More on how I run accounts: [Google Ads management](/services/google-ads) and [Meta Ads management](/services/meta-ads)." },
    ],
  },
  {
    h2: "Free GoHighLevel and CRM audit",
    blocks: [
      { t: "p", text: "Most CRMs lose leads quietly: a form that doesn't create a contact, a workflow that never fires, a pipeline stage nobody checks. I go through your GoHighLevel account or other CRM stage by stage, test the forms and workflows, and read your follow-up texts and emails." },
      { t: "p", text: "You get a list of what's broken, what's missing and what to automate first. See [GoHighLevel CRM setup](/services/gohighlevel) and [marketing automation](/services/automation)." },
    ],
  },
  {
    h2: "Free website audit and homepage mockup",
    blocks: [
      { t: "p", text: "I review your website the way a customer meets it: on a phone, in a hurry. Is it clear what you do and where? Is there one obvious next step? Does the form actually deliver? How fast does it load?" },
      { t: "p", text: "If you ask for a mockup, I design how your homepage could look and read to turn more visits into enquiries, using your own business, not a template. See [websites and funnels](/services/websites)." },
    ],
  },
  {
    h2: "Free lead-flow map",
    blocks: [
      { t: "p", text: "A one-page flowchart of how every enquiry should move through your business: where it comes from, how fast it gets a reply, who calls, what happens if nobody answers, and how it becomes a booked job. It's the plan I'd build from, and you can use it with anyone." },
    ],
  },
  {
    h2: "Who it's for",
    blocks: [
      { t: "p", text: "Any business that sells a service and lives on enquiries: home services and trades, clinics and dental practices, legal and financial firms, coaches and consultants, agencies, SaaS and e-commerce. I've worked with clients in the US, UK, Canada, Australia, the Netherlands, the UAE and Pakistan. Find [your industry](/industries), or see [the case studies](/#work)." },
    ],
  },
  {
    h2: "How it works",
    blocks: [
      {
        t: "steps",
        items: [
          { name: "Send your details", body: "Your website, your business and what you'd like. It takes about a minute." },
          { name: "I reply within 24 hours", body: "Usually sooner, to confirm and ask anything I need, like view access to your ads or CRM if you want those checked." },
          { name: "You get it by email", body: "Your audit, mockup or map, written so you can act on it with or without me." },
          { name: "Talk it through, if you want", body: "Book a free 15-minute call to go over it. Never required." },
        ],
      },
    ],
  },
];

const faq: Faq[] = [
  { q: "Is the audit really free?", a: "Yes. No card, no contract and no catch. It's how I show what I can do before anyone spends money." },
  { q: "Is it done by a person or a tool?", a: "By me, a person. I use tools to check things like speed and tracking, but every finding is reviewed and written by hand, for your business." },
  { q: "Do you need access to my accounts?", a: "Only for an ads or CRM audit, and only view access. A website audit, mockup or lead-flow map needs nothing but your website address." },
  { q: "How soon will I hear back?", a: "Within 24 hours of sending the form, usually sooner. I'll tell you then when to expect the finished audit." },
  { q: "Do I have to get on a call?", a: "No. Everything arrives by email. A call is there if you want one." },
  { q: "Will you add me to a mailing list?", a: "No. Your details are used to send what you asked for and to reply to you, nothing else." },
];

export default function FreeAudit() {
  const crumbs = [{ name: "Free audit", path }];
  const ld = graph(
    webPage(path, title, description, "WebPage", { about: { "@id": `${U}${path}#service` }, mainEntity: { "@id": `${U}${path}#service` } }),
    {
      "@type": "Service",
      "@id": `${U}${path}#service`,
      name: "Free marketing and lead generation audit",
      serviceType: "Marketing audit",
      description,
      url: `${U}${path}`,
      provider: { "@id": ID.business },
      areaServed: countries.map(([name, code]) => ({ "@type": "Country", name, identifier: code })),
      audience: { "@type": "BusinessAudience", audienceType: "Service businesses" },
      offers: offers.map((o) => ({
        "@type": "Offer",
        name: o.name,
        description: o.d,
        price: "0",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
        url: `${U}${path}`,
      })),
    },
    faqPage(path, faq),
    breadcrumbs(crumbs),
  );
  const form = (
    <section className="x-af-band x-dark" aria-label="Request your free audit">
      <div className="x-af-wrap">
        <div className="x-af-intro">
          <Mono className="x-dim">Claim yours</Mono>
          <h2>Tell me about your business. I&apos;ll do the digging.</h2>
          <p>Send your website and a few details. I&apos;ll reply within 24 hours and email you what you picked, with no call needed unless you want one.</p>
        </div>
        <AuditForm id="free-audit" />
      </div>
    </section>
  );
  return (
    <>
      <XDoc
        cta={{ label: "Start my free audit", href: "#free-audit" }}
        crumbs={crumbs}
        eyebrow="Free, by a person, no strings"
        h1="Free audit of your ads, website and CRM"
        lede="Send your website and I'll go through your ads, site, CRM and follow-up by hand, then email you what's costing you leads. A free homepage mockup or lead-flow map is on the table too."
        sections={sections}
        faq={faq}
        faqTitle="Free audit: questions"
        ld={ld}
        book="x_free_audit"
        visual="scan"
        intro={form}
      />
      <Script src="/motion/x.js" strategy="afterInteractive" />
      <Script src="/motion/svc3d.js" strategy="afterInteractive" />
    </>
  );
}
