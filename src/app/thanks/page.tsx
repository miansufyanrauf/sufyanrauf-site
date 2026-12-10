import type { Metadata } from "next";
import Script from "next/script";
import { XDoc } from "@/components/x/XDoc";
import { Mono } from "@/components/x/XPage";
import { graph, webPage } from "@/seo/schema";
import type { Section } from "@/seo/types";

// Where the audit form sends people once their request is saved. Not for search (noindex, not in the
// sitemap); its page view is also the clean "lead" conversion for Google Ads and Analytics.
const path = "/thanks";
const title = "Thanks, your request is in | Mian Sufyan Rauf";
const description = "Your free audit request is in. Mian Sufyan Rauf will reply within 24 hours.";
export const metadata: Metadata = { title: { absolute: title }, description, robots: { index: false, follow: true } };

const sections: Section[] = [
  {
    h2: "What happens next",
    blocks: [
      {
        t: "steps",
        items: [
          { name: "I read your request", body: "I look at your website and the details you sent, the same way I start every client project." },
          { name: "You hear from me within 24 hours", body: "Usually sooner. I'll email you to confirm and ask anything I need to know." },
          { name: "You get what you asked for", body: "Your audit, mockup or lead-flow map arrives by email. You keep it, even if we never work together." },
        ],
      },
      { t: "p", text: "Nothing in your inbox within a day? Check your spam folder, or write to me directly." },
    ],
  },
  {
    h2: "While you wait",
    blocks: [
      {
        t: "p",
        text: "See what I've built for businesses like yours: [Monash Demolition](/work/monash-demolition), [Forge Demolition](/work/forge-demolition), [Smog King](/work/smog-king) and [Excelerate You](/work/excelerate-you). Or look through [all my services](/services).",
      },
    ],
  },
];

export default function Thanks() {
  const crumbs = [{ name: "Thanks", path }];
  const ld = graph(webPage(path, title, description, "WebPage", {}));
  const photo = (
    <figure className="x-doc-photo">
      <img src="/x/me-900.webp" width={900} height={900} alt="Mian Sufyan Rauf" fetchPriority="high" decoding="async" />
      <figcaption><Mono>Mian Sufyan Rauf</Mono><Mono>Replies within 24 hours</Mono></figcaption>
    </figure>
  );
  return (
    <>
      <XDoc
        crumbs={crumbs}
        eyebrow="Request received"
        h1="Thanks. I'll be in touch within 24 hours."
        lede="Your request is in and it's with me, not a bot. If you'd rather not wait, book a free 15-minute call and we can go through it live."
        sections={sections}
        ld={ld}
        book="x_thanks"
        photo={photo}
      />
      <Script src="/motion/x.js" strategy="afterInteractive" />
    </>
  );
}
