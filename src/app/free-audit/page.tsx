import Script from "next/script";
import { XDoc } from "@/components/x/XDoc";
import { AuditForm } from "@/components/x/AuditForm";
import { pageMeta } from "@/seo/meta";
import { ID, breadcrumbs, faqPage, graph, webPage } from "@/seo/schema";
import type { Faq, Section } from "@/seo/types";

// The page cold emails link to: one form, what they get, and the proof, nothing else in the way.
const path = "/free-audit";
const title = "Free Website & Lead Audit | Mian Sufyan Rauf";
const description =
  "Send your website and a few details. Mian Sufyan Rauf will review your ads, site, CRM and follow-up and email you a free audit, mockup or lead-flow map.";
export const metadata = pageMeta(path, title, description);

const sections: Section[] = [
  {
    h2: "What you can ask for",
    blocks: [
      {
        t: "ul",
        items: [
          "Lead-leak audit: your ads, website, forms and follow-up checked, with a list of where buyers slip away",
          "Homepage mockup: a mockup of how your homepage could turn more visits into enquiries",
          "Lead-flow map: a flowchart of how every enquiry should move through your business, from first click to booked call",
          "CRM review: your pipeline checked stage by stage, with what to fix so no lead sits untouched",
          "Automation plan: which follow-ups to automate first, what they should say and when they should go out",
        ],
      },
      { t: "p", text: "Pick one or ask for all of them. You keep everything I send, even if we never work together." },
    ],
  },
  {
    h2: "How it works",
    blocks: [
      {
        t: "steps",
        items: [
          { name: "Send your details", body: "Your website, your business and what you'd like. It takes about a minute." },
          { name: "I review your business", body: "I go through your site, forms and anything else you share, the same way I start every client project." },
          { name: "You get it by email", body: "Your audit, mockup or map arrives in your inbox. No call needed." },
          { name: "Talk it through, if you want", body: "If something stands out, book a free 15-minute call and we'll go over it together." },
        ],
      },
    ],
  },
  {
    h2: "See work for businesses like yours",
    blocks: [
      {
        t: "p",
        text: "Real projects with real results: [Monash Demolition](/work/monash-demolition) and [Forge Demolition](/work/forge-demolition) in construction, [Smog King](/work/smog-king) and [Excelerate You](/work/excelerate-you) in coaching, and [Cabinets Liquidators](/work/cabinets-liquidators) in retail. Or start from [your industry](/industries) and see what I build for businesses like yours.",
      },
      { t: "p", text: "Want to see everything I do first? Here are [all my services](/services)." },
    ],
  },
];

const faq: Faq[] = [
  { q: "Is it really free?", a: "Yes. There's no catch and no card. It's how I show what I can do before anyone spends money." },
  { q: "Do I have to get on a call?", a: "No. Everything arrives by email. A call is there if you want one, not required." },
  { q: "What do you need from me?", a: "Your website, your business name and an email address. A phone number and a line about where your leads come from help, but they're optional." },
  { q: "Will you add me to a mailing list?", a: "No. I'll use your details to send what you asked for and reply to you, nothing else." },
];

export default function FreeAudit() {
  const crumbs = [{ name: "Free audit", path }];
  const ld = graph(webPage(path, title, description, "WebPage", { about: { "@id": ID.business } }), faqPage(path, faq), breadcrumbs(crumbs));
  return (
    <>
      <XDoc
        cta={{ label: "Start my free audit", href: "#free-audit" }}
        crumbs={crumbs}
        eyebrow="Free, no strings"
        h1="Get a free audit of your website and lead flow"
        lede="Send your website and a few details. I'll go through your ads, site, CRM and follow-up properly, and email you what I find."
        sections={sections}
        faq={faq}
        faqTitle="Free audit: questions"
        ld={ld}
        book="x_free_audit"
        before={<div className="x-af-doc"><AuditForm id="free-audit" tone="light" /></div>}
      />
      <Script src="/motion/x.js" strategy="afterInteractive" />
      <Script src="/motion/svc3d.js" strategy="afterInteractive" />
    </>
  );
}
