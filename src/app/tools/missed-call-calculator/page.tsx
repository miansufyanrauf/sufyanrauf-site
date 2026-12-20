import Script from "next/script";
import { XDoc } from "@/components/x/XDoc";
import { MissedCallCalc } from "@/components/x/MissedCallCalc";
import { PriceList } from "@/components/x/SvcFlow";
import { pageMeta } from "@/seo/meta";
import { U, breadcrumbs, faqPage, graph, webPage } from "@/seo/schema";
import type { Faq, Section } from "@/seo/types";

const path = "/tools/missed-call-calculator";
const title = "Missed Call Cost Calculator | Mian Sufyan Rauf";
const description =
  "Free calculator: enter your missed calls a week, how many would book and your job value, and see what unanswered calls cost your business each month.";
export const metadata = pageMeta(path, title, description);

const sections: Section[] = [
  {
    h2: "How the calculator works",
    blocks: [
      { t: "p", text: "It multiplies three numbers you give it: missed calls per week, the share of those callers who would have booked, and what one customer is worth. Weekly loss times 52, divided by 12, gives the monthly figure. Nothing you type is saved or sent anywhere." },
      { t: "p", text: "The share that would have booked is the number most people guess too high or too low. If you do not know it, look at your answered calls: out of every ten, how many become paying jobs? Use that." },
    ],
  },
  {
    h2: "Why missed calls cost more than they look",
    blocks: [
      { t: "p", text: "Most people who call a business they found online are ringing several. If nobody answers, they rarely wait for a callback; they try the next number. Voicemail does not fix it, because many callers hang up instead of leaving a message." },
      { t: "p", text: "That is why a missed call is not a delay, it is usually a lost job, and why the cheapest fix is to reply straight away. How that works is in [the missed-call text-back guide](/guides/missed-call-text-back), and how it compares with an answering service or AI receptionist is in [this comparison](/guides/missed-call-text-back-vs-answering-service)." },
    ],
  },
  {
    h2: "How to stop losing those calls",
    blocks: [
      {
        t: "steps",
        items: [
          { name: "Text back every missed call", body: "An automatic text names your business and asks what they need, within seconds of the missed call." },
          { name: "Catch the reply in one inbox", body: "Texts, calls and form enquiries land in one CRM inbox on your phone, with the caller saved as a contact." },
          { name: "Give every enquiry an owner", body: "Someone is alerted, and a reminder fires if nobody replies in time." },
          { name: "Follow up the quiet ones", body: "One polite follow-up later in the day wins back people who meant to reply and forgot." },
        ],
      },
      { t: "p", text: "I set this up as part of [marketing automation](/services/automation) and [GoHighLevel CRM setup](/services/gohighlevel)." },
    ],
  },
];

const faq: Faq[] = [
  { q: "Is this calculator accurate?", a: "It is an estimate built only from the numbers you enter. It shows the size of the problem, not a promise of what you will win back." },
  { q: "How do I find how many calls I miss?", a: "Your phone's call log or your phone provider's dashboard shows missed calls. Count a normal week, not a quiet one." },
  { q: "What is the cheapest way to stop losing missed calls?", a: "Missed-call text-back. It sends an automatic text to every caller you could not answer, so they hear from you before they ring someone else." },
  { q: "How much does missed-call text-back cost to set up?", a: "My setup starts from $149, with a fixed quote before any work starts. Texting usage is billed by your phone or CRM provider." },
];

export default function Page() {
  const crumbs = [{ name: "Tools", path }, { name: "Missed call calculator", path }];
  const ld = graph(
    webPage(path, title, description, "WebPage", { mainEntity: { "@id": `${U}${path}#app` } }),
    { "@type": "WebApplication", "@id": `${U}${path}#app`, name: "Missed call cost calculator", url: `${U}${path}`, applicationCategory: "BusinessApplication", operatingSystem: "Any", offers: { "@type": "Offer", price: 0, priceCurrency: "USD" } },
    faqPage(path, faq),
    breadcrumbs(crumbs.slice(1)),
  );
  return (
    <>
      <XDoc
        crumbs={crumbs.slice(1)}
        eyebrow="Free tool"
        h1="Missed call cost calculator: what are unanswered calls costing you?"
        lede="Enter how many calls you miss in a normal week, how many of those callers would have booked, and what a customer is worth. You'll see roughly how much money walks away each month."
        sections={sections}
        faq={faq}
        faqTitle="Calculator questions"
        ld={ld}
        book="x_tool_mcc"
        cta={{ label: "Use the calculator", href: "#calculator" }}
        intro={<MissedCallCalc />}
        after={<PriceList />}
      />
      <Script src="/motion/x.js" strategy="afterInteractive" />
    </>
  );
}
