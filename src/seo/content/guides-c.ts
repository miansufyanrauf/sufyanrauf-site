import type { GuidePage } from "../types";

// Batch published 2026-12-21. No outside prices or statistics are quoted in these guides;
// anything about a specific product should be checked on that product's own pages.

export const guidesC: GuidePage[] = [
  {
    slug: "missed-call-text-back-vs-answering-service",
    name: "Text-back vs answering service",
    title: "Missed-Call Text-Back vs Answering Service | Mian Sufyan Rauf",
    description:
      "Missed-call text-back, voicemail, an answering service or an AI receptionist: what each one does with a missed call, what it costs you, and which to pick.",
    h1: "Missed-call text-back vs voicemail, answering service or AI receptionist: which should you use?",
    eyebrow: "Guide",
    updated: "2026-12-21",
    published: "2026-12-21",
    readMinutes: 6,
    services: ["automation", "ai-solutions", "gohighlevel"],
    lede:
      "If you miss calls because you are busy doing the work, missed-call text-back is the cheapest fix that still gets the caller talking to you, and it suits most small service businesses. An answering service or an AI receptionist makes sense once calls are frequent, urgent or need a real answer on the spot, and voicemail on its own is the option that loses the most enquiries.",
    sections: [
      {
        h2: "What actually happens to a call you miss?",
        blocks: [
          {
            t: "p",
            text: "Most people who ring a business they found online are ringing more than one. If nobody answers, they do not wait for a callback. They try the next number. So the real question is not how to record the missed call, it is how to stay in the conversation before the caller moves on. To see what your missed calls are costing, try the [missed call cost calculator](/tools/missed-call-calculator).",
          },
          {
            t: "p",
            text: "There are four common ways to handle it. They differ in how fast the caller hears back, how much it costs you, and how much of the conversation still lands on you.",
          },
        ],
      },
      {
        h2: "How do the four options compare?",
        blocks: [
          {
            t: "table",
            caption: "Four ways to handle a missed call, compared in plain terms",
            head: ["Option", "What the caller gets", "Who does the work", "Best for"],
            rows: [
              ["Voicemail only", "A beep and silence until you listen", "You, later", "Very low call volume where callers expect to wait"],
              ["Missed-call text-back", "A text from your business within seconds", "Automation sends the first message, you reply when free", "Trades, studios, clinics and anyone on the tools or with clients"],
              ["Answering service (people)", "A person who takes a message or books them in", "An outside team, paid per call or per month", "High volume, older callers, businesses that must always answer"],
              ["AI receptionist", "A voice or text agent that answers questions and books", "Software, set up and checked by you", "Repetitive questions and bookings, after-hours enquiries"],
            ],
          },
          {
            t: "p",
            text: "None of these is free of work. Text-back still needs someone to reply. An answering service still needs clear instructions and a way to pass messages on. An AI receptionist needs good information to work from and regular checks that it is answering correctly.",
          },
        ],
      },
      {
        h2: "When is missed-call text-back the right choice?",
        blocks: [
          {
            t: "ul",
            items: [
              "You miss calls because your hands are busy, not because nobody works there.",
              "Most callers want a quote, a booking or a quick answer, not an emergency.",
              "Someone on the team can reply to texts within the hour during working times.",
              "You want something that costs little to run and can be live within days.",
            ],
          },
          {
            t: "p",
            text: "This is the setup I build most often, because it fixes the biggest leak for the smallest cost. The text keeps the caller from ringing the next business, and the conversation lands in one inbox with the contact saved, so nothing depends on someone remembering to check a call log. How it works step by step is in [the missed-call text-back guide](/guides/missed-call-text-back).",
          },
        ],
      },
      {
        h2: "When should you pay for an answering service or an AI receptionist?",
        blocks: [
          {
            t: "p",
            text: "A text is a holding message. If your callers need a real answer immediately, or you get so many calls that replying to texts becomes its own job, you need something that talks back.",
          },
          {
            t: "ul",
            items: [
              "Choose people (an answering service) when callers are anxious or older, calls are sensitive, or you need judgement on each call.",
              "Choose an AI receptionist when the same handful of questions comes up all day, bookings follow simple rules, and you want cover after hours without paying per call. Read every conversation for the first few weeks.",
              "Keep text-back running underneath either one, so any call that still slips through gets a message.",
            ],
          },
          {
            t: "note",
            text: "AI receptionists are improving quickly, but they still make mistakes. Give them a narrow job, a clear way to hand over to a person, and check their transcripts. I cover how I set these up on the [AI solutions page](/services/ai-solutions).",
          },
        ],
      },
      {
        h2: "What does a good setup look like in practice?",
        blocks: [
          {
            t: "steps",
            items: [
              { name: "One business number", body: "Use one tracked number on your website, ads and Google listing, so every call is in one place and you can see where it came from." },
              { name: "Text-back on every missed call", body: "A short message that names your business and asks what the caller needs." },
              { name: "Replies in one inbox", body: "Texts, form enquiries and messages land in the same CRM inbox, on your phone and on desktop." },
              { name: "An owner and a time limit", body: "Every new enquiry has a person responsible and a time by which they reply. A reminder fires if they do not." },
              { name: "Upgrade only where the data says so", body: "If you see lots of after-hours calls or the same question over and over, that is when an AI receptionist or answering service earns its cost." },
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: "Is missed-call text-back cheaper than an answering service?",
        a: "Usually, yes. Text-back runs on your CRM and phone system and costs little per message, while an answering service charges for people's time. The trade-off is that you still have to reply to the texts.",
      },
      {
        q: "Can I use an AI receptionist and text-back together?",
        a: "Yes, and I recommend it. The AI answers what it can, and text-back catches any call that still goes unanswered.",
      },
      {
        q: "Will callers find an automatic text annoying?",
        a: "Not if it is short, names your business and asks a simple question. Most people are relieved to get any response at all after ringing several businesses.",
      },
      {
        q: "How quickly can this be set up?",
        a: "A basic missed-call text-back with a shared inbox is usually live within a few days, depending on how long your phone number and any texting registration take.",
      },
    ],
  },
  {
    slug: "is-google-ads-worth-it-for-small-business",
    name: "Is Google Ads worth it?",
    title: "Is Google Ads Worth It for a Small Business? | Mian Sufyan Rauf",
    description:
      "When Google Ads pays off for a small service business, when it wastes money, how to set a starting budget, and the setup mistakes that burn it fastest.",
    h1: "Is Google Ads worth it for a small business?",
    eyebrow: "Guide",
    updated: "2026-12-21",
    published: "2026-12-21",
    readMinutes: 7,
    services: ["google-ads", "websites", "lead-generation"],
    lede:
      "Google Ads is worth it for a small business when people already search for what you sell, a single job is worth clearly more than the cost of winning it, and you answer enquiries fast. It wastes money when the campaign is set up loosely, sends clicks to a page that does not convert, or nobody follows up the leads it brings in.",
    sections: [
      {
        h2: "Why does Google Ads work so well for some businesses and not others?",
        blocks: [
          {
            t: "p",
            text: "Search ads show up at the moment someone types what they need: a plumber near them, a bookkeeper, a kitchen renovation quote. That intent is the whole advantage. You are not persuading anyone to want something, you are showing up when they already do.",
          },
          {
            t: "p",
            text: "The businesses that struggle usually have one of three problems. Not enough people search for their service, the margin on a job is too thin to pay for clicks, or the leads arrive and are handled slowly. The first two are about fit. The third is fixable, and it is where most of the waste I find in ad accounts actually sits.",
          },
        ],
      },
      {
        h2: "How do you know if Google Ads fits your business?",
        blocks: [
          {
            t: "ul",
            items: [
              "People search for your service by name in your area. If you have to explain what you do before anyone wants it, social ads often fit better.",
              "One customer is worth enough to pay for several clicks that do not convert. High-value jobs and repeat customers make the numbers easy.",
              "You can take the work. Ads that bring enquiries you cannot fulfil just teach you to turn the ads off.",
              "You can reply quickly. Search leads compare several businesses at once, and the first useful reply usually wins.",
            ],
          },
          {
            t: "p",
            text: "If you are weighing search against social, [Google Ads vs Meta Ads](/guides/google-ads-vs-meta-ads) goes through that choice in detail.",
          },
        ],
      },
      {
        h2: "How much should a small business spend to start?",
        blocks: [
          {
            t: "p",
            text: "There is no honest single number, because click prices vary enormously by industry and city. The way I set a starting budget is to work backwards from what a customer is worth.",
          },
          {
            t: "steps",
            items: [
              { name: "Know what a customer is worth", body: "Average job value, and how many jobs a customer brings over a year." },
              { name: "Decide what you would pay to win one", body: "Pick a cost per customer you would happily pay every time." },
              { name: "Estimate your conversion rates", body: "Roughly how many enquiries turn into customers, and how many clicks turn into enquiries. Be conservative at first." },
              { name: "Fund enough to learn", body: "The first month is about collecting data, so budget for enough clicks to see which searches bring real enquiries, then cut the rest." },
            ],
          },
          {
            t: "note",
            text: "Ad spend is paid to Google directly from your own account. Management is a separate fee to whoever runs the campaigns. Make sure the ad account is in your name.",
          },
        ],
      },
      {
        h2: "What setup mistakes waste the most money?",
        blocks: [
          {
            t: "ul",
            items: [
              "Sending every click to the homepage instead of a page built for that one service.",
              "Broad keywords with no negative keywords, so you pay for searches like jobs, training or DIY.",
              "No conversion tracking, so the account cannot tell good clicks from useless ones, and neither can you.",
              "Ads running in hours or areas where you cannot actually take the work.",
              "Leads landing in an inbox nobody checks. This is the most expensive mistake of all, because you have already paid for the lead.",
            ],
          },
          {
            t: "p",
            text: "Most of these are fixed before the first dollar is spent: a focused landing page, tight keywords, call and form tracking, and a follow-up system that replies to every enquiry within minutes. That combination is what my [Google Ads management](/services/google-ads) is built around.",
          },
        ],
      },
      {
        h2: "What should you expect in the first three months?",
        blocks: [
          {
            t: "ol",
            items: [
              "Month one: data. You find out which searches bring real enquiries and which only bring clicks. Expect to cut a lot.",
              "Month two: focus. Budget moves to the keywords and areas that produce enquiries, and the landing page gets tested and improved.",
              "Month three: a steady cost per lead you can plan around, or a clear answer that search is not your channel.",
            ],
          },
          {
            t: "p",
            text: "Anyone promising page-one results and a flood of leads in week one is guessing. A good manager tells you what they are testing and shows you the leads, not just the clicks. For a real example, the [Forge case study](/work/forge-demolition) shows how a contractor's account was built to bring around 60 leads a month.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Can a small business run Google Ads on a small budget?",
        a: "Yes, if the campaign is narrow: one or two services, a tight area and specific keywords. A small budget spread across everything rarely works.",
      },
      {
        q: "How long before Google Ads brings leads?",
        a: "Ads can bring enquiries within days of going live, but it usually takes a few weeks of data and cutting waste before the cost per lead settles.",
      },
      {
        q: "Do I need a new website for Google Ads?",
        a: "Not a whole new site, but you do need a fast landing page for each service you advertise, with a clear form and phone number. Sending ads to a general homepage wastes clicks.",
      },
      {
        q: "Is it better to run Google Ads myself or hire someone?",
        a: "If you have time to learn and check the account weekly, you can start yourself. Hire help when the spend is large enough that wasted clicks cost more than the management fee.",
      },
    ],
  },
  {
    slug: "crm-for-small-service-business",
    name: "CRM for a service business",
    title: "Does a Small Service Business Need a CRM? | Mian Sufyan Rauf",
    description:
      "What a CRM actually does for a small service business, the pipeline stages most need, which automations matter first, and signs you have outgrown spreadsheets.",
    h1: "Does a small service business need a CRM, and what should it actually do?",
    eyebrow: "Guide",
    updated: "2026-12-21",
    published: "2026-12-21",
    readMinutes: 6,
    services: ["gohighlevel", "automation", "growth-systems-consulting"],
    lede:
      "A small service business needs a CRM once enquiries come from more than one place or more than one person handles them, because that is when leads start falling through the gaps. A useful CRM does three jobs: it catches every enquiry in one place, shows where each one stands, and follows up automatically so nobody has to remember to.",
    sections: [
      {
        h2: "What signs show you have outgrown a spreadsheet or your inbox?",
        blocks: [
          {
            t: "ul",
            items: [
              "Enquiries arrive by phone, website form, Facebook, Instagram and email, and live in five different places.",
              "You have quoted jobs and cannot say which ones you followed up.",
              "Two people have replied to the same lead, or nobody has.",
              "You do not know which marketing actually brought in your last ten customers.",
              "Past customers never hear from you again, even though they would book again.",
            ],
          },
          {
            t: "p",
            text: "If two or more of these sound familiar, the problem is not effort. It is that the system depends on memory. A CRM swaps memory for a process.",
          },
        ],
      },
      {
        h2: "What pipeline stages does a service business need?",
        blocks: [
          {
            t: "p",
            text: "Keep it short. Every extra stage is another thing to update, and pipelines that are too detailed stop being used. This is the shape I start most service businesses with:",
          },
          {
            t: "table",
            caption: "A simple pipeline for a service business",
            head: ["Stage", "What it means", "What happens automatically"],
            rows: [
              ["New enquiry", "Someone called, messaged or filled a form", "Instant text and email reply, team alert"],
              ["Contacted", "A person has spoken to them", "Reminder if no quote is sent within a set time"],
              ["Quote sent", "Price or proposal is with them", "Follow-up messages over the next days"],
              ["Booked / won", "They said yes", "Confirmation, reminders, review request after the job"],
              ["Lost", "They said no or went quiet", "Reason recorded, gentle check-in months later"],
            ],
          },
        ],
      },
      {
        h2: "Which automations matter first?",
        blocks: [
          {
            t: "ol",
            items: [
              "Instant reply to every new enquiry, by text and email. Speed matters more than anything else here, which is the whole point of [the 5-minute rule](/guides/lead-follow-up-5-minute-rule).",
              "Missed-call text-back, so phone enquiries are caught too.",
              "Quote follow-up. Most quotes are not rejected, they are forgotten. Two or three polite nudges win a surprising number back.",
              "Appointment reminders, which cut no-shows.",
              "A review request after the job, which feeds your Google profile.",
            ],
          },
          {
            t: "p",
            text: "Fancy automations can wait. Get these five working and checked before adding anything else.",
          },
        ],
      },
      {
        h2: "Which CRM should you choose?",
        blocks: [
          {
            t: "p",
            text: "The best CRM is the one your team will actually use on their phones. I build most service-business systems in GoHighLevel because it puts the CRM, texting, calls, forms, calendars and automations in one place, which suits small teams. HubSpot is strong too, especially for businesses with longer sales cycles. I compare them in [GoHighLevel vs HubSpot](/guides/gohighlevel-vs-hubspot), and what a build involves is in [GoHighLevel setup cost](/guides/gohighlevel-setup-cost).",
          },
          {
            t: "note",
            text: "Whatever you choose, make sure the account is in your business's name and you can export your contacts. Your customer list is one of your most valuable assets.",
          },
        ],
      },
      {
        h2: "How do you get your team to actually use it?",
        blocks: [
          {
            t: "ul",
            items: [
              "Install the mobile app on everyone's phone on day one.",
              "Make the CRM the only place enquiries are answered from, so it is never optional.",
              "Keep stages and fields to the minimum. If nobody fills a field in, delete it.",
              "Look at the pipeline together once a week for ten minutes. What gets looked at gets updated.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: "Is a CRM worth it for a one-person business?",
        a: "Often, yes. A sole trader loses the most to missed calls and forgotten quotes, because there is nobody else to catch them. Automatic replies and follow-ups do that job for you.",
      },
      {
        q: "How long does it take to set up a CRM?",
        a: "A focused setup with one pipeline, forms, missed-call text-back and the core follow-ups usually takes one to two weeks, including testing.",
      },
      {
        q: "Can I move my existing contacts into a new CRM?",
        a: "Yes. Contacts can usually be imported from a spreadsheet or exported from your old system. Cleaning the data first saves problems later.",
      },
      {
        q: "Do I need a CRM if I already use email and a calendar?",
        a: "Email and a calendar store information, but they do not follow up for you or show where each lead stands. That is the gap a CRM fills.",
      },
    ],
  },
  {
    slug: "meta-lead-form-vs-landing-page",
    name: "Meta lead form vs landing page",
    title: "Meta Lead Forms vs Landing Pages | Mian Sufyan Rauf",
    description:
      "Should Facebook and Instagram ads use instant lead forms or send people to a landing page? Lead quality, cost, follow-up and how to choose for your business.",
    h1: "Meta lead forms vs landing pages: which brings better leads?",
    eyebrow: "Guide",
    updated: "2026-12-21",
    published: "2026-12-21",
    readMinutes: 6,
    services: ["meta-ads", "websites", "automation"],
    lede:
      "Meta's instant lead forms usually bring more leads for less money, because people never leave Facebook or Instagram, but those leads are often colder and need fast follow-up. Landing pages usually bring fewer leads that are more serious, so the right choice depends on whether your problem is volume or quality.",
    sections: [
      {
        h2: "What is the difference between the two?",
        blocks: [
          {
            t: "p",
            text: "An instant lead form opens inside Facebook or Instagram, often pre-filled with the person's name, email and phone. They tap a couple of times and they are done. A landing page is a page on your own website that the ad sends them to, where they read about the offer and fill in your form.",
          },
          {
            t: "p",
            text: "The easier you make it to enquire, the more people do it, including people who were only half interested. That one trade-off explains almost everything about choosing between them.",
          },
        ],
      },
      {
        h2: "How do they compare?",
        blocks: [
          {
            t: "table",
            caption: "Instant lead forms and landing pages, side by side",
            head: ["", "Instant lead form", "Landing page"],
            rows: [
              ["Effort for the person", "A few taps, details pre-filled", "Load a page, read, type details"],
              ["Number of leads", "Usually higher", "Usually lower"],
              ["Lead quality", "Mixed, some do not remember enquiring", "Usually more serious"],
              ["What you control", "A few questions and a short intro", "Full page, proof, video, pricing, booking"],
              ["Follow-up needed", "Very fast, or they forget", "Fast, but they are more patient"],
              ["Tracking", "Inside Meta, plus your CRM if connected", "Your site, Meta pixel and your CRM"],
            ],
          },
        ],
      },
      {
        h2: "When should you use instant lead forms?",
        blocks: [
          {
            t: "ul",
            items: [
              "The offer is simple and easy to understand in one image or video, like a free quote or a consultation.",
              "You can reply within minutes, ideally with an automatic text the moment the form arrives.",
              "You would rather have more conversations and qualify on the phone.",
              "You do not have a fast, mobile-friendly landing page yet.",
            ],
          },
          {
            t: "p",
            text: "Two settings improve quality a lot: add one or two qualifying questions that need a real answer, and use the higher-intent form type Meta offers, which asks people to review their details before submitting. Then connect the form to your CRM so leads do not sit inside Meta waiting to be downloaded.",
          },
        ],
      },
      {
        h2: "When should you send people to a landing page?",
        blocks: [
          {
            t: "ul",
            items: [
              "The job is high value, and you need people to see proof, examples or pricing before they enquire.",
              "Lead forms are bringing too many people who do not answer the phone.",
              "You want them to book a time straight into your calendar.",
              "You also run Google Ads and want one page that works for both.",
            ],
          },
          {
            t: "p",
            text: "The landing page has to load fast on a phone and say what you do in the first screen. A slow or vague page loses most of the clicks you paid for, which is why ads and pages should be built together. That is how I approach [Meta Ads](/services/meta-ads) and [websites](/services/websites).",
          },
        ],
      },
      {
        h2: "How do you decide for your business?",
        blocks: [
          {
            t: "steps",
            items: [
              { name: "Measure the right number", body: "Compare cost per booked job, not cost per lead. Cheap leads that never answer are not cheap." },
              { name: "Test both", body: "Run the same ad to a lead form and to a landing page, with similar budgets, for a few weeks." },
              { name: "Fix follow-up first", body: "Whichever you choose, an instant text and a call within minutes makes the biggest difference to how many leads turn into jobs." },
              { name: "Keep the winner, keep testing", body: "Move budget to whichever gives cheaper booked jobs, and test a new offer or question every month." },
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: "Why are my Facebook lead form leads so bad?",
        a: "Usually because the form is too easy and the follow-up too slow. Add a qualifying question, use the higher-intent form option, and text every lead the moment it arrives.",
      },
      {
        q: "Can Meta lead forms go straight into my CRM?",
        a: "Yes. They can be connected to most CRMs, including GoHighLevel, so each lead triggers an instant reply and lands in your pipeline.",
      },
      {
        q: "Are landing pages always better for quality?",
        a: "Not always. A weak landing page can bring both fewer leads and poor ones. The page needs a clear offer, proof and a short form to beat a good lead form.",
      },
      {
        q: "Should I use the same landing page for Google and Meta ads?",
        a: "You can, but people from social ads usually need a bit more explanation than people who searched, so a slightly different version often works better.",
      },
    ],
  },
  {
    slug: "ai-chatbot-for-small-business-website",
    name: "AI chat for your website",
    title: "Should a Small Business Add AI Chat? | Mian Sufyan Rauf",
    description:
      "What an AI chatbot on a small business website can and cannot do, where it wins enquiries, the risks to manage, and how to set one up without annoying visitors.",
    h1: "Should a small business add an AI chatbot to its website?",
    eyebrow: "Guide",
    updated: "2026-12-21",
    published: "2026-12-21",
    readMinutes: 6,
    services: ["ai-solutions", "websites", "gohighlevel"],
    lede:
      "An AI chatbot is worth adding when your website gets visitors who leave with simple questions unanswered, especially outside working hours. It pays off when its job is narrow (answer common questions, collect details, book a time) and it hands over to a person cleanly, and it backfires when it is left to make things up.",
    sections: [
      {
        h2: "What can an AI chatbot actually do for a small business?",
        blocks: [
          {
            t: "ul",
            items: [
              "Answer the questions you hear every day: prices from, areas covered, opening hours, how long a job takes.",
              "Collect a name, number and what the person needs, and send it straight into your CRM.",
              "Book a call or appointment into your real calendar.",
              "Reply at night and on weekends, when you are not there and the visitor is.",
              "Pass the conversation to a person when it gets complicated, with the full chat attached.",
            ],
          },
          {
            t: "p",
            text: "What it should not do is invent prices, promise dates or give advice it has not been told. Most bad chatbot experiences come from giving the bot too broad a job.",
          },
        ],
      },
      {
        h2: "Where does AI chat win enquiries you would otherwise lose?",
        blocks: [
          {
            t: "p",
            text: "Visitors rarely fill in a contact form just to ask a small question. They leave and check the next website instead. A chat window that answers in seconds keeps them on your page and turns the question into a conversation, then into contact details.",
          },
          {
            t: "p",
            text: "It matters most when your website gets traffic outside working hours, when you run ads (so every lost visitor has a cost), and when the same few questions come up again and again.",
          },
        ],
      },
      {
        h2: "What are the risks, and how do you manage them?",
        blocks: [
          {
            t: "table",
            caption: "Common chatbot risks and how I handle them",
            head: ["Risk", "What it looks like", "How to manage it"],
            rows: [
              ["Making things up", "Quoting a price or service you do not offer", "Give it a written knowledge base and tell it to say it will check when unsure"],
              ["Annoying visitors", "Pop-ups that cover the page or chase people", "One small chat button, no forced pop-up on arrival"],
              ["Dead ends", "Looping answers with no way to reach a person", "A clear hand-over to text, call or a booking link"],
              ["Lost leads", "Chats that never reach anyone", "Every conversation saved to the CRM with a team alert"],
              ["Privacy", "Collecting more than needed", "Ask only for what you need, and say how you use it"],
            ],
          },
        ],
      },
      {
        h2: "How should you set one up?",
        blocks: [
          {
            t: "steps",
            items: [
              { name: "Write the questions down", body: "List the twenty questions you answer most and your real answers. This becomes the bot's knowledge base." },
              { name: "Give it one goal", body: "For most businesses that is to collect contact details or book a call, not to close the sale." },
              { name: "Connect it to your CRM", body: "Each chat becomes a contact with the conversation attached, and the right person is alerted." },
              { name: "Set the hand-over", body: "Decide when the bot stops and a person takes over, and what the visitor sees when that happens." },
              { name: "Read the chats", body: "Check conversations weekly at first. Every wrong or weak answer is a line to add to the knowledge base." },
            ],
          },
          {
            t: "p",
            text: "I set these up inside GoHighLevel or as part of a custom build, alongside the rest of the follow-up system. More on that on the [AI solutions page](/services/ai-solutions).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Will an AI chatbot replace my receptionist?",
        a: "Not fully. It handles repeat questions and after-hours enquiries well, which frees your team for the conversations that need a person.",
      },
      {
        q: "Can an AI chatbot book appointments?",
        a: "Yes, when it is connected to your calendar. It can offer available times and book them, with confirmations and reminders sent automatically.",
      },
      {
        q: "What if the chatbot gives a wrong answer?",
        a: "Tell it to say it will check with the team when it is not sure, and read the chats regularly. Each mistake becomes a correction in its knowledge base.",
      },
      {
        q: "Is AI chat worth it for a site with little traffic?",
        a: "Probably not yet. With few visitors, a fast contact form and missed-call text-back usually win more enquiries for less effort.",
      },
    ],
  },
];
