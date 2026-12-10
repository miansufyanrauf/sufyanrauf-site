import type { IndustryPage } from "../types";

export const industries: IndustryPage[] = [
  // 1. Coaching and courses
  {
    slug: "coaching-and-courses",
    name: "Coaching and courses",
    short: "Funnels, webinar reminders and booked sales calls for coaches.",
    title: "Lead Generation for Coaches & Courses | Mian Sufyan Rauf",
    description:
      "Meta Ads, webinar funnels, reminders and a CRM that books sales calls for coaches and course creators. Built end to end by Mian Sufyan Rauf.",
    h1: "Lead generation and GoHighLevel CRM for coaching and course businesses",
    eyebrow: "Industry · Coaching and courses",
    lede:
      "I'm Mian Sufyan Rauf. For coaches and course creators I build the path from a Meta ad to a booked sales call: the funnel, the webinar sign-up, the reminders, and the CRM that tells your setters who to call next.",
    sections: [
      {
        h2: "Why coaching leads go quiet",
        blocks: [
          {
            t: "p",
            text:
              "People rarely buy a programme from a cold ad. They watch a training, read a few emails, follow you for a while, then book a call when the timing feels right. Every one of those steps is a place where a lead can drift off.",
          },
          {
            t: "ul",
            items: [
              "Sign-ups register for the webinar and never turn up, so the pitch is made to a half-empty room.",
              "Leads sit in one tool, call bookings in another, and the setter can't see who watched the replay.",
              "Follow-up copy was written once, years ago, and no longer sounds like you.",
              "DMs from Instagram and Facebook get answered when someone remembers, not straight away.",
            ],
          },
        ],
      },
      {
        h2: "The system I'd build for a coaching business",
        blocks: [
          {
            t: "steps",
            items: [
              {
                name: "Find",
                body:
                  "[Meta Ads campaigns](/services/meta-ads) aimed at the people your offer is for, sending them to one clear free training or challenge rather than your whole website.",
              },
              {
                name: "Capture",
                body:
                  "A [webinar or challenge funnel](/services/websites) with a short sign-up form that drops every registrant into the CRM with a tag for where they came from.",
              },
              {
                name: "Follow up",
                body:
                  "[SMS and email automation](/services/automation) for reminders, the replay, and a booking link to a sales call. DM automation picks up people who reply to your posts or stories.",
              },
              {
                name: "Measure",
                body:
                  "A [GoHighLevel pipeline](/services/gohighlevel) that shows registered, attended, booked and enrolled, plus a weekly report on what each stage cost.",
              },
            ],
          },
        ],
      },
      {
        h2: "Coaching work I've done",
        blocks: [
          {
            t: "p",
            text:
              "Smog King is a US coach who helps students open their own smog check stations through courses and mentorship. I built the GoHighLevel account from day one and the organic funnels that capture the leads, mapped every workflow, rebuilt them into a clean structure, and rewrote the SMS and email copy used by the phone setter, the DM setter and the closer. The CRM and funnels have captured 6,798 leads. The full story is in [the Smog King case study](/work/smog-king).",
          },
          {
            t: "p",
            text:
              "Excelerate You was a Graydots project. With the Graydots team I worked on funnel building, social media, video editing, UI design, the CRM, Facebook ads, webinar setup and strategy. It reached $110K+ in total earnings and 200+ clients in 120 days. See [the Excelerate You case study](/work/excelerate-you).",
          },
        ],
      },
      {
        h2: "Webinar reminders and no-shows",
        blocks: [
          {
            t: "p",
            text:
              "A webinar funnel lives or dies on the days between sign-up and start time. Here is the sequence I'd usually start with, then adjust once real attendance data comes in:",
          },
          {
            t: "ol",
            items: [
              "Straight after sign-up: a confirmation by email and SMS with a calendar link.",
              "The day before: a short reminder that says what they'll learn, not just the time.",
              "One hour before and at the start: a text with the join link, because that is what people actually open.",
              "No-shows: the replay, with a deadline, and a direct link to book a call.",
              "Attendees who didn't book: a few emails that answer the objections your closer hears most.",
            ],
          },
          {
            t: "note",
            text:
              "Speed matters for call bookings too. My guide to [the 5-minute lead follow-up rule](/guides/lead-follow-up-5-minute-rule) explains why the first reply should go out at once.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Do you write the webinar or just build the funnel?",
        a:
          "I build the funnel, the pages, the reminders and the follow-up copy. The webinar content is yours, because it has to be your teaching. I can help structure the offer and the call to book, and on Excelerate You the Graydots team covered webinar setup and strategy too.",
      },
      {
        q: "Can the CRM tell my setter who watched the replay?",
        a:
          "Yes. Each step (registered, attended, watched replay, booked) can be a tag or a pipeline stage, so your setter opens one list and calls the warmest people first instead of working through an export.",
      },
      {
        q: "Should I run ads to a webinar or a free challenge?",
        a:
          "It depends on your offer and how much teaching it needs before a call makes sense. I'd look at what you already have that converts, then test one route at a time so the weekly report shows which brings in booked calls, not just sign-ups.",
      },
      {
        q: "Can you fix an existing GoHighLevel account that has become messy?",
        a:
          "That is exactly what I did for Smog King: mapped every workflow, then rebuilt them into a clean structure and rewrote the copy. Untangling an account usually starts with a list of what each workflow does today and which ones overlap.",
      },
      {
        q: "Do you handle Instagram and Facebook DMs?",
        a:
          "Yes. I set up ManyChat DM automation and AI chat so people who comment or message get a reply straight away, with the conversation passed into the CRM for a human setter to pick up.",
      },
    ],
    cases: ["smog-king", "excelerate-you"],
    services: ["meta-ads", "websites", "automation", "gohighlevel"],
  },

  // 2. SaaS
  {
    slug: "saas",
    name: "SaaS",
    short: "Demo bookings, trial follow-up and a KPI dashboard for SaaS teams.",
    title: "SaaS Lead Generation & CRM | Mian Sufyan Rauf",
    description:
      "Landing pages, demo booking, trial and onboarding emails, and a KPI dashboard for SaaS companies. One person builds it all: Mian Sufyan Rauf.",
    h1: "Lead generation and CRM automation for SaaS companies",
    eyebrow: "Industry · SaaS",
    lede:
      "I'm Mian Sufyan Rauf. Software buyers compare, trial and wait for sign-off from someone else. I build the pieces that keep them moving: a landing page that books demos, emails that help trial users reach the moment the product clicks, and a dashboard that shows which channel brings paying accounts.",
    sections: [
      {
        h2: "Where SaaS pipelines leak",
        blocks: [
          {
            t: "p",
            text:
              "A SaaS lead is rarely lost in one dramatic moment. It fades. Someone signs up for a trial on Tuesday, pokes around, gets pulled into a meeting and never logs in again. Someone else books a demo, then their manager asks for a comparison and nobody sends one.",
          },
          {
            t: "h3",
            text: "Common patterns",
          },
          {
            t: "ul",
            items: [
              "The demo form asks for too much, so smaller teams bounce and only the very keen get through.",
              "Trial users get a generic welcome email and then silence until the trial ends.",
              "Marketing reports sign-ups, sales reports closed deals, and nobody connects the two.",
              "Ads and content pull traffic to the home page instead of a page built for one decision.",
            ],
          },
        ],
      },
      {
        h2: "The system I'd build for a software product",
        blocks: [
          {
            t: "table",
            caption: "Find, Capture, Follow up, Measure for SaaS",
            head: ["Stage", "What I build", "Service"],
            rows: [
              ["Find", "Search and social ads plus content that answers what buyers search before they shortlist", "[Google Ads for software](/services/google-ads)"],
              ["Capture", "A landing page per use case with a short form and a calendar for demo booking", "[landing pages and funnels](/services/websites)"],
              ["Follow up", "Onboarding emails tied to what a trial user has or hasn't done yet", "[email and CRM automation](/services/automation)"],
              ["Measure", "A KPI dashboard from first visit to paid account, reviewed weekly", "[full lead generation system](/services/lead-generation)"],
            ],
          },
        ],
      },
      {
        h2: "Demo bookings and trial follow-up",
        blocks: [
          {
            t: "p",
            text:
              "Two moments decide most SaaS deals: the demo and the first week of a trial. I treat them as separate flows because the people in them want different things.",
          },
          {
            t: "h3",
            text: "Demo requests",
          },
          {
            t: "p",
            text:
              "The visitor picks a time on the page itself, gets an instant confirmation by email and SMS, and a reminder before the call. If they don't book, a short sequence offers a recorded walkthrough instead, so a busy buyer still sees the product.",
          },
          {
            t: "h3",
            text: "Trial users",
          },
          {
            t: "p",
            text:
              "Rather than a fixed drip, emails respond to progress: one nudge to finish setup, another to try the feature that usually wins people over, and a personal note from your team near the end of the trial. When choosing the CRM for this, my comparison of [GoHighLevel and HubSpot](/guides/gohighlevel-vs-hubspot) covers the trade-offs.",
          },
        ],
      },
      {
        h2: "SaaS proof: Done By One",
        blocks: [
          {
            t: "p",
            text:
              "Done By One was a Graydots project where I worked with the Graydots team on strategy, branding, content, CRM setup, SaaS selling, UI design, funnels and automation. It reached $70K+ in total earnings, 150+ clients and 60%+ repeat clients. The details are in [the Done By One case study](/work/done-by-one).",
          },
          {
            t: "p",
            text:
              "Also with the Graydots team, I worked on Book More Leads (a reviews and messaging SaaS) and Guestpod (a podcast booking platform). I don't have results I can share for those, so I won't quote any.",
          },
          {
            t: "p",
            text:
              "If you want to know who'd be doing the work and how I got here, [my background and credentials](/about) are on the about page.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Can you connect demo bookings to our existing CRM?",
        a:
          "Usually, yes. I set up webhooks and integrations so a booking or form lands in the CRM with its source attached. If you're on GoHighLevel I can build it all there; if you use another CRM, I'd check what it accepts before promising anything.",
      },
      {
        q: "Do you write the onboarding emails?",
        a:
          "Yes. I write them in plain language around the steps a new user has to take, then wire them to the triggers in your CRM. Your product team checks them for accuracy before anything goes live.",
      },
      {
        q: "Is Google Ads or Meta Ads better for SaaS?",
        a:
          "Search works when people already look for a tool like yours. Social works when they don't know the category exists yet. I'd start where your current sign-ups come from and test the other with a small budget.",
      },
      {
        q: "What goes on the KPI dashboard?",
        a:
          "Visits, sign-ups or demo requests, demos held, trials started, accounts that paid, and the cost of each by channel. The point is to see which source brings paying customers, not just traffic.",
      },
      {
        q: "We sell to businesses with long approval cycles. Does this still work?",
        a:
          "Yes, with longer nurture. The pipeline keeps every open opportunity visible, and follow-up continues with useful content until the buyer is ready, instead of stopping after three emails.",
      },
    ],
    cases: ["done-by-one"],
    services: ["google-ads", "websites", "automation", "lead-generation"],
  },

  // 3. E-commerce and retail
  {
    slug: "ecommerce-and-retail",
    name: "E-commerce and retail",
    short: "Stores, Stripe checkout and follow-up emails that bring buyers back.",
    title: "E-commerce Lead Generation & Email | Mian Sufyan Rauf",
    description:
      "Meta Ads, store pages, Stripe checkout and follow-up emails for online shops and retailers, with sales tracked weekly. Built by Mian Sufyan Rauf.",
    h1: "Lead generation, checkout and email follow-up for e-commerce and retail",
    eyebrow: "Industry · E-commerce and retail",
    lede:
      "For shops, the sale is the lead. Mian Sufyan Rauf here: I build the ads that bring shoppers in, the store and checkout that let them pay without friction, and the emails that bring back the ones who left and the ones who already bought.",
    sections: [
      {
        h2: "How shoppers slip away",
        blocks: [
          {
            t: "p",
            text:
              "Retail buyers move fast and compare freely. A product page that loads slowly on a phone, a checkout that asks for an account, or a shipping cost that appears at the last step is enough for them to close the tab. For bigger purchases, such as kitchen cabinets, the buyer often wants to ask a question first, and if there is nobody to ask, they go to a competitor who answers.",
          },
          {
            t: "p",
            text:
              "The other leak is quieter: past customers. Many stores spend everything on new traffic and never email the people who already trust them.",
          },
        ],
      },
      {
        h2: "What I'd build for an online store",
        blocks: [
          {
            t: "steps",
            items: [
              {
                name: "Find: ads and email list growth",
                body:
                  "[Meta Ads for online stores](/services/meta-ads) showing the products people actually buy, plus a simple offer that turns browsers into email subscribers.",
              },
              {
                name: "Capture: store and checkout",
                body:
                  "[Store pages and Stripe checkout](/services/websites) built for phones first, with clear prices and as few steps as possible. For high-ticket items, a quote or question form next to the product.",
              },
              {
                name: "Follow up: emails that sell",
                body:
                  "[Email automation](/services/automation) for abandoned checkouts, order confirmations, and a repeat-purchase sequence timed to how long your product lasts.",
              },
              {
                name: "Measure: sales tracking",
                body:
                  "Tracking from ad to order so the weekly report shows which campaign paid for itself, not which got the most clicks.",
              },
            ],
          },
        ],
      },
      {
        h2: "Retail and e-commerce work",
        blocks: [
          {
            t: "p",
            text:
              "Cabinets Liquidators sells kitchen cabinets. It was a Graydots project where the team and I handled the website and web design, paid marketing, KPI tracking, lead generation, conversion rate optimisation and CRM setup. It reached $80K+ in total earnings in 90 days. Read [the Cabinets Liquidators case study](/work/cabinets-liquidators).",
          },
          {
            t: "p",
            text:
              "Next LVL Peptides is an online research peptides store. I built the homepage in GoHighLevel from a Figma design and connected Stripe payments. There are no figures to share on this one, but [the Next LVL Peptides project](/work/next-lvl-peptides) shows the build.",
          },
          {
            t: "p",
            text:
              "With the Graydots team I also worked on Bridge, an online store for horticulture products. I have no results to quote for it.",
          },
        ],
      },
      {
        h2: "Abandoned checkouts and repeat purchase emails",
        blocks: [
          {
            t: "p",
            text:
              "These two flows usually matter more than another ad campaign, because the people in them have already shown they want what you sell.",
          },
          {
            t: "ul",
            items: [
              "Abandoned checkout: a reminder soon after they leave, a second one that answers the usual worry (delivery, returns, sizing), and then stop. No endless discount chasing.",
              "Post-purchase: thank them, tell them when it ships, and explain how to get the most from the product.",
              "Repeat purchase: time the next email to when they are likely to run out or want the next item, not to a fixed weekly blast.",
              "Big-ticket enquiries: a person replies to the question, and the CRM keeps the quote open until it is won or lost.",
            ],
          },
          {
            t: "p",
            text:
              "Before adding traffic, it is worth checking the store isn't quietly losing orders. My guide to [finding a website that is losing enquiries](/guides/website-losing-enquiries) shows what I look at first, and [how I work](/about) explains the rest of the process.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Do you build Shopify stores?",
        a:
          "I build stores and checkouts with Stripe, including GoHighLevel sites and WordPress. If you are already on another platform, I can work on the ads, emails and tracking around it and tell you honestly if the store itself is the problem.",
      },
      {
        q: "What should an abandoned checkout email say?",
        a:
          "Remind them what they left, answer the most common reason people hesitate in your store, and make returning one tap. Two or three emails is usually enough. A discount is a tool, not the default.",
      },
      {
        q: "Can you sell high-ticket products online if customers want to talk first?",
        a:
          "Yes. Put a question or quote form beside the product, send every enquiry to the CRM with an instant reply, and track each one as a deal. That mix of store and lead system is what Cabinets Liquidators needed.",
      },
      {
        q: "Meta Ads or Google Ads for an online shop?",
        a:
          "Meta is often better for showing products to people who weren't searching. Google catches people searching for the exact item. I'd start with the one closer to how your buyers shop and compare both in the weekly report.",
      },
      {
        q: "How do you track which ad made a sale?",
        a:
          "Tracking is set up from the ad click through to the paid order, so each sale carries its source. The weekly report then shows spend and sales per campaign side by side.",
      },
    ],
    cases: ["cabinets-liquidators", "next-lvl-peptides"],
    services: ["meta-ads", "websites", "automation"],
  },

  // 4. Construction and trades
  {
    slug: "construction-and-trades",
    name: "Construction and trades",
    short: "Google Ads, quote forms into GoHighLevel and instant replies for trades.",
    title: "Construction & Trades Lead Generation | Mian Sufyan Rauf",
    description:
      "Google Ads, quote forms wired into GoHighLevel, instant SMS and email replies and a Monday lead report for builders and trades. By Mian Sufyan Rauf.",
    h1: "Lead generation and GoHighLevel CRM for construction companies and trades",
    eyebrow: "Industry · Construction and trades",
    lede:
      "I'm Mian Sufyan Rauf, and this is the industry where I have the clearest numbers. Two Melbourne demolition companies, set up from scratch with Google Ads and GoHighLevel, now get 90+ quote requests a month between them, from Google Ads alone.",
    sections: [
      {
        h2: "What goes wrong with trade enquiries",
        blocks: [
          {
            t: "p",
            text:
              "Someone needing a demolition, extension or repair usually searches, calls two or three firms and goes with whoever responds properly first. They aren't loyal yet; they want a price and a sense that you'll turn up.",
          },
          {
            t: "ul",
            items: [
              "The quote form on the website looks fine but doesn't deliver. Nobody notices because a quiet week feels normal.",
              "Enquiries land in a shared inbox and wait until someone is back at the office.",
              "Ads run, money goes out, and there is no record of which jobs they produced.",
              "Quotes are sent and never followed up, so the customer goes with the firm that rang back.",
            ],
          },
        ],
      },
      {
        h2: "How I set up a lead system for a building or trade business",
        blocks: [
          {
            t: "steps",
            items: [
              {
                name: "Find",
                body:
                  "[Google Ads for builders and trades](/services/google-ads) on the searches people make when they need the job done, limited to the areas you actually work in.",
              },
              {
                name: "Capture",
                body:
                  "A quote form that is tested and connected straight into a [GoHighLevel CRM pipeline](/services/gohighlevel) by webhook, so every enquiry is recorded even if an email fails.",
              },
              {
                name: "Follow up",
                body:
                  "[Instant SMS and email replies](/services/automation) to every new enquiry at any hour, plus reminders for quotes that haven't had an answer.",
              },
              {
                name: "Measure",
                body:
                  "A Monday lead report: what came in last week, what it cost, and where each enquiry is now.",
              },
            ],
          },
        ],
      },
      {
        h2: "Case studies: Monash Demolition and Forge Demolition",
        blocks: [
          {
            t: "p",
            text:
              "Monash Demolition, Melbourne area. The website form looked fine, but a broken reCAPTCHA meant it never delivered, so enquiries were being lost and nobody knew. I found and fixed it, connected the form straight into GoHighLevel by webhook, set up and ran Google Ads, and added a Monday lead report. Result: around 34 quote requests and calls a month, every one from Google Ads. The owner agreed to it being shared as [the Monash Demolition case study](/work/monash-demolition).",
          },
          {
            t: "p",
            text:
              "Forge Demolition, Melbourne. Set up from scratch: Google Ads bringing in quote requests, a GoHighLevel pipeline tracking every one, and automated follow-up for each new lead so none goes cold. Result: 60 quote requests a month from Google Ads alone. See [the Forge Demolition case study](/work/forge-demolition), or my page on [lead generation in Melbourne](/locations/australia/melbourne).",
          },
          {
            t: "note",
            text:
              "If your enquiries have dropped for no obvious reason, check the form before the ads. My guide on [why a website stops sending enquiries](/guides/website-losing-enquiries) covers the checks.",
          },
        ],
      },
      {
        h2: "Answering enquiries while you're on site",
        blocks: [
          {
            t: "p",
            text:
              "Trades owners are on the tools, on a roof or in a client's driveway when the best enquiries arrive. You can't answer every call, and you shouldn't have to. The system answers first:",
          },
          {
            t: "ol",
            items: [
              "The customer submits the form or calls. The lead is in GoHighLevel within seconds.",
              "They get a text and an email straight away confirming you've got their job and when you'll be in touch.",
              "You get a notification on your phone with their details, so you can ring back at the next break.",
              "If nobody has moved the lead after a set time, a reminder goes to you or the office.",
            ],
          },
          {
            t: "p",
            text:
              "The customer knows they've been heard, which buys you the hour you need. More on [who builds this and why](/about).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Do you only work with demolition companies?",
        a:
          "No. Demolition is where my published results are, but the same system suits builders, renovators, roofers and other trades that live on quote requests: Google Ads, a form into GoHighLevel, instant replies and a weekly report.",
      },
      {
        q: "How do I know if my website form is broken?",
        a:
          "Submit a test enquiry yourself from a phone and a laptop and see whether it arrives everywhere it should. At Monash Demolition a broken reCAPTCHA silently stopped every form. Connecting forms to the CRM by webhook adds a second record.",
      },
      {
        q: "Will the automatic text sound like a robot?",
        a:
          "It shouldn't. I write it in your voice: short, specific to the job type, and honest about when you'll call. Customers mostly want to know their enquiry landed.",
      },
      {
        q: "Can you work with Australian trades from Pakistan?",
        a:
          "Yes. Both Monash and Forge are in Melbourne. I'm in Islamabad, and the reporting and follow-up run automatically, so time zones don't hold up a lead.",
      },
      {
        q: "What is in the Monday lead report?",
        a:
          "What came in last week, what it cost, which searches or ads produced it, and where each lead is now in the pipeline. Plain enough to read in a couple of minutes.",
      },
    ],
    cases: ["monash-demolition", "forge-demolition"],
    services: ["google-ads", "gohighlevel", "automation", "websites"],
  },

  // 5. Local services
  {
    slug: "local-services",
    name: "Local services",
    short: "Google Ads, Business Profile and missed-call text-back for local businesses.",
    title: "Local Service Lead Generation & CRM | Mian Sufyan Rauf",
    description:
      "Google Ads, Business Profile, one pipeline for calls and forms, and missed-call text-back for salons, studios and local services. By Mian Sufyan Rauf.",
    h1: "Lead generation and GoHighLevel CRM for local service businesses",
    eyebrow: "Industry · Local services",
    lede:
      "Salons, studios, clinics, cleaners, detailers: local businesses win on being found nearby and answering quickly. I'm Mian Sufyan Rauf, and I build the setup that does both, then tells you every week what it brought in.",
    sections: [
      {
        h2: "The local business problem",
        blocks: [
          {
            t: "p",
            text:
              "A local customer usually has a short list and a short attention span. They search on Google Maps, look at your photos and reviews, then call or message. If you're with a client and the phone rings out, they try the next name on the list. Many local owners also run bookings from several places at once: phone, Instagram DMs, a web form and a booking app, so leads fall between them.",
          },
          {
            t: "p",
            text:
              "Repeat business matters just as much. A client who booked once and enjoyed it is easy to bring back, but only if someone remembers to ask. Without a record of who came in and when, that reminder never goes out, and the diary depends on new customers every week. A simple rebooking message, sent at the right interval for your service, keeps regulars coming back without you chasing them.",
          },
        ],
      },
      {
        h2: "What I'd set up for a local service",
        blocks: [
          {
            t: "table",
            caption: "The local services system",
            head: ["Step", "Piece", "Why it matters"],
            rows: [
              ["Find", "[Local Google Ads](/services/google-ads) and a well-kept Google Business Profile", "You show up where people nearby search"],
              ["Capture", "Calls, forms and messages in one [GoHighLevel pipeline](/services/gohighlevel)", "Nothing lives only in someone's phone"],
              ["Follow up", "[Missed-call text-back and instant replies](/services/automation)", "The customer hears from you while you're busy"],
              ["Measure", "A weekly lead report", "You see which source fills the diary"],
            ],
          },
        ],
      },
      {
        h2: "Missed-call text-back and your Google Business Profile",
        blocks: [
          {
            t: "h3",
            text: "Missed-call text-back",
          },
          {
            t: "p",
            text:
              "When a call isn't answered, the caller gets a text within moments: sorry we missed you, here's a link to book, or reply here and we'll get back to you. The conversation is saved in the CRM so whoever is free can carry it on. It turns a ring-out into a booking chance. I explain the setup and the wording in my guide to [missed-call text-back](/guides/missed-call-text-back).",
          },
          {
            t: "h3",
            text: "Google Business Profile",
          },
          {
            t: "ul",
            items: [
              "Correct categories, services, hours and booking link, so Google knows what to show you for.",
              "Real photos of your work and premises, updated as you go.",
              "A simple way to ask happy customers for a review after their visit.",
              "Calls and messages from the profile tracked into the same pipeline as everything else.",
            ],
          },
        ],
      },
      {
        h2: "Local services work: Rouge Ink / Ora Studios",
        blocks: [
          {
            t: "p",
            text:
              "Rouge Ink / Ora Studios is a US beauty studio and academy. I set up GoHighLevel for them and built an automation that passes every new contact into Flodesk, the email tool they use, so nobody had to copy lists across by hand. I have no figures to share, but [the Rouge Ink / Ora Studios project](/work/rouge-ink-ora-studios) shows the setup.",
          },
          {
            t: "p",
            text:
              "For the Google Ads side, the closest proof is in trades: [the Monash Demolition case study](/work/monash-demolition) shows a local business getting around 34 quote requests and calls a month from Google Ads, with every enquiry going straight into GoHighLevel. A plumber or a cleaner faces the same search-and-call behaviour.",
          },
          {
            t: "p",
            text:
              "[More about me and my credentials](/about), including the HubSpot certifications and Upwork record.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "What is missed-call text-back?",
        a:
          "An automatic text sent to anyone whose call you didn't answer, so they hear from you straight away instead of ringing a competitor. Their reply lands in your CRM inbox and you carry on the chat when you're free.",
      },
      {
        q: "Can you manage my Google Business Profile?",
        a:
          "Yes. Local SEO and Google Business Profile are part of what I do: categories, services, photos, booking link and a review request after each visit, with calls tracked into your pipeline.",
      },
      {
        q: "I get bookings from Instagram, phone and my website. Can they go in one place?",
        a:
          "That is the main job of the pipeline. Calls, forms and DMs arrive in one GoHighLevel inbox, each tagged with where it came from, so you stop checking four apps.",
      },
      {
        q: "Can GoHighLevel work with the email tool I already use?",
        a:
          "Often, yes. For Rouge Ink / Ora Studios I built an automation that passes every new contact from GoHighLevel into Flodesk. I'd check what your tool accepts before promising a link.",
      },
      {
        q: "Is Google Ads worth it for a small local business?",
        a:
          "It can be when people search for your service nearby and you answer quickly. I'd start small, limited to your area, and judge it by bookings in the weekly report, not clicks.",
      },
    ],
    cases: ["rouge-ink-ora-studios", "monash-demolition"],
    services: ["google-ads", "gohighlevel", "automation"],
  },

  // 6. Real estate
  {
    slug: "real-estate",
    name: "Real estate",
    short: "Appraisal pages, instant booking replies and long-term nurture for property.",
    title: "Real Estate Lead Generation & CRM | Mian Sufyan Rauf",
    description:
      "Meta and Google Ads, appraisal landing pages, instant replies with a booking link and long-term nurture emails for property businesses. By Mian Sufyan Rauf.",
    h1: "Lead generation and GoHighLevel CRM for real estate agents and investors",
    eyebrow: "Industry · Real estate",
    lede:
      "I'm Mian Sufyan Rauf. Property leads take their time. A homeowner who asks for an appraisal today may not list for a year. I build systems that capture them early, reply straight away, and keep in touch politely until they are ready.",
    sections: [
      {
        h2: "Why property leads are different",
        blocks: [
          {
            t: "p",
            text:
              "Real estate has two kinds of lead mixed together: the few who need to move now, and the many who are curious. Most agencies chase the first group hard and forget the second, even though that second group is where next year's listings come from. The decision to sell is also personal and often shared with a partner or family, so the first conversation is rarely the last one.",
          },
          {
            t: "ul",
            items: [
              "Appraisal requests are answered quickly, then dropped when the owner says 'not yet'.",
              "Portal enquiries, ad leads and referrals live in different places.",
              "Agents follow up from memory, so the pipeline depends on who is busiest that week.",
              "Investors and sellers get the same generic emails, which suit neither.",
            ],
          },
        ],
      },
      {
        h2: "The system I'd build for a property business",
        blocks: [
          {
            t: "steps",
            items: [
              {
                name: "Find",
                body:
                  "[Meta Ads](/services/meta-ads) to reach owners before they start searching, and [Google Ads](/services/google-ads) for people already looking up valuations or cash offers.",
              },
              {
                name: "Capture",
                body:
                  "A focused appraisal or cash-offer [landing page](/services/websites) asking only for what you need to call them back.",
              },
              {
                name: "Follow up",
                body:
                  "An instant SMS and email with a link to book a time, then long-term nurture emails for anyone not ready to talk.",
              },
              {
                name: "Measure",
                body:
                  "A pipeline split by timeline (now, this year, later) and a weekly report on cost per appraisal booked.",
              },
            ],
          },
        ],
      },
      {
        h2: "Long nurture cycles, handled without nagging",
        blocks: [
          {
            t: "p",
            text:
              "The aim of nurture is simple: when the owner finally decides to sell, you are the name they remember. That means being useful, not pushy.",
          },
          {
            t: "ol",
            items: [
              "Ask one question early: roughly when are you thinking of moving? The answer sets the sequence.",
              "Send fewer, better emails to the 'later' group, such as local market notes or what to fix before listing.",
              "Move anyone who clicks, replies or revisits the appraisal page back to the top of the agent's list.",
              "Let agents pause the automation for a contact the moment a real conversation starts.",
              "Keep past clients in a light sequence too, because a buyer from a few years ago may be the next seller or a source of referrals.",
            ],
          },
          {
            t: "p",
            text:
              "The first reply still needs to be instant, even when the sale is a year away. My guide to [the 5-minute lead follow-up rule](/guides/lead-follow-up-5-minute-rule) covers why.",
          },
        ],
      },
      {
        h2: "Real estate work so far",
        blocks: [
          {
            t: "p",
            text:
              "With the Graydots team I built a cash offer lead page for Fast Home Buyer and a set of real estate investor deal pages. I don't have results from those projects, so I won't quote any, and there are no case study pages for them.",
          },
          {
            t: "p",
            text:
              "The closest published proof is [the Smog King case study](/work/smog-king). It isn't property, but it shows the part real estate depends on most: a GoHighLevel account with every workflow mapped and rebuilt into a clean structure, and follow-up copy rewritten for setters and closers. The CRM and funnels there captured 6,798 leads, and keeping that many contacts organised is the same job as nurturing a long property database.",
          },
          {
            t: "p",
            text:
              "To see whether we'd be a fit, [read how I work and what I've done](/about).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Do you have real estate case studies with results?",
        a:
          "Not yet. I built a cash offer page for Fast Home Buyer and investor deal pages with the Graydots team, but I have no results I can share. My published results are in other industries, and I'm upfront about that.",
      },
      {
        q: "How long should a property nurture sequence run?",
        a:
          "As long as the contact hasn't asked you to stop. Frequency drops over time, but someone who said 'next year' should still hear from you next year. The pipeline stage tells the system how often.",
      },
      {
        q: "Can leads from property portals go into GoHighLevel?",
        a:
          "Often, through email parsing, webhooks or integrations, depending on what the portal offers. I'd check each source before building, so every enquiry ends up in one pipeline.",
      },
      {
        q: "Is this for agents or investors?",
        a:
          "Both, with different sequences. Sellers want an appraisal and reassurance. Investors want deals and numbers. I keep them in separate pipelines so neither gets the other's emails.",
      },
      {
        q: "What does the booking link in the auto-reply do?",
        a:
          "It lets the owner choose a time for an appraisal or call straight from the text or email, and the appointment appears in the agent's calendar and the CRM without anyone typing it in.",
      },
    ],
    cases: ["smog-king"],
    services: ["meta-ads", "google-ads", "websites", "automation", "gohighlevel"],
  },

  // 7. Solar and energy
  {
    slug: "solar-and-energy",
    name: "Solar and energy",
    short: "Lead forms, qualifying questions and SMS booking for solar installers.",
    title: "Solar Lead Generation & GoHighLevel CRM | Mian Sufyan Rauf",
    description:
      "Meta Ads lead forms, qualifying landing pages, SMS follow-up and a stage-by-stage pipeline so solar reps call ready buyers. Built by Mian Sufyan Rauf.",
    h1: "Lead generation and GoHighLevel CRM for solar and energy companies",
    eyebrow: "Industry · Solar and energy",
    lede:
      "Solar leads are easy to generate and expensive to chase. Mian Sufyan Rauf here: I build systems that ask the right questions before a rep picks up the phone, so your team spends its day on homeowners who can actually go ahead.",
    sections: [
      {
        h2: "Why solar sales teams burn out",
        blocks: [
          {
            t: "p",
            text:
              "A cheap lead form fills up quickly with renters, people with shaded roofs, people outside your service area and people who just wanted to see a number. Reps call them all, most go nowhere, and the good ones wait at the bottom of the list while the team works through the rest.",
          },
          {
            t: "p",
            text:
              "The decision itself is also slow. Homeowners talk it over, compare quotes and often go quiet for weeks. Without follow-up, those quotes are left to expire. And because installation needs a site check, every visit to a home that was never going to qualify costs a rep half a day that could have gone to a real buyer. Fixing who reaches the calendar usually does more than adding ad spend.",
          },
        ],
      },
      {
        h2: "Qualifying before the rep calls",
        blocks: [
          {
            t: "p",
            text:
              "The fix is a few honest questions, asked in the right order, before a lead ever reaches a person. I keep them short so serious homeowners finish the form:",
          },
          {
            t: "ul",
            items: [
              "Do you own the home?",
              "What is the postcode or ZIP code? (to check you service the area)",
              "What type of roof is it, and roughly how much is your power bill?",
              "When would you like it installed?",
              "Is anyone else involved in the decision? (so the rep books a time when both can attend)",
            ],
          },
          {
            t: "p",
            text:
              "Answers set the pipeline stage automatically. Owners in your area with a near timeline go straight to a booking link; renters get a polite reply; 'later' leads go into nurture. The rep's list starts with the people most likely to sign.",
          },
        ],
      },
      {
        h2: "The full system for a solar installer",
        blocks: [
          {
            t: "steps",
            items: [
              {
                name: "Find",
                body: "[Meta Ads lead forms for solar](/services/meta-ads), with the qualifying questions built into the form itself.",
              },
              {
                name: "Capture",
                body: "A [landing page with qualifying questions](/services/websites) for people who want more detail before they enquire.",
              },
              {
                name: "Follow up",
                body: "[SMS follow-up and booking](/services/automation) straight after the form, plus reminders for quotes awaiting a decision.",
              },
              {
                name: "Measure",
                body: "A [GoHighLevel pipeline by stage](/services/gohighlevel): new, qualified, booked, quoted, signed, installed, with cost per stage in the weekly report.",
              },
            ],
          },
          {
            t: "p",
            text:
              "Choosing between platforms for this? My guide to [Google Ads versus Meta Ads](/guides/google-ads-vs-meta-ads) explains when each makes sense.",
          },
        ],
      },
      {
        h2: "Solar work and the closest proof",
        blocks: [
          {
            t: "p",
            text:
              "With the Graydots team I built a solar quote funnel for Raf Power in Australia. I don't have results from it to share and there is no case study page.",
          },
          {
            t: "p",
            text:
              "The closest real numbers come from quote-driven businesses in the same market. [The Forge Demolition case study](/work/forge-demolition) shows a Melbourne company getting 60 quote requests a month from Google Ads, with a GoHighLevel pipeline tracking each one and automated follow-up so none goes cold. A solar quote moves through the same stages: request, contact, site check, quote, decision.",
          },
          {
            t: "p",
            text:
              "[Read about my background](/about) if you want to know who'd be building it.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Won't qualifying questions reduce my lead numbers?",
        a:
          "Probably a little. That is the point: fewer forms from people who can't go ahead, and more of the team's time on those who can. I'd judge it by booked assessments and signed jobs, not raw leads.",
      },
      {
        q: "Do you have solar case studies with results?",
        a:
          "No published ones. I built Raf Power's solar quote funnel with the Graydots team but have no results to share. My clearest numbers are from quote-based demolition companies in Melbourne.",
      },
      {
        q: "Can the CRM send a booking link only to qualified homeowners?",
        a:
          "Yes. The answers set the pipeline stage, and the automation sends the booking link only to leads that meet your rules. Others get a different reply or go into nurture.",
      },
      {
        q: "How do you follow up quotes that go quiet?",
        a:
          "A short sequence of SMS and email reminders after the quote is sent, each answering a common question such as payback or installation time, plus a task for the rep if there is still no reply.",
      },
      {
        q: "Do you work with battery or other energy products too?",
        a:
          "The same approach fits any home energy product sold through quotes and site visits. The questions change, but the system of qualify, book, quote and follow up stays the same.",
      },
    ],
    cases: ["forge-demolition"],
    services: ["meta-ads", "websites", "automation", "gohighlevel"],
  },

  // 8. Professional services
  {
    slug: "professional-services",
    name: "Professional services",
    short: "Case study pages, instant replies and pipelines by case type for firms.",
    title: "Professional Services Lead Generation | Mian Sufyan Rauf",
    description:
      "Google Ads, SEO, case studies pages, instant replies and a pipeline by case type for legal, document and advisory firms. Built by Mian Sufyan Rauf.",
    h1: "Lead generation and GoHighLevel CRM for professional services firms",
    eyebrow: "Industry · Professional services",
    lede:
      "People hiring a legal, document or advisory service are cautious. They want to see that you've done work like theirs before they share their details. I'm Mian Sufyan Rauf, and I build sites and systems that show that proof first and then make enquiring easy.",
    sections: [
      {
        h2: "Trust comes before the enquiry",
        blocks: [
          {
            t: "p",
            text:
              "With professional services, the visitor is often anxious about the problem and wary of the cost. They look through more pages than most buyers, and many leave without enquiring because the site talks about the firm instead of showing results for people like them.",
          },
          {
            t: "p",
            text:
              "What builds that trust on a page, in the order I'd usually place it:",
          },
          {
            t: "ol",
            items: [
              "A plain statement of who you help and with what.",
              "Examples of past work, written so a new client recognises their own situation.",
              "What happens after they enquire, step by step, so there is no mystery.",
              "A short form, and an honest note on how fast you reply.",
            ],
          },
        ],
      },
      {
        h2: "The system for a professional firm",
        blocks: [
          {
            t: "h3",
            text: "Find",
          },
          {
            t: "p",
            text:
              "[Google Ads for professional firms](/services/google-ads) on searches with clear intent, alongside SEO so the pages that explain your services rank over time.",
          },
          {
            t: "h3",
            text: "Capture",
          },
          {
            t: "p",
            text:
              "A [case studies page and enquiry form](/services/websites) that lets visitors see relevant work and then ask, with the form going straight into the CRM. Each case study links to the matching service, and each service page links back to its examples, so visitors find proof wherever they land.",
          },
          {
            t: "h3",
            text: "Follow up and measure",
          },
          {
            t: "p",
            text:
              "An instant reply with a booking link, then a [GoHighLevel pipeline by case type](/services/gohighlevel), so a document preparation enquiry and an advisory enquiry go to the right person and each has its own follow-up.",
          },
        ],
      },
      {
        h2: "Case study: Pro Elite Service",
        blocks: [
          {
            t: "p",
            text:
              "Pro Elite Service provides legal document services (document preparation). Their clients need to feel confident before handing over personal paperwork, so the page had to do the reassuring. I built a case studies page in GoHighLevel that shows their work before asking for the enquiry, which is exactly the trust-first order above. There are no figures to share, but [the Pro Elite Service project](/work/pro-elite-service) shows how the page is put together.",
          },
          {
            t: "p",
            text:
              "For proof of what a properly wired form does, [the Monash Demolition case study](/work/monash-demolition) is worth a look: a broken form was silently losing every enquiry until it was fixed and connected to GoHighLevel.",
          },
        ],
      },
      {
        h2: "Where firms usually lose enquiries",
        blocks: [
          {
            t: "ul",
            items: [
              "Contact forms that email one partner, who is in meetings all day.",
              "No reply until the next working day, by which time the client has called someone else.",
              "Every enquiry treated the same, so complex matters wait behind simple ones.",
              "No record of which pages or ads brought the clients who actually signed.",
              "Service pages written in industry language, so the visitor can't tell whether you handle their kind of problem.",
              "Booking a first call means three emails back and forth, when a calendar link would settle it in one step.",
            ],
          },
          {
            t: "p",
            text:
              "My [lead leak audit guide](/guides/lead-leak-audit) walks through how to find these yourself, and the [about page](/about) has my credentials and how I work.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Can I show case studies if client work is confidential?",
        a:
          "Yes, written carefully: describe the type of problem, what you did and the outcome without names or identifying details, and only with the client's permission. Your firm decides what can be published.",
      },
      {
        q: "Do you write the case studies page?",
        a:
          "I design and build the page and can shape the copy from the facts you give me. For Pro Elite Service I built the case studies page in GoHighLevel. You approve every word before it goes live.",
      },
      {
        q: "Is SEO worth it for a professional firm?",
        a:
          "Usually, because clients research before they enquire. Clear service pages that answer real questions keep bringing visits over time, while Google Ads bring enquiries sooner. I'd normally run both.",
      },
      {
        q: "What does a pipeline by case type mean?",
        a:
          "Each enquiry is tagged by the kind of matter, so it goes to the right person, gets the right follow-up and shows up in reports separately. You can see which services bring in work.",
      },
      {
        q: "Is the instant reply appropriate for a professional firm?",
        a:
          "Yes, if it is written properly. It confirms you've received their enquiry, says when a person will be in touch and offers a booking link. It doesn't give advice, so nothing is promised that a professional hasn't checked.",
      },
    ],
    cases: ["pro-elite-service", "monash-demolition"],
    services: ["google-ads", "websites", "gohighlevel"],
  },

  // 9. Finance
  {
    slug: "finance",
    name: "Finance",
    short: "Application forms into the CRM, routed by type, with fast SMS replies.",
    title: "Finance Lead Generation & CRM | Mian Sufyan Rauf",
    description:
      "Google and Meta Ads, application forms into the CRM, routing by loan or product type and instant SMS replies for finance businesses. By Mian Sufyan Rauf.",
    h1: "Lead generation and CRM for finance, lending and investment businesses",
    eyebrow: "Industry · Finance",
    lede:
      "I'm Mian Sufyan Rauf. In finance, an application that goes to the wrong person or waits a day is often lost. I build the path from ad to application to the right adviser, with an instant reply in between, and a weekly report that shows which channel brings applications worth having.",
    sections: [
      {
        h2: "What makes finance leads hard",
        blocks: [
          {
            t: "p",
            text:
              "Finance buyers are comparing, and they're often applying in more than one place. They also come with very different needs: a first home loan, a refinance, a business loan and an investment enquiry each need a different person and a different conversation.",
          },
          {
            t: "ul",
            items: [
              "Every application lands in one inbox, and sorting it is someone's afternoon job.",
              "Half-finished applications are never followed up.",
              "Replies come from a generic address with no name, which does little to build trust when someone is sharing financial details.",
              "Adverts are judged by form fills, not by applications that went on to settle or invest.",
              "Copy and automations aren't checked by the people responsible for compliance.",
            ],
          },
        ],
      },
      {
        h2: "Routing applications by type",
        blocks: [
          {
            t: "p",
            text:
              "This is the piece that makes the biggest difference for most finance teams. Here is how I'd set it up:",
          },
          {
            t: "steps",
            items: [
              {
                name: "Ask the type first",
                body: "The application form's first question is what they need, so the rest of the form shows only relevant fields. Shorter forms are finished more often.",
              },
              {
                name: "Route automatically",
                body: "The CRM assigns the lead to the right adviser or team and to its own pipeline, based on that answer.",
              },
              {
                name: "Reply in their language",
                body: "An instant SMS and email that names the product they asked about and tells them what happens next.",
              },
              {
                name: "Recover the half-finished",
                body: "If someone starts but doesn't finish, a reminder brings them back to the step they left.",
              },
            ],
          },
          {
            t: "note",
            text:
              "I build the systems and write the follow-up copy, but I don't give financial or compliance advice. Your compliance person should approve every message before it goes live.",
          },
        ],
      },
      {
        h2: "The full system",
        blocks: [
          {
            t: "table",
            caption: "Finance lead system",
            head: ["Stage", "What it is"],
            rows: [
              ["Find", "[Google Ads](/services/google-ads) for people searching for a product, and [Meta Ads](/services/meta-ads) to reach those who aren't searching yet"],
              ["Capture", "An application form that feeds straight into the CRM"],
              ["Follow up", "Routing by type plus an instant SMS reply, through [CRM automation](/services/automation)"],
              ["Measure", "A weekly report on applications by type, source and cost"],
            ],
          },
          {
            t: "p",
            text:
              "If you're weighing up who to hire for the CRM side, my guide to [hiring a GoHighLevel expert](/guides/hiring-a-gohighlevel-expert) lists what to ask.",
          },
        ],
      },
      {
        h2: "Finance work, honestly",
        blocks: [
          {
            t: "p",
            text:
              "With the Graydots team I built a loan lead page for CMG Financial, an investment webinar funnel for Siri Sustainable and an investor funnel for Recession Proof Blueprint. I don't have results from those projects that I can share, and they have no case study pages.",
          },
          {
            t: "p",
            text:
              "The closest published proof is about the step finance depends on: an application reaching the CRM reliably. In [the Monash Demolition case study](/work/monash-demolition), a broken reCAPTCHA meant the website form never delivered. After the fix, the form went straight into GoHighLevel by webhook and the business now gets around 34 quote requests and calls a month from Google Ads. A lost application costs a lender in the same way.",
          },
          {
            t: "p",
            text:
              "[More about my credentials and approach](/about) is on the about page.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Do you have finance case studies with results?",
        a:
          "Not published ones. I built pages and funnels for CMG Financial, Siri Sustainable and Recession Proof Blueprint with the Graydots team, but I have no results to share. I'd rather say so than quote numbers I can't back up.",
      },
      {
        q: "Can different loan types go to different advisers?",
        a:
          "Yes. The form asks the type first and the CRM routes the lead to the right person and pipeline automatically, with its own follow-up sequence.",
      },
      {
        q: "Do you handle compliance for finance ads and messages?",
        a:
          "No. I build the system and draft the copy, and your compliance team approves it. Ad platforms also have their own rules for financial products, which we follow when setting up campaigns.",
      },
      {
        q: "Does it have to be GoHighLevel?",
        a:
          "GoHighLevel is what I build most often, but the approach works in any CRM that can route leads and send SMS and email. I'd look at what you already use first.",
      },
      {
        q: "What is in the weekly report?",
        a:
          "Applications by type and source, what each cost, how many reached an adviser and where they are now. It shows which campaigns bring applications worth having, not just form fills.",
      },
    ],
    cases: ["monash-demolition"],
    services: ["google-ads", "meta-ads", "gohighlevel", "automation"],
  },
];
