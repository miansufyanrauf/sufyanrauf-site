import Script from "next/script";
import { XDoc } from "@/components/x/XDoc";
import { ConsentButton } from "@/components/ClarityInit";
import { site } from "@/content";
import { pageMeta } from "@/seo/meta";
import { breadcrumbs, graph, webPage } from "@/seo/schema";
import type { Section } from "@/seo/types";

// Plain-English privacy policy. It describes what the site actually does; keep it in step with the code
// (api/lead, api/booking, Analytics.tsx, ClarityInit.tsx).
const path = "/privacy";
const title = "Privacy Policy | Mian Sufyan Rauf";
const description = "What sufyanrauf.com collects when you send the audit form, book a call or browse, where it is kept, and how to see or delete it.";
export const metadata = pageMeta(path, title, description);
const updated = "10 December 2026";

const sections: Section[] = [
  {
    h2: "Who I am",
    blocks: [
      { t: "p", text: `This website belongs to Mian Sufyan Rauf, a lead generation specialist based in Islamabad, Pakistan. I decide what happens to the information described here. Questions or requests: ${site.email}.` },
    ],
  },
  {
    h2: "What I collect and why",
    blocks: [
      {
        t: "ul",
        items: [
          "The audit form: your name, business name, website, email, phone (optional), your message and which free items you ticked. I use it to do what you asked and reply to you.",
          "How you found the site: the page you sent the form from, the first page you landed on, the site that linked you here and any campaign tags in the link (utm). This tells me which emails, ads and pages work.",
          "Rough location: the country and city your internet connection appears to be in, worked out by my host from your IP address. I don't store the IP address itself.",
          "Booking a call: your name, email, any notes and the time you pick, handled by Cal.com. The call itself runs on Google Meet.",
          "Analytics, see below.",
        ],
      },
      { t: "p", text: "I don't sell your information, I don't add you to a mailing list, and I only contact you about what you asked for." },
    ],
  },
  {
    h2: "Where it is kept",
    blocks: [
      {
        t: "ul",
        items: [
          "The site and the form submissions are hosted by Vercel. Submissions are stored in a private Vercel storage area in the United States that only I can open.",
          "When a request arrives I get an alert: a phone notification with your name, business and what you asked for (sent through the ntfy service), and an email with your full request.",
          "Bookings are stored by Cal.com, and calls take place on Google Meet.",
        ],
      },
      { t: "p", text: "These providers may process data outside your country. I keep enquiries for as long as I need them to reply and follow up, and no longer than 24 months unless we end up working together." },
    ],
  },
  {
    h2: "Analytics and cookies",
    blocks: [
      {
        t: "ul",
        items: [
          "Google Analytics counts visits and which pages and buttons are used.",
          "Microsoft Clarity records anonymised clicks, scrolling and heatmaps so I can see where the site confuses people. Typed form contents are masked.",
          "If I run Facebook or Instagram ads, the Meta pixel measures which ads lead to enquiries.",
        ],
      },
      { t: "p", text: "If you visit from the UK, the EU or nearby, these only run after you accept them. Everywhere else they run by default. You can change your choice at any time with the button below, and your browser can block or clear cookies too." },
    ],
  },
  {
    h2: "Your rights",
    blocks: [
      { t: "p", text: `You can ask to see the information I hold about you, have it corrected or deleted, or object to how it is used. Email ${site.email} and I'll reply within 30 days. If you are in the UK or EU you can also complain to your data protection authority.` },
      { t: "p", text: `Last updated ${updated}.` },
    ],
  },
];

export default function Privacy() {
  const crumbs = [{ name: "Privacy policy", path }];
  const ld = graph(webPage(path, title, description, "WebPage", {}), breadcrumbs(crumbs));
  return (
    <>
      <XDoc
        crumbs={crumbs}
        eyebrow="Privacy"
        h1="Privacy policy"
        lede="What this site collects, why, where it is kept and how to have it deleted. Short and in plain English."
        sections={sections}
        ld={ld}
        book="x_privacy"
        after={<p style={{ marginTop: 32 }}><ConsentButton /></p>}
      />
      <Script src="/motion/x.js" strategy="afterInteractive" />
    </>
  );
}
