import Script from "next/script";
import { XDoc, CaseCards } from "@/components/x/XDoc";
import { pageMeta } from "@/seo/meta";
import { ID, U, breadcrumbs, faqPage, graph, webPage } from "@/seo/schema";
import { servicePrices } from "@/seo/pricing";
import type { Faq, Section } from "@/seo/types";

const path = "/hire-gohighlevel-expert";
const title = "Hire a Freelance GoHighLevel Expert | Mian Sufyan Rauf";
const description =
  "Hire a freelance GoHighLevel expert for CRM setup, workflows, missed-call text-back and lead follow-up. Fixed prices from $149, full lead system from $497.";
const p = servicePrices;

const sections: Section[] = [
  {
    h2: "What you get when you hire me",
    blocks: [
      { t: "p", text: "One person who builds the whole GoHighLevel side of your business and stays reachable after launch. I've done this for 7 years, for 64+ businesses across 7 countries, including service businesses, coaches and agencies." },
      {
        t: "ul",
        items: [
          "CRM and pipelines set up around how you actually sell, from new lead to booked job",
          "Missed-call text-back, so a call you can't answer gets a text within seconds",
          "Automated SMS and email follow-up, reminders and no-show recovery",
          "Facebook lead forms, Google Ads lead forms and website forms flowing straight into the CRM",
          "Calendars and booking links, funnels and landing pages built inside GoHighLevel",
          "A2P 10DLC registration so your texts actually get delivered in the US",
          "A walkthrough recording at handover, so your team knows how it all works",
        ],
      },
    ],
  },
  {
    h2: "Prices",
    blocks: [
      { t: "p", text: "Fixed starting prices, agreed before any work starts. You pay your own GoHighLevel subscription and any ad spend directly." },
      {
        t: "table",
        caption: "Starting prices in USD, one-off setup",
        head: ["What", "From"],
        rows: [
          ["Missed-call text-back setup", "$149"],
          ["Follow-up automations", `$${p.automation.from}`],
          ["GoHighLevel CRM setup", `$${p.gohighlevel.from}`],
          ["Full lead system: website, CRM, text-back and Google Ads setup", `$${p["lead-generation"].from}`],
        ],
      },
      { t: "p", text: "Not sure what you need? Use the [free lead-leak audit](/free-audit) and I'll tell you where leads are slipping before you spend anything." },
    ],
  },
  {
    h2: "Specialist, marketplace gig or text-back app?",
    blocks: [
      { t: "p", text: "All three can work. Here's the honest trade-off, so you can pick the one that fits your business." },
      {
        t: "table",
        caption: "Three ways to get GoHighLevel and follow-up working",
        head: ["", "Cheap marketplace gig", "Text-back app only", "Hiring me"],
        rows: [
          ["Typical price", "$20 to $150 per task", "Monthly fee, often $17 to $79", "From $149 one-off"],
          ["What you get", "One task, done as written", "Missed-call texts, nothing else", "The whole flow from ad to booked job"],
          ["Built around your process", "Rarely", "No", "Yes, mapped with you first"],
          ["Help after launch", "Depends on the seller", "Support tickets", "Free fixes for 14 days, then direct help"],
          ["Time to go live", "Varies", "Same day, text-back only", "1 to 2 days for text-back, about 2 weeks for the full system"],
        ],
      },
      { t: "p", text: "If all you need is one quick text-back on a single number, an app is fine. If leads come from ads, forms, calls and DMs and need to end up as booked jobs, that's a system, and that's what I build." },
    ],
  },
  {
    h2: "How it works",
    blocks: [
      {
        t: "steps",
        items: [
          { name: "Free call", body: "We look at where your leads come from and where they go cold." },
          { name: "Fixed quote", body: "You get a written scope and price. Nothing starts without your yes." },
          { name: "Build", body: "Missed-call text-back is live in 1 to 2 days, a GoHighLevel CRM setup in 3 to 5 days, and a full lead system in about 2 weeks." },
          { name: "Test and hand over", body: "I test every path end to end, then hand over with a walkthrough recording." },
        ],
      },
      { t: "p", text: "Want to understand GoHighLevel first? Read [what to check before hiring a GoHighLevel expert](/guides/hiring-a-gohighlevel-expert), [whether GoHighLevel is worth it](/guides/is-gohighlevel-worth-it) and [how missed-call text-back is set up](/guides/gohighlevel-missed-call-text-back-setup)." },
    ],
  },
];

const faq: Faq[] = [
  { q: "Do I need my own GoHighLevel account?", a: "Yes, you own the account and pay GoHighLevel directly. I build inside it, so nothing is locked to me if we stop working together." },
  { q: "Do you work with agencies?", a: "Yes. I take white-label and overflow GoHighLevel builds for agencies: sub-account setups, snapshots, workflows and A2P registration." },
  { q: "Which countries do you work with?", a: "Clients in the US, Canada, the UK, Australia, the Netherlands and the UAE. Calls are booked in your time zone." },
    { q: "How fast can you start?", a: "Usually within 2 working days of your yes. Text-back setups go live in 1 to 2 days." },
  { q: "What if something breaks after launch?", a: "Anything in my build that breaks is fixed free for 14 days after handover. Message me directly: you deal with the same person who built it, not a support queue." },
];

export const metadata = pageMeta(path, title, description);

export default function HireGhlExpert() {
  const crumbs = [{ name: "Hire a GoHighLevel expert", path }];
  const ld = graph(
    webPage(path, title, description, "WebPage", { author: { "@id": ID.person }, about: { "@id": `${U}${path}#service` } }),
    {
      "@type": "Service",
      "@id": `${U}${path}#service`,
      name: "Freelance GoHighLevel expert: CRM setup, automation and missed-call text-back",
      serviceType: "GoHighLevel CRM setup and marketing automation",
      description,
      url: `${U}${path}`,
      provider: { "@id": ID.person },
      areaServed: "Worldwide",
      offers: [
        { "@type": "Offer", name: "Missed-call text-back setup", price: "149", priceCurrency: "USD" },
        { "@type": "Offer", name: "GoHighLevel CRM setup", price: String(p.gohighlevel.from), priceCurrency: "USD" },
        { "@type": "Offer", name: "Full lead system", price: String(p["lead-generation"].from), priceCurrency: "USD" },
      ],
    },
    faqPage(path, faq),
    breadcrumbs(crumbs),
  );
  return (
    <>
      <XDoc
        crumbs={crumbs}
        eyebrow="GoHighLevel expert for hire"
        h1="Hire a freelance GoHighLevel expert who builds the whole system"
        lede="I set up GoHighLevel so every lead gets answered in seconds, followed up automatically and turned into a booked job. Fixed prices from $149, text-back live in 1 to 2 days."
        sections={sections}
        faq={faq}
        faqTitle="Hiring me: questions"
        ld={ld}
        book="x_hire_ghl"
        after={<CaseCards slugs={["smog-king", "monash-demolition", "forge-demolition"]} title="GoHighLevel systems I built" />}
      />
      <Script src="/motion/x.js" strategy="afterInteractive" />
    </>
  );
}
