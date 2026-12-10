import type { LocationPage } from "../types";

// Time-zone facts verified on timeanddate.com (zone pages and Canada DST news) and IANA tzdata 2026e, December 2026.

export const locations: LocationPage[] = [
  // ───────────────────────────── United States ─────────────────────────────
  {
    slug: "united-states",
    name: "United States",
    short: "Ads, GoHighLevel and follow-up for US service businesses",
    title: "GoHighLevel & Ads Expert in the US | Mian Sufyan Rauf",
    description:
      "Google Ads, Meta Ads and GoHighLevel for US businesses. 17+ US companies served, from Smog King to Rouge Ink. Calls booked in your own time zone.",
    h1: "Google Ads, Meta Ads and GoHighLevel specialist for businesses in the United States",
    eyebrow: "Location · United States",
    lede:
      "I'm Mian Sufyan Rauf, and the US is where most of my client work has happened: 17+ American companies so far. I build the part between the ad and the booked call, so the leads you pay for actually get answered.",
    cases: ["smog-king", "rouge-ink-ora-studios"],
    services: ["gohighlevel", "google-ads", "automation"],
    sections: [
      {
        h2: "US work I can show you",
        blocks: [
          {
            t: "p",
            text:
              "Two US projects have full write-ups. [Smog King](/work/smog-king) is an automotive education business: a coach who helps students open their own smog check stations. I built the GoHighLevel account from day one, built the organic funnels that capture the leads, mapped every workflow and rebuilt them into a clean structure, then rewrote the SMS and email copy used by the phone setter, the DM setter and the closer. Those funnels and the CRM have captured 6,798 leads.",
          },
          {
            t: "p",
            text:
              "[Rouge Ink / Ora Studios](/work/rouge-ink-ora-studios) is a beauty studio and academy. I set up GoHighLevel and built an automation that passes every new contact into Flodesk, so their email marketing list grows without anyone exporting spreadsheets.",
          },
          {
            t: "p",
            text:
              "With the Graydots team I also worked on Kingsmen, a US luxury protection and transport website. Beyond those, there are other US companies I can't name publicly, which is how the count reaches 17+.",
          },
        ],
      },
      {
        h2: "Time zones: how a US working day lines up with Islamabad",
        blocks: [
          {
            t: "p",
            text:
              "I'm in Islamabad on Pakistan Standard Time, UTC+5, and Pakistan doesn't change its clocks. Most of the US does: daylight saving runs from the second Sunday in March to the first Sunday in November, so the gap to me shrinks by an hour in summer. Offsets below match [timeanddate.com's New York time zone page](https://www.timeanddate.com/time/zone/usa/new-york) and its pages for the other zones.",
          },
          {
            t: "table",
            caption: "US time zones against Islamabad (UTC+5)",
            head: ["Zone", "Winter offset", "Summer offset", "Islamabad is ahead by"],
            rows: [
              ["Eastern (New York, Miami)", "UTC-5", "UTC-4", "10 hours, or 9 in summer"],
              ["Central (Chicago, Houston)", "UTC-6", "UTC-5", "11 hours, or 10 in summer"],
              ["Mountain (Denver)", "UTC-7", "UTC-6", "12 hours, or 11 in summer"],
              ["Arizona (Phoenix)", "UTC-7", "no change", "12 hours all year"],
              ["Pacific (Los Angeles, Seattle)", "UTC-8", "UTC-7", "13 hours, or 12 in summer"],
            ],
          },
          {
            t: "p",
            text:
              "In practice: 9am in New York in July is 6pm in Islamabad, and 2pm in Chicago in January is 1am for me. A US afternoon is my night, which is often useful: changes I make overnight are live when you start your next day. To talk, the booking calendar offers 15-minute slots across almost the whole day in every time zone and shows them in your own local time, so you pick a slot that suits you and I take it. Your leads don't wait for either of us: the automations reply to every enquiry by SMS and email at any hour.",
          },
        ],
      },
      {
        h2: "Why this kind of system suits American service businesses",
        blocks: [
          {
            t: "p",
            text:
              "A lead who fills in your form on a Sunday night may well have filled in two others, and the business that answers first has the advantage. That's why I spend as much time on what happens after the click as on the ads: an instant SMS and email, a booking link, and a pipeline in [GoHighLevel](/services/gohighlevel) so your setter can see who is new, who was called and who went quiet.",
          },
          {
            t: "p",
            text:
              "Texting leads in the US has a compliance step many owners haven't met yet: US carriers require registration for business texting (A2P 10DLC). I set that up as part of the GoHighLevel build, before the first automated text goes out.",
          },
          {
            t: "p",
            text:
              "The model also fits a common way of selling: a setter qualifies, a closer books. Smog King runs exactly that way, and the copy I wrote for each role is what keeps the hand-offs clean. For local service companies, the front of the system is usually [Google Ads](/services/google-ads) on high-intent searches; for coaches and course sellers it's more often Meta Ads into a funnel.",
          },
        ],
      },
      {
        h2: "Paying from the US",
        blocks: [
          {
            t: "ul",
            items: [
              "Through Upwork, where I'm Upwork Rising Talent with 100% Job Success. Contracts, milestones and payment all stay on the platform.",
              "Or directly, by invoice paid via Wise or bank transfer.",
            ],
          },
          { t: "p", text: "Either way, you know the scope before work starts. My background and credentials are on the [about page](/about)." },
        ],
      },
      {
        h2: "Areas I work with",
        blocks: [
          {
            t: "p",
            text:
              "Clients can be anywhere in the country. The states I see most enquiries from are California, Texas, Florida, New York, Illinois, Georgia, Arizona, North Carolina, Pennsylvania, Ohio and Washington, and the cities range from New York, Los Angeles, Chicago, Houston, Dallas, Phoenix and Miami to Atlanta, Denver, Seattle, San Diego and Philadelphia. Everything is built remotely, so the state matters less than the time zone your customers keep.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Have you worked with US companies before?",
        a: "Yes, 17+ of them. Two have public case studies: Smog King and Rouge Ink / Ora Studios. With Graydots I also worked on Kingsmen, a luxury protection and transport website.",
      },
      {
        q: "Will the time difference slow things down?",
        a: "Usually the reverse. I work while you sleep, so fixes and builds are often ready by your morning. Calls go through a calendar that shows slots in your local time across almost the whole day.",
      },
      {
        q: "Can you handle A2P 10DLC registration for texting in GoHighLevel?",
        a: "Yes. US carriers require registration for business texting (A2P 10DLC), so registering your business is part of every US GoHighLevel build I do.",
      },
      {
        q: "Do you run ads for one state or the whole country?",
        a: "Whatever matches where you can actually serve. A local trade business gets campaigns targeted to its service area; a course or coaching offer can run nationally.",
      },
      {
        q: "Can I hire you through Upwork from the US?",
        a: "Yes. Many US clients prefer it. You can also pay by invoice via Wise or bank transfer.",
      },
    ],
  },

  // ───────────────────────────── Canada ─────────────────────────────
  {
    slug: "canada",
    name: "Canada",
    short: "Lead systems for Canadian service businesses, built end to end",
    title: "Ads & GoHighLevel Specialist, Canada | Mian Sufyan Rauf",
    description:
      "Google Ads, Meta Ads and GoHighLevel CRM for Canadian businesses, built by Mian Sufyan Rauf. Consent-aware follow-up and a weekly lead report.",
    h1: "Google Ads, Meta Ads and GoHighLevel specialist for businesses in Canada",
    eyebrow: "Location · Canada",
    lede:
      "Canada is one of the seven countries I've worked in, and its leads behave a lot like American ones with a few rules of their own. I'm Mian Sufyan Rauf: I set up the ads, the pages, the CRM and the follow-up as one system.",
    cases: ["forge-demolition", "smog-king", "monash-demolition"],
    services: ["google-ads", "gohighlevel", "lead-generation"],
    sections: [
      {
        h2: "What I'd build for a Canadian business",
        blocks: [
          {
            t: "steps",
            items: [
              { name: "Find", body: "Google Ads on the searches people make when they need you now, plus Meta Ads where the offer needs explaining." },
              { name: "Capture", body: "A landing page or form that actually delivers, tested with real enquiries before any budget goes live." },
              { name: "Follow up", body: "Every enquiry lands in a GoHighLevel pipeline and gets an SMS and email straight away, at any hour." },
              { name: "Measure", body: "A plain weekly report: what came in, what it cost, where each lead went." },
            ],
          },
          {
            t: "p",
            text:
              "That's the same [lead generation system](/services/lead-generation) I build everywhere, tuned to your market. The tuning is where Canada differs.",
          },
        ],
      },
      {
        h2: "Why it fits the Canadian market",
        blocks: [
          {
            t: "p",
            text:
              "Consent needs care here. Canada has its own anti-spam law, CASL, so I build forms with a clear opt-in, store that consent on the contact in GoHighLevel, and keep a working unsubscribe on every message. Automated follow-up is only an asset if it's legal to send.",
          },
          {
            t: "p",
            text:
              "Language is the other difference. English and French are both official languages, and in Quebec your customers will expect French. If you serve both, I set up separate campaigns and separate follow-up sequences per language, so a French enquiry gets a French reply. You or your team supply or approve the French copy; I won't pretend to be a native French writer.",
          },
          {
            t: "p",
            text:
              "Seasons can shape demand too. If your work changes between summer and winter, the [Google Ads management](/services/google-ads) side has to shift budget and keywords with the season rather than run one campaign all year.",
          },
        ],
      },
      {
        h2: "Case studies to look at",
        blocks: [
          {
            t: "p",
            text:
              "I've worked with Canadian companies as part of the 64+ businesses I've served across seven countries, but I don't name them publicly. The closest public examples come from other countries:",
          },
          {
            t: "ul",
            items: [
              "[Forge Demolition](/work/forge-demolition), Melbourne, Australia: Google Ads, a GoHighLevel pipeline and automated follow-up, now at 60 quote requests a month from Google Ads alone.",
              "[Monash Demolition](/work/monash-demolition), also in Australia: a broken form found and fixed, then wired into GoHighLevel, giving around 34 quote requests and calls a month.",
              "[Smog King](/work/smog-king), United States: a full GoHighLevel rebuild with setter and closer copy, and 6,798 leads captured.",
            ],
          },
        ],
      },
      {
        h2: "Time difference from Toronto to Vancouver",
        blocks: [
          {
            t: "p",
            text:
              "Islamabad is UTC+5 all year. Toronto, Ottawa and Montreal are UTC-5 in winter and UTC-4 from the second Sunday in March to the first Sunday in November, so I'm 10 hours ahead in winter and 9 in summer. Halifax runs an hour ahead of Toronto, St. John's half an hour ahead of Halifax, and Saskatchewan stays on UTC-6 all year.",
          },
          {
            t: "p",
            text:
              "Three provinces have just changed their rules. As [timeanddate.com reports](https://www.timeanddate.com/news/time/usa-canada-end-dst-2026.html), British Columbia, Alberta and Manitoba did not turn their clocks back on 1 November 2026: British Columbia now stays on UTC-7, Alberta on UTC-6 and Manitoba on UTC-5 all year. That puts Vancouver 12 hours behind me (10am there is 10pm here), Calgary 11 hours behind and Winnipeg 10.",
          },
          {
            t: "p",
            text:
              "You don't need to do the maths. The booking calendar shows 15-minute slots across almost the whole day in your own time zone, and your leads get an instant reply from the automations whatever the clock says.",
          },
        ],
      },
      {
        h2: "Where I'd start with you",
        blocks: [
          {
            t: "p",
            text:
              "Before any new ad spend, I run the free lead-leak check: where your enquiries come from today, whether every form and phone number actually reaches someone, and how long a new lead waits for a reply. In my experience the first fixes are rarely glamorous. A form that fails quietly, a voicemail nobody returns, or a CRM nobody opens will cost more than a weak ad ever will.",
          },
        ],
      },
      {
        h2: "Invoicing for Canadian clients",
        blocks: [
          {
            t: "p",
            text:
              "Two options. Hire and pay through Upwork, where I hold 100% Job Success and Upwork Rising Talent. Or pay my invoice via Wise or bank transfer. More about how I work is on the [about page](/about).",
          },
        ],
      },
      {
        h2: "Areas I work with",
        blocks: [
          {
            t: "p",
            text:
              "I work with businesses across Ontario, Quebec, British Columbia, Alberta, Manitoba, Saskatchewan, Nova Scotia, New Brunswick, Newfoundland and Labrador and Prince Edward Island. That covers cities such as Toronto, Montreal, Vancouver, Calgary, Edmonton, Ottawa, Winnipeg, Mississauga, Hamilton, Quebec City and Halifax.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Can you name your Canadian clients?",
        a: "No. I've worked with companies in Canada, but none have a public case study, so I point to Australian and US projects that show the same kind of build.",
      },
      {
        q: "Is your follow-up compliant with CASL?",
        a: "I build it to collect and record consent, and every message has an unsubscribe. I'm not a lawyer, so for anything unusual check with yours, but consent and opt-outs are built in from the start.",
      },
      {
        q: "Can you run campaigns in French for Quebec?",
        a: "Yes, as separate campaigns and follow-up sequences. The French copy should come from or be checked by a fluent speaker on your side.",
      },
      {
        q: "What's the time difference with Vancouver now?",
        a: "Vancouver is 12 hours behind Islamabad, since British Columbia stopped changing its clocks in November 2026. Toronto is 10 hours behind in winter and 9 in summer.",
      },
      {
        q: "How do Canadian clients pay you?",
        a: "Through Upwork, or by invoice paid via Wise or bank transfer.",
      },
    ],
  },

  // ───────────────────────────── United Kingdom ─────────────────────────────
  {
    slug: "united-kingdom",
    name: "United Kingdom",
    short: "Enquiry systems for UK firms: ads, CRM and instant replies",
    title: "Google Ads & GoHighLevel Expert, UK | Mian Sufyan Rauf",
    description:
      "Mian Sufyan Rauf sets up Google Ads, Meta Ads and GoHighLevel for UK businesses, so every enquiry is answered in minutes. Only 4 to 5 hours apart.",
    h1: "Google Ads, Meta Ads and GoHighLevel specialist for businesses in the United Kingdom",
    eyebrow: "Location · United Kingdom",
    lede:
      "UK clients get the easiest time difference of my Western markets: we share most of a working day. I'm Mian Sufyan Rauf, and I make sure the enquiries your ads produce turn into booked calls and quotes.",
    cases: ["monash-demolition", "rouge-ink-ora-studios", "smog-king"],
    services: ["google-ads", "gohighlevel", "websites"],
    sections: [
      {
        h2: "A shared working day",
        blocks: [
          {
            t: "p",
            text:
              "Islamabad is on UTC+5 and never changes. The UK is on GMT (UTC+0) in winter and British Summer Time (UTC+1) from the last Sunday in March to the last Sunday in October, as [timeanddate.com's London page](https://www.timeanddate.com/time/zone/uk/london) shows. So I'm five hours ahead of London from late October to late March, and four hours ahead in summer.",
          },
          {
            t: "p",
            text:
              "A 9am start in Manchester in January is 2pm for me. A 2pm call in Edinburgh in June is 6pm here. Your whole morning overlaps with my afternoon, which makes same-day fixes realistic. The booking calendar offers 15-minute slots across almost the whole day and shows them in UK time, so you choose. Outside any of our hours, the automations still answer every new enquiry by text and email.",
          },
        ],
      },
      {
        h2: "How UK customers enquire, and what that means for your system",
        blocks: [
          {
            t: "p",
            text:
              "For most service firms the first step is a quote request, and the customer is free to ask your competitors too. A clear, polite reply that arrives first gives you the best chance of the job. That makes speed of reply the cheapest win available: an instant SMS and email from [GoHighLevel](/services/gohighlevel), a link to book a call or site visit, and a reminder if they go quiet.",
          },
          {
            t: "p",
            text:
              "Tone matters. I write follow-up in plain British English, and you approve every message before it goes live. Your reviews matter too, which is why a well-kept Google Business Profile sits next to the [Google Ads](/services/google-ads) in most UK builds.",
          },
          {
            t: "p",
            text:
              "Data rules are part of the job, and UK GDPR applies to the leads you collect. Forms I build say what happens to the person's details, and the CRM records where each contact came from.",
          },
          {
            t: "p",
            text:
              "Finally, the website. A lot of UK service firms have an older site whose form nobody has tested in years. I check it before spending a penny on ads, and if it needs it, I'll rebuild the key pages through my [website and landing page service](/services/websites).",
          },
        ],
      },
      {
        h2: "Leaks I look for in UK businesses",
        blocks: [
          {
            t: "ol",
            items: [
              "A contact form that sends to an old email address, or to nobody at all.",
              "Calls from ads going to a mobile that's on site all day, with no text back when they're missed.",
              "Quote requests answered in a day or two, by which time the customer has booked someone else.",
              "Leads from Facebook sitting in a page inbox instead of the CRM.",
              "No weekly view of what came in, so nobody knows which ads actually pay.",
            ],
          },
          {
            t: "p",
            text:
              "Each of these is cheaper to fix than buying more clicks, which is why the free lead-leak check comes first.",
          },
        ],
      },
      {
        h2: "Examples of the work",
        blocks: [
          {
            t: "p",
            text:
              "I have worked with UK companies as part of the 64+ I've served across seven countries, though I can't name them here. These public case studies are from Australia and the US, but they show exactly the problems I look for:",
          },
          {
            t: "ul",
            items: [
              "[Monash Demolition](/work/monash-demolition) (Australia): the website form looked fine but a broken reCAPTCHA meant it never delivered. Fixed, connected to GoHighLevel by webhook, with Google Ads and a Monday lead report on top: around 34 quote requests and calls a month.",
              "[Rouge Ink / Ora Studios](/work/rouge-ink-ora-studios) (US): a beauty studio's GoHighLevel setup feeding every new contact into Flodesk.",
              "[Smog King](/work/smog-king) (US): a messy CRM mapped and rebuilt, with new SMS and email copy for each sales role.",
            ],
          },
        ],
      },
      {
        h2: "Paying me from the UK",
        blocks: [
          {
            t: "p",
            text:
              "Pay through Upwork if you prefer a platform in the middle, or settle an invoice via Wise or bank transfer. No retainer is needed to start the free lead-leak check. My background and certifications are on the [about page](/about).",
          },
        ],
      },
      {
        h2: "Areas I work with",
        blocks: [
          {
            t: "p",
            text:
              "I work with firms in England, Scotland, Wales and Northern Ireland, from London, Birmingham, Manchester, Leeds, Liverpool, Bristol, Sheffield and Newcastle to Glasgow, Edinburgh, Cardiff and Belfast, and the counties and towns between them.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Which UK companies have you worked with?",
        a: "I've worked with UK businesses but don't name them publicly. My public case studies are Australian and American, and they show the same kind of system I'd build for you.",
      },
      {
        q: "How many hours ahead of the UK are you?",
        a: "Five hours ahead of GMT in winter and four hours ahead during British Summer Time, because Pakistan doesn't use daylight saving.",
      },
      {
        q: "Will the follow-up messages sound American?",
        a: "No. I write UK follow-up in British English, and you approve it before it goes live.",
      },
      {
        q: "Do you handle GDPR in the CRM setup?",
        a: "I build forms and records with it in mind: clear wording on the form, consent stored on the contact, and an unsubscribe on every message. Your own legal adviser should sign off anything unusual.",
      },
      {
        q: "How do I pay from the UK?",
        a: "Through Upwork, or by invoice via Wise or bank transfer.",
      },
    ],
  },

  // ───────────────────────────── Australia ─────────────────────────────
  {
    slug: "australia",
    name: "Australia",
    short: "Quote-request systems for Australian businesses, proven in Melbourne",
    title: "GoHighLevel & Ads Specialist, Australia | Mian Sufyan Rauf",
    description:
      "Google Ads and GoHighLevel lead systems for Australian businesses. Two Melbourne demolition clients now get 90+ quote requests a month from Google Ads.",
    h1: "Google Ads, Meta Ads and GoHighLevel specialist for businesses in Australia",
    eyebrow: "Location · Australia",
    lede:
      "Australia is where my strongest numbers are. Two Melbourne demolition companies run on lead systems I built, and between them they get 90+ quote requests a month from Google Ads alone. I'm Mian Sufyan Rauf, and I'd build the same kind of system for you.",
    cases: ["monash-demolition", "forge-demolition"],
    services: ["google-ads", "gohighlevel", "automation"],
    sections: [
      {
        h2: "Australian clients and results",
        blocks: [
          {
            t: "p",
            text:
              "[Monash Demolition](/work/monash-demolition) came to me with a website form that looked fine but had stopped delivering. A broken reCAPTCHA was swallowing every enquiry and nobody knew. I fixed it, connected the form straight into GoHighLevel by webhook, set up and ran Google Ads, and added a Monday lead report. They now get around 34 quote requests and calls a month, all from Google Ads.",
          },
          {
            t: "p",
            text:
              "[Forge Demolition](/work/forge-demolition) needed a system from scratch: Google Ads bringing in quote requests, a GoHighLevel pipeline tracking every one, and automated follow-up so no lead goes cold. Result: 60 quote requests a month from Google Ads alone.",
          },
          {
            t: "p",
            text:
              "With the Graydots team I also worked on Raf Power, an Australian solar quote funnel. Both demolition clients are in Melbourne, which is why I have a separate page on [lead generation for Melbourne businesses](/locations/australia/melbourne).",
          },
        ],
      },
      {
        h2: "Why the system fits Australian trades and services",
        blocks: [
          {
            t: "p",
            text:
              "When someone needs a tradie or a local service, a Google search and a quote request are a natural first move. That's why [Google Ads](/services/google-ads) sits at the front of both Melbourne systems. Someone typing \"demolition quote\" into Google has a job to give out this month.",
          },
          {
            t: "p",
            text:
              "The quote stage is where the money is usually lost. The owner is on site, the phone goes to voicemail and the form lands in an inbox nobody checks till Friday. So every new enquiry gets an SMS and email straight away, and lands in a pipeline the owner can read on their phone. That's [SMS and email automation](/services/automation) doing the boring work.",
          },
          {
            t: "p",
            text:
              "Meta Ads earn their place for offers that need a picture: solar, renovations, home services with a seasonal promotion. For straight need-it-now trades, Google tends to come first.",
          },
        ],
      },
      {
        h2: "How an Australian project usually runs",
        blocks: [
          {
            t: "steps",
            items: [
              { name: "Lead-leak check", body: "Free. I test your forms and phone paths and look at how fast enquiries get a reply. At Monash, this is the step that found the broken form." },
              { name: "Audit and plan", body: "Ads, site, CRM and follow-up reviewed, with a short list of what to fix first and why." },
              { name: "Build and launch", body: "Campaigns, pages, the GoHighLevel pipeline and the automations, tested with real enquiries before they go live." },
              { name: "Report and improve", body: "A lead report every week, and changes based on which enquiries became jobs, not which ads got clicks." },
            ],
          },
        ],
      },
      {
        h2: "Time zones across Australia",
        blocks: [
          {
            t: "p",
            text:
              "Australia has three main zones and only some states use daylight saving, which runs from the first Sunday in October to the first Sunday in April. Pakistan stays on UTC+5 all year. Figures from [timeanddate.com's Sydney time zone page](https://www.timeanddate.com/time/zone/australia/sydney) and its pages for the other capitals:",
          },
          {
            t: "table",
            caption: "Australian time against Islamabad (UTC+5)",
            head: ["Where", "Offset", "Ahead of Islamabad by"],
            rows: [
              ["Victoria, NSW, ACT, Tasmania", "UTC+10, UTC+11 in daylight saving", "5 hours, 6 in summer"],
              ["Queensland", "UTC+10, no daylight saving", "5 hours all year"],
              ["South Australia", "UTC+9:30, UTC+10:30 in daylight saving", "4.5 hours, 5.5 in summer"],
              ["Northern Territory", "UTC+9:30, no daylight saving", "4.5 hours all year"],
              ["Western Australia", "UTC+8, no daylight saving", "3 hours all year"],
            ],
          },
          {
            t: "p",
            text:
              "So 2pm in Sydney in January is 8am in Islamabad, and 2pm in Perth is 11am. Your afternoon is my morning. The booking calendar shows 15-minute slots in your local time across almost the whole day, and the automations reply to leads overnight and on weekends.",
          },
        ],
      },
      {
        h2: "Invoices and payment",
        blocks: [
          {
            t: "p",
            text:
              "Australian clients pay through Upwork or by invoice via Wise or bank transfer. Both work fine; it's your choice. If you want to know who you're dealing with first, read [my background](/about).",
          },
        ],
      },
      {
        h2: "Areas I work with",
        blocks: [
          {
            t: "p",
            text:
              "I work with businesses in Victoria, New South Wales, Queensland, Western Australia, South Australia, Tasmania, the ACT and the Northern Territory. Clients and prospects come from Melbourne, Sydney, Brisbane, Perth, Adelaide, the Gold Coast, Canberra, Hobart, Newcastle and Geelong, and from regional towns where one good Google Ads campaign can cover the whole service area.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Do you have Australian clients I can look at?",
        a: "Yes. Monash Demolition and Forge Demolition, both in Melbourne, have full case studies. Together they get 90+ quote requests a month from Google Ads alone.",
      },
      {
        q: "Do you only work with demolition companies?",
        a: "No. Demolition is where my Australian proof is, but the same system suits any business that lives on quote requests: trades, solar, renovations, cleaning, and professional services.",
      },
      {
        q: "How far ahead of Sydney and Melbourne is Islamabad?",
        a: "It's the other way round: Sydney and Melbourne are 5 hours ahead of Islamabad, or 6 during Australian daylight saving.",
      },
      {
        q: "Can you fix a website form that's stopped sending enquiries?",
        a: "That's exactly what I found at Monash Demolition. I test every form with real submissions before any ad budget goes live.",
      },
      {
        q: "How do Australian clients pay?",
        a: "Through Upwork, or by invoice paid via Wise or bank transfer.",
      },
    ],
  },

  // ───────────────────────────── Netherlands ─────────────────────────────
  {
    slug: "netherlands",
    name: "Netherlands",
    short: "Ads, CRM and follow-up for Dutch businesses, in Dutch or English",
    title: "Ads & GoHighLevel Expert, Netherlands | Mian Sufyan Rauf",
    description:
      "Mian Sufyan Rauf builds Google Ads, Meta Ads and GoHighLevel follow-up for Dutch businesses. GDPR-minded forms and a working day 3 to 4 hours apart.",
    h1: "Google Ads, Meta Ads and GoHighLevel specialist for businesses in the Netherlands",
    eyebrow: "Location · Netherlands",
    lede:
      "The Netherlands is one of the seven countries my client work spans. I'm Mian Sufyan Rauf, a lead generation specialist in Islamabad, and I build the full route from an ad to a booked call: campaigns, landing pages, CRM and follow-up.",
    cases: ["forge-demolition", "smog-king", "rouge-ink-ora-studios"],
    services: ["meta-ads", "gohighlevel", "websites"],
    sections: [
      {
        h2: "Only three or four hours apart",
        blocks: [
          {
            t: "p",
            text:
              "The Netherlands uses Central European Time, UTC+1, and moves to UTC+2 from the last Sunday in March to the last Sunday in October. Islamabad stays on UTC+5. You can check both on [timeanddate.com's Amsterdam page](https://www.timeanddate.com/time/zone/netherlands/amsterdam). I'm four hours ahead of Amsterdam in winter and three in summer.",
          },
          {
            t: "p",
            text:
              "A 10am meeting in Rotterdam in May is 1pm for me; a 3pm call from Utrecht in December is 7pm. Most of the Dutch working day falls inside mine. The booking calendar lists 15-minute slots across almost the whole day, shown in Dutch time, and the automations answer new leads even while you're closed.",
          },
        ],
      },
      {
        h2: "What a Dutch build looks like",
        blocks: [
          { t: "h3", text: "Two languages, chosen on purpose" },
          {
            t: "p",
            text:
              "Dutch is the language of the local market, even where your customers also read English. I usually run ads and landing pages in Dutch for local customers, and in English only where your buyers are expats or international firms. Dutch copy comes from you or a native writer; I build the structure, the campaigns and the automations around it.",
          },
          { t: "h3", text: "Privacy as standard" },
          {
            t: "p",
            text:
              "The GDPR applies to the leads you collect. My forms explain how details are used, consent is stored on the contact in [GoHighLevel](/services/gohighlevel), and every follow-up email has a clear way out.",
          },
          { t: "h3", text: "Ads that suit the offer" },
          {
            t: "p",
            text:
              "For local services, Google search is the obvious front door. For offers that sell on looks, such as interiors, beauty or courses, [Meta Ads](/services/meta-ads) on Instagram and Facebook often bring cheaper first contacts, which the CRM then warms up. Either way, the follow-up gives every new lead a quick way to reply and book.",
          },
          { t: "h3", text: "A site that earns the click" },
          {
            t: "p",
            text:
              "A page that shows what you do, what it roughly involves and how to book will beat a page full of slogans. I build those pages through my [website and funnel service](/services/websites), and test every form on them before launch.",
          },
        ],
      },
      {
        h2: "The first month, step by step",
        blocks: [
          {
            t: "ol",
            items: [
              "Free lead-leak check: I look at where your enquiries come from today and where they slip away, from the ad to the first reply.",
              "Audit and plan: a short written plan covering ads, site, forms, CRM and follow-up, ranked by what will save the most enquiries first.",
              "Build and launch: campaigns, Dutch or English landing pages, the GoHighLevel pipeline and automations, all tested with real submissions.",
              "Report and improve: a weekly report showing what came in, what it cost and where each lead ended up, followed by changes based on actual sales.",
            ],
          },
          {
            t: "p",
            text:
              "You keep the plan from the first two steps even if we never work together. It's yours to hand to an in-house team or another agency.",
          },
          {
            t: "p",
            text:
              "Because Amsterdam and Islamabad share most of the working day, questions during the build usually get an answer the same afternoon. That keeps a launch moving without weekly status meetings that nobody enjoys.",
          },
        ],
      },
      {
        h2: "Proof from other countries",
        blocks: [
          {
            t: "p",
            text:
              "I've worked with Dutch companies as part of 64+ businesses across seven countries, but I don't publish their names. The case studies below are from Australia and the US. They show the build, not a Dutch result:",
          },
          {
            t: "ul",
            items: [
              "[Forge Demolition](/work/forge-demolition), Australia: Google Ads, a GoHighLevel pipeline and automated follow-up producing 60 quote requests a month.",
              "[Smog King](/work/smog-king), US: GoHighLevel built from day one with organic funnels, 6,798 leads captured.",
              "[Rouge Ink / Ora Studios](/work/rouge-ink-ora-studios), US: GoHighLevel passing every new contact into Flodesk for email marketing.",
            ],
          },
        ],
      },
      {
        h2: "Invoicing",
        blocks: [
          {
            t: "p",
            text:
              "You can hire me on Upwork and pay there, or pay an invoice by Wise or bank transfer. Nothing more complicated than that. There's more on my credentials on the [about page](/about).",
          },
        ],
      },
      {
        h2: "Areas I work with",
        blocks: [
          {
            t: "p",
            text:
              "I work with businesses across North Holland, South Holland, Utrecht, North Brabant, Gelderland, Overijssel, Limburg, Groningen and the other provinces. Typical cities are Amsterdam, Rotterdam, The Hague, Utrecht, Eindhoven, Groningen, Tilburg, Almere, Breda and Nijmegen.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Can I see a Dutch case study?",
        a: "Not a named one. I've worked with companies in the Netherlands, but my public case studies are from Australia and the US.",
      },
      {
        q: "Will my ads and emails be in Dutch?",
        a: "If your customers are Dutch, yes. You or a native writer provide or check the Dutch copy, and I build the campaigns, pages and automations around it.",
      },
      {
        q: "Is GoHighLevel usable under the GDPR?",
        a: "I set it up to store consent on each contact and give every message an unsubscribe. Your own privacy policy and legal checks still apply.",
      },
      {
        q: "What's the time difference with Amsterdam?",
        a: "Islamabad is four hours ahead in winter and three hours ahead during Dutch summer time.",
      },
      {
        q: "How do Dutch clients pay?",
        a: "Via Upwork, or by invoice through Wise or bank transfer.",
      },
    ],
  },

  // ───────────────────────────── UAE ─────────────────────────────
  {
    slug: "uae",
    name: "UAE",
    short: "Lead systems for UAE businesses, one hour from Islamabad",
    title: "Google Ads & GoHighLevel Expert, UAE | Mian Sufyan Rauf",
    description:
      "Google Ads, Meta Ads and GoHighLevel CRM for businesses in Dubai, Abu Dhabi and across the UAE, by Mian Sufyan Rauf, just one hour ahead of you.",
    h1: "Google Ads, Meta Ads and GoHighLevel specialist for businesses in the UAE",
    eyebrow: "Location · UAE",
    lede:
      "Of all my international markets, the UAE is the closest in time: one hour, all year. I'm Mian Sufyan Rauf, and I set up the ads, pages and CRM that turn enquiries in the Emirates into booked calls.",
    cases: ["smog-king", "monash-demolition", "forge-demolition"],
    services: ["meta-ads", "google-ads", "automation"],
    sections: [
      {
        h2: "One hour apart, no clock changes",
        blocks: [
          {
            t: "p",
            text:
              "The UAE runs on Gulf Standard Time, UTC+4, and Pakistan runs on UTC+5. Neither uses daylight saving, as [timeanddate.com's Dubai page](https://www.timeanddate.com/time/zone/united-arab-emirates/dubai) confirms, so the gap never moves: 10am in Dubai is 11am in Islamabad, every day of the year. Our working days overlap almost completely.",
          },
          {
            t: "p",
            text:
              "You can still book whenever suits you. The calendar has 15-minute slots across almost the whole day, shown in UAE time. And the automations reply to every new lead immediately, whether it arrives at noon or after midnight.",
          },
        ],
      },
      {
        h2: "Built for how the UAE market buys",
        blocks: [
          {
            t: "p",
            text:
              "The UAE is a mixed market. Arabic is the official language and English is widely used in business, and many customers are expatriates. That shapes the build in a few concrete ways:",
          },
          {
            t: "ul",
            items: [
              "Campaigns by audience. An English campaign for expats and businesses, an Arabic one where your customers prefer it. Arabic copy comes from you or a native writer.",
              "Short forms, quick replies. The follow-up is brief and makes replying and booking easy from a phone.",
              "Visual offers on Meta. Property, interiors, clinics, events and premium services often sell through pictures, which is where [Meta Ads](/services/meta-ads) on Instagram and Facebook do well.",
              "Search for urgent needs. Repairs, cleaning, movers and other need-it-today services are better served by [Google Ads](/services/google-ads) on high-intent searches.",
            ],
          },
          {
            t: "p",
            text:
              "Underneath it all, every enquiry lands in GoHighLevel, gets an SMS and email straight away, and moves through a pipeline your team can see. That's the [automation work](/services/automation) that stops a hot lead going cold while your sales person is in a meeting.",
          },
        ],
      },
      {
        h2: "What I usually find first",
        blocks: [
          {
            t: "p",
            text:
              "UAE businesses often spend well on ads and then lose the lead in the hand-off. The patterns I check for in the free lead-leak check:",
          },
          {
            t: "ul",
            items: [
              "Enquiries split across a website form, Instagram messages, a shared inbox and several personal phones, with nobody owning the whole list.",
              "Sales staff replying hours later, after the customer has already spoken to a competitor.",
              "No record of which campaign a lead came from, so budget follows guesses rather than results.",
              "Landing pages built for desktop when most visitors arrive from a phone.",
            ],
          },
          {
            t: "p",
            text:
              "Pulling all of that into one GoHighLevel pipeline, with an instant reply and a clear owner for each lead, usually does more for sales than a bigger ad budget. Then a weekly report shows what each channel really produced.",
          },
          {
            t: "p",
            text:
              "None of this needs a large team on your side. One person who answers the leads the system hands them is enough, and the pipeline shows them exactly who to call next.",
          },
        ],
      },
      {
        h2: "Relevant case studies",
        blocks: [
          {
            t: "p",
            text:
              "I've worked with businesses in the UAE as part of the 64+ companies I've served across seven countries, without naming them. The case studies here are from the US and Australia, chosen because they show what I'd set up for you:",
          },
          {
            t: "ul",
            items: [
              "[Smog King](/work/smog-king) (US): a sales process split between a phone setter, DM setter and closer, with GoHighLevel workflows rebuilt and copy rewritten for each. Useful if your team handles leads in stages.",
              "[Monash Demolition](/work/monash-demolition) (Australia): a website form that silently failed, found and fixed, then wired into GoHighLevel. Around 34 quote requests and calls a month.",
              "[Forge Demolition](/work/forge-demolition) (Australia): 60 quote requests a month from Google Ads with automated follow-up on every lead.",
            ],
          },
        ],
      },
      {
        h2: "Paying me from the UAE",
        blocks: [
          {
            t: "p",
            text:
              "Pay through Upwork, or by invoice via Wise or bank transfer. If you'd like to know more about me first, the [about page](/about) has my background and certifications.",
          },
        ],
      },
      {
        h2: "Areas I work with",
        blocks: [
          {
            t: "p",
            text:
              "I work with businesses in all seven emirates: Abu Dhabi, Dubai, Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah and Fujairah. That includes Dubai city and its business districts, Abu Dhabi city and Al Ain, and the towns across the northern emirates.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "What's the time difference between the UAE and Islamabad?",
        a: "One hour. Islamabad is UTC+5 and the UAE is UTC+4, and neither changes its clocks.",
      },
      {
        q: "Have you worked with UAE businesses?",
        a: "Yes, as part of the 64+ companies I've worked with across seven countries. I don't name them, so my linked case studies are from the US and Australia.",
      },
      {
        q: "Can you run Arabic and English campaigns?",
        a: "Yes, as separate campaigns with their own follow-up. The Arabic copy should be written or checked by a native speaker on your side.",
      },
      {
        q: "Google Ads or Meta Ads for a Dubai business?",
        a: "It depends on the offer. Urgent services usually start on Google; visual or premium offers often do better on Instagram and Facebook. Many clients end up running both.",
      },
      {
        q: "How do I pay from the UAE?",
        a: "Through Upwork, or by invoice paid via Wise or bank transfer.",
      },
    ],
  },

  // ───────────────────────────── Pakistan ─────────────────────────────
  {
    slug: "pakistan",
    name: "Pakistan",
    short: "Ads, CRM and follow-up for Pakistani businesses, from Islamabad",
    title: "GoHighLevel & Ads Specialist, Pakistan | Mian Sufyan Rauf",
    description:
      "Islamabad-based Mian Sufyan Rauf sets up Google Ads, Meta Ads and GoHighLevel follow-up for Pakistani businesses. Same time zone, local knowledge.",
    h1: "Google Ads, Meta Ads and GoHighLevel specialist for businesses in Pakistan",
    eyebrow: "Location · Pakistan",
    lede:
      "Pakistan is home. I'm Mian Sufyan Rauf, based in Islamabad, and most of my work is for clients abroad. That means a Pakistani business gets the same systems I build for Australian and American companies, from someone who keeps the same hours and knows how customers here behave.",
    cases: ["smog-king", "forge-demolition", "rouge-ink-ora-studios"],
    services: ["meta-ads", "gohighlevel", "automation"],
    sections: [
      {
        h2: "What you get from working with someone local",
        blocks: [
          {
            t: "p",
            text:
              "No time zone maths. We're both on Pakistan Standard Time, UTC+5, all year; the country doesn't use daylight saving, as [timeanddate.com's Islamabad page](https://www.timeanddate.com/time/zone/pakistan/islamabad) confirms. Your working day is my working day. The booking calendar still offers 15-minute slots across almost the whole day, and the automations reply to leads at night and on weekends when nobody in the office is watching.",
          },
          {
            t: "p",
            text:
              "Local knowledge. I live in the market you sell to, so follow-up can be written in Urdu, English or both, in the tone your customers expect, and I can check your page and forms as a customer here would. A system copied from a US template wouldn't start there. Mine does.",
          },
          {
            t: "p",
            text:
              "International standards. After seven years and 64+ companies across seven countries, I build to the level overseas clients expect: tested forms, a clean pipeline, and a weekly report that ties spend to real enquiries.",
          },
        ],
      },
      {
        h2: "How the system works for Pakistani businesses",
        blocks: [
          {
            t: "p",
            text:
              "For consumer offers, [Meta Ads](/services/meta-ads) on Facebook and Instagram are a sensible starting point to test, particularly for education, clinics, real estate, e-commerce and services aimed at households. Google search still matters for urgent and high-value needs, so I add search campaigns where people are clearly looking.",
          },
          {
            t: "p",
            text:
              "The weak point I see most often is what happens after the enquiry. Messages pile up in a page inbox, a staff member replies the next day, and the customer has already gone elsewhere. I fix that with a [GoHighLevel](/services/gohighlevel) pipeline that collects every lead in one place, an instant reply, and reminders for your team so no one gets forgotten.",
          },
          {
            t: "p",
            text:
              "For businesses selling to customers abroad, such as exporters or service firms with overseas clients, the build looks more like my international work: English campaigns, an English site, and [follow-up automation](/services/automation) timed to the buyer's day.",
          },
        ],
      },
      {
        h2: "Businesses I'm a good fit for here",
        blocks: [
          {
            t: "ul",
            items: [
              "Schools, academies and training institutes that run admissions campaigns and need every enquiry followed up before the intake closes.",
              "Clinics and service providers who get dozens of messages a day and lose track of who was answered.",
              "Real estate developers and agents running Meta Ads to forms, where speed of the first call decides the sale.",
              "Online stores that need a proper landing page, tracking and follow-up emails rather than another boosted post.",
              "Software houses and agencies selling abroad that want their own lead system built to international standards.",
            ],
          },
          {
            t: "p",
            text:
              "If you're not sure where you fit, the free lead-leak check is the place to begin. I'll show you where enquiries are slipping away now, and you keep the plan either way.",
          },
          {
            t: "p",
            text:
              "Local projects get the same process as overseas ones: a check, a written plan, a tested build and a weekly report. The only difference is that we never have to schedule around a time zone.",
          },
        ],
      },
      {
        h2: "Case studies",
        blocks: [
          {
            t: "p",
            text:
              "I've worked with companies in Pakistan, but I keep those clients private. The public case studies are from the US and Australia:",
          },
          {
            t: "ul",
            items: [
              "[Smog King](/work/smog-king), US: GoHighLevel and organic funnels that captured 6,798 leads, with workflows rebuilt and copy rewritten for each sales role.",
              "[Forge Demolition](/work/forge-demolition), Australia: Google Ads, a pipeline and automated follow-up, 60 quote requests a month.",
              "[Rouge Ink / Ora Studios](/work/rouge-ink-ora-studios), US: a beauty studio's GoHighLevel setup passing every contact into Flodesk.",
            ],
          },
        ],
      },
      {
        h2: "Payment",
        blocks: [
          {
            t: "p",
            text:
              "Same as for anyone: through Upwork, or by invoice paid via bank transfer or Wise. You can read [more about me](/about) before deciding.",
          },
        ],
      },
      {
        h2: "Areas I work with",
        blocks: [
          {
            t: "p",
            text:
              "I'm based in Islamabad and work with businesses across Punjab, Sindh, Khyber Pakhtunkhwa, Balochistan, Islamabad Capital Territory, Gilgit-Baltistan and Azad Kashmir. Cities include Islamabad, Rawalpindi, Lahore, Karachi, Faisalabad, Multan, Peshawar, Sialkot, Gujranwala, Hyderabad and Quetta.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Do you work with Pakistani businesses or only foreign clients?",
        a: "Both. Most of my work is for overseas clients, but I've worked with companies in Pakistan too and I'm happy to take on local projects.",
      },
      {
        q: "Can the follow-up handle enquiries in Urdu?",
        a: "Yes. I write replies in the language and style your customers use, and route conversations into one pipeline so your team can answer them.",
      },
      {
        q: "Should a Pakistani business use Meta Ads or Google Ads?",
        a: "Meta Ads are a sensible first test for many consumer offers. Google Ads work well for urgent or high-value searches. The free lead-leak check tells us which fits you.",
      },
      {
        q: "Is GoHighLevel worth it for a business in Pakistan?",
        a: "If you get enough enquiries that some are being missed or answered late, usually yes. If you get very few, fixing the ads and the page comes first.",
      },
      {
        q: "How do Pakistani clients pay?",
        a: "Through Upwork, or by invoice paid via bank transfer or Wise.",
      },
    ],
  },

  // ───────────────────────────── Melbourne ─────────────────────────────
  {
    slug: "melbourne",
    parent: "australia",
    name: "Melbourne",
    short: "Lead systems for Melbourne businesses, from Monash and Forge",
    title: "Google Ads & GoHighLevel, Melbourne | Mian Sufyan Rauf",
    description:
      "Two Melbourne demolition firms get 90+ quote requests a month from systems Mian Sufyan Rauf built: Google Ads, GoHighLevel and instant follow-up.",
    h1: "Google Ads, Meta Ads and GoHighLevel specialist for businesses in Melbourne",
    eyebrow: "Location · Melbourne",
    lede:
      "Melbourne is the one city with its own page, because two of my clients are here and the results are public. I'm Mian Sufyan Rauf: I built the lead systems for Monash Demolition and Forge Demolition, which bring in 90+ quote requests a month between them from Google Ads alone.",
    cases: ["monash-demolition", "forge-demolition"],
    services: ["google-ads", "gohighlevel", "automation"],
    sections: [
      {
        h2: "Monash Demolition: the form that never sent",
        blocks: [
          {
            t: "p",
            text:
              "Monash Demolition, in the Melbourne area, had a website form that looked perfectly normal. Visitors filled it in, pressed send, and saw nothing wrong. But a broken reCAPTCHA meant the enquiries never arrived. Jobs were being lost and nobody knew.",
          },
          {
            t: "steps",
            items: [
              { name: "Found the leak", body: "I tested the form end to end, traced the failure to the reCAPTCHA and fixed it." },
              { name: "Connected it", body: "The form now posts straight into GoHighLevel by webhook, so no enquiry depends on someone checking an inbox." },
              { name: "Brought in demand", body: "I set up and run the Google Ads campaigns that every lead now comes from." },
              { name: "Reported it", body: "A Monday lead report shows what came in the week before." },
            ],
          },
          {
            t: "p",
            text:
              "The result is around 34 quote requests and calls a month. The full story is in the [Monash Demolition case study](/work/monash-demolition).",
          },
        ],
      },
      {
        h2: "Forge Demolition: built from scratch",
        blocks: [
          {
            t: "p",
            text:
              "Forge Demolition, also in Melbourne, needed the whole system. I set up Google Ads to bring in quote requests, a GoHighLevel pipeline that tracks every one from first contact onwards, and automated follow-up for each new lead so nobody goes cold while the team is on site. It now brings in 60 quote requests a month, again from Google Ads alone. See the [Forge Demolition case study](/work/forge-demolition).",
          },
        ],
      },
      {
        h2: "What the two systems have in common",
        blocks: [
          {
            t: "p",
            text:
              "Neither result came from clever ads alone. In both cases the work started by checking that every enquiry could actually reach the business, then making sure each one was answered and tracked. Google Ads only got more budget once the path behind them held up. Both owners also get a plain report, so they can see which weeks were busy and why, without logging in to anything.",
          },
        ],
      },
      {
        h2: "What I'd build for other Melbourne businesses",
        blocks: [
          {
            t: "p",
            text:
              "Demolition is where the proof is, but the pattern suits any Melbourne business that wins work through quotes: builders, landscapers, plumbers, electricians, removalists, cleaners, solar installers, clinics and professional firms. The parts are the same:",
          },
          {
            t: "ul",
            items: [
              "[Google Ads campaigns](/services/google-ads) targeted to the suburbs you actually service, so you're not paying for clicks from across the state.",
              "Forms and calls tested with real submissions, then fed into a [GoHighLevel pipeline](/services/gohighlevel).",
              "An instant SMS and email to every new enquiry, plus reminders if they don't book. That's the [follow-up automation](/services/automation).",
              "A weekly report in plain English, judged by quotes and jobs, not clicks.",
            ],
          },
          {
            t: "p",
            text:
              "If you're elsewhere in the country, the wider [Australia page](/locations/australia) covers the other states.",
          },
        ],
      },
      {
        h2: "Melbourne and Islamabad clocks",
        blocks: [
          {
            t: "p",
            text:
              "Melbourne is on AEST, UTC+10, and switches to AEDT, UTC+11, from the first Sunday in October to the first Sunday in April. Islamabad stays on UTC+5. Melbourne is therefore 5 hours ahead of me in winter and 6 hours ahead in summer, per [timeanddate.com's Melbourne page](https://www.timeanddate.com/time/zone/australia/melbourne). A 3pm call in Melbourne in February is 9am in Islamabad. The booking calendar shows 15-minute slots across almost the whole day in Melbourne time, and the automations answer leads overnight.",
          },
        ],
      },
      {
        h2: "Areas I work with",
        blocks: [
          {
            t: "p",
            text:
              "I work with businesses across the CBD and inner suburbs, the northern suburbs including Campbellfield, Broadmeadows and Epping, the eastern suburbs, the south-eastern suburbs around Dandenong and Clayton, the western suburbs, the Mornington Peninsula, the Yarra Ranges and Geelong.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Are Monash Demolition and Forge Demolition real Melbourne clients?",
        a: "Yes. Both are Melbourne demolition companies I built lead systems for, and both case studies are on this site.",
      },
      {
        q: "Can you target only certain Melbourne suburbs?",
        a: "Yes. Google Ads can be limited to the areas you service, so you don't pay for clicks from customers you can't reach.",
      },
      {
        q: "Do you work with Melbourne businesses outside demolition?",
        a: "Yes. Any business that lives on quote requests and calls can use the same system.",
      },
      {
        q: "What's the time difference between Melbourne and Islamabad?",
        a: "Melbourne is 5 hours ahead during AEST and 6 hours ahead during daylight saving (AEDT).",
      },
      {
        q: "Can you check if my website form is actually sending enquiries?",
        a: "Yes, that's part of the free lead-leak check. It's how the Monash Demolition problem was found.",
      },
    ],
  },
];
