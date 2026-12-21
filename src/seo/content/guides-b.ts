import type { GuidePage } from "../types";

export const guidesB: GuidePage[] = [
  // 5. Lead-leak audit
  {
    slug: "lead-leak-audit",
    name: "Lead-leak audit",
    title: "What a Lead-Leak Audit Checks | Mian Sufyan Rauf",
    description:
      "A practical lead-leak audit checklist for ads, website, CRM and follow-up, with a real example of a form that looked fine but never delivered an enquiry.",
    h1: "What a lead-leak audit checks: ads, website, CRM and follow-up",
    eyebrow: "Guide",
    updated: "2026-12-10",
    readMinutes: 6,
    services: ["lead-generation", "gohighlevel", "automation", "websites", "google-ads"],
    lede:
      "A lead-leak audit checks every step between someone seeing your ad and you actually speaking to them: the ads, the website and its forms, the phone line, the CRM and the follow-up. It does not ask whether you need more traffic; it asks what happens to the enquiries you are already paying for, and where they quietly disappear.",
    sections: [
      {
        h2: "What is a lead leak?",
        blocks: [
          {
            t: "p",
            text: "A lead leak is any point where a real buyer tried to reach you and the enquiry was lost, delayed or ignored. The dangerous thing about leaks is that most of them are silent. Nothing shows an error. The website still loads, the ads still spend, and the only sign is that the phone feels a bit quieter than it should.",
          },
          {
            t: "p",
            text: "In my experience the leaks fall into a few familiar groups:",
          },
          {
            t: "ul",
            items: [
              "Delivery leaks: the enquiry never arrives at all (a broken form, a notification going to an old inbox, a number on the site with a typo).",
              "Speed leaks: the enquiry arrives, but nobody replies for hours, so the buyer books someone else.",
              "Ownership leaks: the enquiry lands somewhere, but nobody is responsible for it, so it sits untouched.",
              "Measurement leaks: the ads report conversions that are not real enquiries, so the budget is steered towards the wrong searches.",
            ],
          },
        ],
      },
      {
        h2: "Why check for leaks before spending more on ads?",
        blocks: [
          {
            t: "p",
            text: "If enquiries are falling out of the system, more ad spend simply pours more people through the same hole. You pay for every click, so a leak multiplies the cost of every lead you do receive. That is why I hunt leaks (broken forms, slow replies, leads parked in an inbox) before any more money goes on [Google Ads management](/services/google-ads) or Meta campaigns.",
          },
          {
            t: "p",
            text: "Fixing a leak is also usually quicker and cheaper than finding new demand. The buyers already searched, already clicked and already tried to contact you. The audit just makes sure they get through. It also tells you whether your ads are being judged fairly: a campaign can look like it is failing when the real problem is a form that drops half the enquiries it receives.",
          },
        ],
      },
      {
        h2: "What does a real lead leak look like?",
        blocks: [
          {
            t: "p",
            text: "Monash Demolition, a demolition company in the Melbourne area, is the clearest example I have. Their website form looked completely normal. You could fill it in and press send. But a broken reCAPTCHA meant the form never delivered. Enquiries were being lost and nobody knew, because from the outside everything looked fine.",
          },
          {
            t: "p",
            text: "I found and fixed the reCAPTCHA, then connected the form straight into GoHighLevel by webhook, so every enquiry lands in the pipeline instead of depending on an email notification. After that I set up and ran Google Ads and added a Monday lead report so the owner can see exactly what came in. The result is around 34 quote requests and calls a month, all from Google Ads. The full story is in [the Monash Demolition case study](/work/monash-demolition).",
          },
          {
            t: "note",
            text: "The lesson: a form that looks fine is not proof that it works. The only proof is an enquiry you submitted yourself arriving where your team will see it.",
          },
        ],
      },
      {
        h2: "What does a lead-leak audit check, area by area?",
        blocks: [
          {
            t: "p",
            text: "This is the checklist I work through. The last column is there so you can run a rough version yourself today, without any special tools.",
          },
          {
            t: "table",
            caption: "Lead-leak audit checklist: what to check in each area and how to test it yourself",
            head: ["Area", "What I check", "Common leak", "How to test it yourself"],
            rows: [
              [
                "Ads (Google and Meta)",
                "Search terms, conversion tracking, locations, ad schedule, whether the ad and landing page say the same thing",
                "Conversions that are page views or button clicks, not real enquiries",
                "Compare last month's reported conversions with the enquiries you actually received",
              ],
              [
                "Website and forms",
                "Every form, required fields, spam protection, mobile layout, page speed",
                "Spam protection blocking real people, or form emails going to an old address",
                "Submit every form from your phone with a fresh email address and time how long it takes to reach you",
              ],
              [
                "Phone and calls",
                "Tap-to-call links, the number shown on ads and pages, what happens after hours",
                "A number that cannot be tapped on mobile, or calls ringing out with no follow-up",
                "Ring your business from your own ad at 7pm and note what happens",
              ],
              [
                "CRM",
                "Where each enquiry lands, pipeline stages, who owns each lead, duplicates",
                "Leads arrive but nobody is assigned, so they sit in the first stage",
                "Count how many leads have had no activity for more than two days",
              ],
              [
                "Follow-up",
                "Time to first reply, SMS and email automations, what happens when the lead does not answer",
                "One reply attempt, then nothing",
                "Enquire as a stranger and write down every message you receive over a week",
              ],
              [
                "Reporting",
                "A weekly lead report, lead source on every contact, cost per enquiry",
                "Nobody can say how many enquiries came in last week, or from where",
                "Ask your team for last week's number and source, and see if two people give the same answer",
              ],
            ],
          },
        ],
      },
      {
        h2: "How do I test my own follow-up as a customer?",
        blocks: [
          {
            t: "p",
            text: "The most revealing test is a mystery enquiry. It takes ten minutes to set up and shows you exactly what a buyer experiences.",
          },
          {
            t: "steps",
            items: [
              {
                name: "Use a fresh identity",
                body: "Use an email address and mobile number your team will not recognise, so nobody gives you special treatment.",
              },
              {
                name: "Enquire the way buyers do",
                body: "Click one of your own ads on your phone, fill in the form and also try calling outside office hours.",
              },
              {
                name: "Log every touch",
                body: "Note the time of each text, email and call you receive, and what it says. Keep going for a week.",
              },
              {
                name: "Check the CRM side",
                body: "Find your fake lead in the CRM. Was it there, with the right source, in the right stage, with an owner?",
              },
            ],
          },
          {
            t: "p",
            text: "If the first reply took hours, read [the 5-minute rule for lead follow-up](/guides/lead-follow-up-5-minute-rule). If your calls went unanswered with nothing after, [missed-call text-back](/guides/missed-call-text-back) is often the fastest fix.",
          },
        ],
      },
      {
        h2: "Which leaks should I fix first?",
        blocks: [
          {
            t: "ol",
            items: [
              "Delivery leaks first: anything that means an enquiry never arrives. These cost you the whole lead.",
              "Speed next: an instant SMS and email to every new enquiry, at any hour, through [SMS and email automation](/services/automation).",
              "Ownership: every lead in one pipeline with a clear owner, which is the heart of a good [GoHighLevel CRM setup](/services/gohighlevel).",
              "Measurement: conversion tracking that counts real enquiries only, so the ads learn from the right signal.",
              "Only then, more budget.",
            ],
          },
          {
            t: "p",
            text: "If the website itself is the problem (slow, hard to use on a phone, no clear next step), that is a [website and landing page](/services/websites) job, and the self-tests in [how to tell if your website is losing enquiries](/guides/website-losing-enquiries) will show you where to look.",
          },
        ],
      },
      {
        h2: "What do I get from a free lead-leak audit?",
        blocks: [
          {
            t: "p",
            text: "I am Mian Sufyan Rauf, and the lead-leak audit is the first step in how I work. I look at your ads, site, forms and follow-up, and you get a list of where buyers slip away. You keep that plan even if we never work together.",
          },
          {
            t: "p",
            text: "If we do carry on, the next steps are a plan for the fix, then building and testing the fixes with real enquiries, then a plain weekly report of what came in, what it cost and where it went. You can [book a free lead-leak audit](/#book-call) on a 15-minute call, or see how the whole system fits together on the [lead generation service page](/services/lead-generation).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "How long does a lead-leak audit take?",
        a: "The free check fits into a short call plus my review of your ads, site and follow-up. A full audit depends on how many forms, numbers and ad accounts you have.",
      },
      {
        q: "Do I need to give you logins for the audit?",
        a: "Not for the first check. I can test forms, calls and follow-up from the outside. Deeper checks of ads and CRM settings need view access, which you can remove afterwards.",
      },
      {
        q: "Is a lead leak only a website problem?",
        a: "No. Plenty of leaks sit in the CRM or the follow-up: enquiries that arrive safely but are never answered, or are answered too late to matter.",
      },
      {
        q: "How often should I re-check for leaks?",
        a: "Submit a test enquiry after any change to your website, forms, phone numbers or CRM, and glance at your weekly lead report for sudden drops.",
      },
    ],
  },

  // 6. Website losing enquiries
  {
    slug: "website-losing-enquiries",
    name: "Is your website losing enquiries?",
    title: "Is Your Website Losing Enquiries? | Mian Sufyan Rauf",
    description:
      "Self-tests to see if your website is losing enquiries: forms, mobile, speed, tracking, phone links and reply time, plus the warning signs and fixes.",
    h1: "How to tell if your website is losing enquiries",
    eyebrow: "Guide",
    updated: "2026-12-10",
    readMinutes: 6,
    services: ["websites", "gohighlevel", "automation", "google-ads"],
    lede:
      "Your website is losing enquiries if visitors try to contact you and the message never arrives, arrives late, or the visitor gives up before sending it. The quickest way to find out is to act like a customer: submit your own forms, tap your own phone number on a mobile and time how long the reply takes.",
    sections: [
      {
        h2: "How do I test my own contact form?",
        blocks: [
          {
            t: "p",
            text: "Start here, because a broken form loses the whole enquiry. A thank-you message on screen proves only that the button worked. It says nothing about whether the enquiry reached a person.",
          },
          {
            t: "ol",
            items: [
              "List every form on the site: contact page, quote form, pop-ups, landing pages from old campaigns.",
              "Submit each one from your phone, using an email address and number your team will not recognise.",
              "Write down the time you pressed send.",
              "Check where it landed: which inbox, whether it went to spam, whether it appeared in your CRM, and who was notified.",
              "Note how long until a real person (or an automation) replied.",
            ],
          },
          {
            t: "p",
            text: "This is exactly how silent failures get caught. At Monash Demolition the form looked fine but a broken reCAPTCHA stopped it delivering, and nobody knew until it was tested. You can read what happened next in [the Monash Demolition case study](/work/monash-demolition).",
          },
        ],
      },
      {
        h2: "Where do website form enquiries actually go?",
        blocks: [
          {
            t: "p",
            text: "Many owners are surprised by the answer. Common destinations I find include:",
          },
          {
            t: "ul",
            items: [
              "The inbox of a developer or a staff member who left years ago.",
              "A shared inbox where the notification is buried under invoices and newsletters.",
              "The spam folder, because the form sends from an address your mail provider distrusts.",
              "The website's own database, where entries are stored but nobody ever looks.",
            ],
          },
          {
            t: "p",
            text: "The safer pattern is to send every form straight into a CRM pipeline, with an instant alert to the person responsible and an automatic reply to the customer. That way an enquiry cannot vanish into one inbox. It is the core of a [GoHighLevel CRM setup](/services/gohighlevel) for service businesses.",
          },
        ],
      },
      {
        h2: "Does my website work properly on a phone?",
        blocks: [
          {
            t: "p",
            text: "Most people who find a local business through an ad or a search are holding a phone. Test the site on yours, not on a desktop with the window made narrow.",
          },
          {
            t: "ul",
            items: [
              "Can you reach the form or phone number without hunting for it?",
              "Do the form fields bring up the right keyboard (numbers for phone, email layout for email)?",
              "Does a pop-up or cookie banner cover the submit button?",
              "Is any text too small to read, or any button too small to tap?",
              "Does the page jump around while it loads, so you tap the wrong thing?",
            ],
          },
        ],
      },
      {
        h2: "Is a slow website costing me enquiries?",
        blocks: [
          {
            t: "p",
            text: "Speed matters most on the pages your ads send people to. Load your main landing page on mobile data, not office wifi, and count how long until you could actually use it. Google's free PageSpeed Insights tool will also test the page and list the heaviest problems, which are often oversized images, too many plugins and third-party scripts.",
          },
          {
            t: "p",
            text: "A slow page rarely shows up as an obvious error. It shows up as people who clicked and left. That is why I treat speed as part of the enquiry path, not as a technical nice-to-have.",
          },
          {
            t: "p",
            text: "Run the test on the exact page each ad points to, not just the homepage. Old campaign pages are often the slowest because nobody has looked at them since they were built, yet they may still be taking paid traffic every day.",
          },
        ],
      },
      {
        h2: "Are my thank-you page and tracking set up correctly?",
        blocks: [
          {
            t: "p",
            text: "After a form is sent, the visitor should see a clear thank-you page that tells them what happens next, for example that they will get a text shortly and a call within business hours. That same page (or the form submission itself) is usually what your ads count as a conversion.",
          },
          {
            t: "p",
            text: "Two things go wrong here. Sometimes there is no tracking, so the ads cannot learn which searches bring enquiries. More often the tracking counts the wrong thing, such as a visit to the contact page, so the reports look healthy while real enquiries stay flat. Checking this properly is part of [Google Ads management](/services/google-ads).",
          },
          {
            t: "p",
            text: "A quick test: submit a form, then look in your ads account the next day. If the conversion count went up by one, tracking is at least firing. If it went up by more, or not at all, something is counting the wrong thing.",
          },
        ],
      },
      {
        h2: "Does my phone number work as a link?",
        blocks: [
          {
            t: "p",
            text: "On a phone, the number in your header and footer should dial when tapped. Test it, then check that it matches the number on your ads and Google Business Profile. Call it at lunchtime, at 6pm and on a Saturday. If calls go unanswered with nothing afterwards, look at [missed-call text-back](/guides/missed-call-text-back), which sends the caller a text so the conversation does not end there.",
          },
        ],
      },
      {
        h2: "How fast does anyone reply to a new enquiry?",
        blocks: [
          {
            t: "p",
            text: "A website can deliver every enquiry perfectly and still lose the job if the reply comes the next morning. The buyer has usually contacted other businesses too. My rule is that every new enquiry gets an SMS and an email straight away, at any hour, followed by a human call. The reasoning is covered in [the 5-minute rule for lead follow-up](/guides/lead-follow-up-5-minute-rule), and the build itself is [SMS and email follow-up automation](/services/automation).",
          },
        ],
      },
      {
        h2: "What signs in the data point to a leak?",
        blocks: [
          {
            t: "ul",
            items: [
              "Traffic is steady but enquiries dropped suddenly, often right after a website update or plugin change.",
              "Your ads report more conversions than the enquiries you can find.",
              "Most visitors are on mobile, but almost every enquiry comes from desktop.",
              "One form produces enquiries and another, on a busy page, produces none.",
              "Customers mention they 'sent a message last week' that nobody can find.",
            ],
          },
          {
            t: "table",
            caption: "Website enquiry problems: symptom, likely cause and fix",
            head: ["Symptom", "Likely cause", "Fix"],
            rows: [
              [
                "Enquiries stopped overnight",
                "Form, spam protection or email delivery broke after an update",
                "Test every form, repair it, and send entries straight into the CRM",
              ],
              [
                "Ads show conversions, inbox shows few enquiries",
                "Tracking counts page views or clicks instead of submissions",
                "Track only real form submissions and calls",
              ],
              [
                "Lots of mobile visits, few mobile enquiries",
                "Form hard to use on a phone, or covered by a pop-up",
                "Shorter mobile form, visible call button, remove blocking pop-ups",
              ],
              [
                "Visitors leave the landing page quickly",
                "Slow page, or the page does not match the ad",
                "Lighter page, and a headline that repeats what the ad promised",
              ],
              [
                "Callers never call back",
                "Missed calls with no reply",
                "Missed-call text-back and a call-back task in the CRM",
              ],
              [
                "Enquiries arrive but go cold",
                "Slow or single-attempt follow-up",
                "Instant SMS and email, then a short follow-up sequence",
              ],
            ],
          },
        ],
      },
      {
        h2: "What should I fix first?",
        blocks: [
          {
            t: "p",
            text: "Fix delivery first, then reply speed, then the mobile experience and speed, then tracking. Redesigning a whole site is rarely the first step. Often a handful of changes to the form, the landing page and the follow-up recover far more than a new look.",
          },
          {
            t: "p",
            text: "When the site itself needs rebuilding, I am Mian Sufyan Rauf and I build [websites and landing pages](/services/websites) that are designed around the enquiry, not around looking pretty. I also offer a free homepage mockup showing how your site could turn more visits into enquiries. If you would rather start with a list of what is broken, [book a free lead-leak audit](/#book-call), or read [what a lead-leak audit checks](/guides/lead-leak-audit) to see the full checklist.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Will my website host tell me if my form breaks?",
        a: "Usually not. Hosting checks that the site is online, not that each form reaches a person. Only a regular test submission catches that.",
      },
      {
        q: "Should I remove spam protection from my forms?",
        a: "No. Keep it, but test that real people can get through it on a phone. The aim is protection that blocks bots without blocking buyers.",
      },
      {
        q: "How many fields should a quote form have?",
        a: "As few as you need to call the person back and price the job roughly. Extra detail can be collected on the call.",
      },
      {
        q: "Can I check all this without a developer?",
        a: "Yes, most of it. Submitting forms, tapping links, calling your number and timing replies need nothing more than a phone.",
      },
    ],
  },

  // 7. Hiring a GoHighLevel expert
  {
    slug: "hiring-a-gohighlevel-expert",
    name: "Hiring a GoHighLevel expert",
    title: "Hiring a GoHighLevel Expert | Mian Sufyan Rauf",
    description:
      "What to ask before you pay a GoHighLevel expert: key questions, red flags, account ownership, and the deliverables to put in writing before work starts.",
    h1: "Hiring a GoHighLevel expert: what to ask before you pay anyone",
    eyebrow: "Guide",
    updated: "2026-12-10",
    readMinutes: 6,
    services: ["gohighlevel", "automation", "lead-generation"],
    lede:
      "Before you pay anyone to work in GoHighLevel, ask who will own the account, exactly what they will build, how they will test it with real enquiries and what you receive when the work ends. Good answers are specific and go in writing; vague promises about 'automations' and 'funnels' are the warning sign.",
    sections: [
      {
        h2: "What does a GoHighLevel expert actually do?",
        blocks: [
          { t: "note", text: "Want it done for you? See what it costs to [hire me as your GoHighLevel expert](/hire-gohighlevel-expert): fixed prices, from $149." },
          {
            t: "p",
            text: "GoHighLevel is a CRM with forms, calendars, funnels, phone, SMS, email and workflows in one place. That breadth is the reason to hire help: it is easy to switch on a lot of features and end up with a messy account that nobody trusts.",
          },
          {
            t: "p",
            text: "A useful expert connects the pieces into one path: the enquiry comes in from an ad or a form, lands in a pipeline with an owner, gets an instant reply, is followed up until it books or says no, and shows up in a report. If someone talks only about individual features, ask how they fit together. You can see the full scope of what I set up on the [GoHighLevel CRM setup page](/services/gohighlevel).",
          },
        ],
      },
      {
        h2: "What questions should I ask before hiring a GoHighLevel expert?",
        blocks: [
          {
            t: "table",
            caption: "Questions to ask a GoHighLevel expert, why each matters and what a good answer sounds like",
            head: ["Question", "Why it matters", "A good answer sounds like"],
            rows: [
              [
                "Whose account will this be built in?",
                "If it lives in their agency account, leaving can be hard",
                "'Yours, under your business, and you have full admin access from day one.'",
              ],
              [
                "What exactly will you build?",
                "Vague scopes lead to arguments and half-finished work",
                "A list: pipelines and stages, forms, calendars, named workflows, messages, integrations",
              ],
              [
                "How will you test it?",
                "Untested automations fail quietly in front of customers",
                "'I will send real test enquiries through every form and number and show you the results.'",
              ],
              [
                "What happens to leads already in the system?",
                "Old contacts can be lost or messaged by mistake during a rebuild",
                "A plan to import, tag and protect existing contacts before anything goes live",
              ],
              [
                "Who writes the SMS and email copy?",
                "The words decide whether people reply",
                "They write it, in your voice, and send it to you to approve",
              ],
              [
                "How will I know it is working?",
                "Without reporting you are guessing",
                "A simple report of enquiries, sources and stages, on a fixed day",
              ],
              [
                "What do I get when we stop working together?",
                "You should not be locked in",
                "Your account, your logins, a short written map of what each workflow does",
              ],
              [
                "Can I see similar work?",
                "Past builds show how they think",
                "Real examples with what was built, not just screenshots of dashboards",
              ],
            ],
          },
        ],
      },
      {
        h2: "Who should own the GoHighLevel account and logins?",
        blocks: [
          {
            t: "p",
            text: "Ownership is the question people forget, and it is the one that hurts most later. Agree this before any work starts, and write the answers into the scope:",
          },
          {
            t: "ul",
            items: [
              "The sub-account: where it lives, whose billing it sits under, and how you would move it if you changed provider.",
              "Admin logins: you should have your own admin user, not a shared password.",
              "Phone numbers: who owns them and whether they can be kept if you leave.",
              "Texting registration: if you message US customers from a local number, A2P 10DLC registration is required, and GoHighLevel's help centre says US businesses should use the legal business name and EIN exactly as shown on official records ([source](https://help.gohighlevel.com/support/solutions/articles/155000002380-what-is-a2p-10-dlc-brand-and-campaign-registration-faqs-and-summary)). It should be your business on that registration, not the builder's. Elsewhere, check what your country requires.",
              "Domains and email sending: your domain, set up under your control.",
              "Payments: connected to your own Stripe or payment account, never the builder's.",
              "Ad accounts and tracking: your own accounts, with the expert added as a user.",
            ],
          },
          {
            t: "note",
            text: "A good expert will raise ownership before you do. If they are reluctant to give you admin access to your own account, treat that as an answer.",
          },
        ],
      },
      {
        h2: "What are the red flags when hiring GoHighLevel help?",
        blocks: [
          {
            t: "ul",
            items: [
              "A fixed result is promised before they have seen your ads, site or past numbers.",
              "They want to start building before agreeing a written scope.",
              "Everything is a 'snapshot' or template, with no questions about how your business actually handles enquiries.",
              "They cannot explain what each workflow will do in plain English.",
              "No mention of testing, or testing only by clicking through the builder.",
              "They talk about features and dashboards, but never about booked calls, quotes or sales.",
              "You would not have your own admin login.",
            ],
          },
        ],
      },
      {
        h2: "What does a clean GoHighLevel build look like in practice?",
        blocks: [
          {
            t: "p",
            text: "Smog King is a good example because I was involved from the very start. It is a US business where a coach helps students open their own smog check stations, through courses and mentorship. I built the GoHighLevel account from day one, along with the organic funnels that capture the leads.",
          },
          {
            t: "p",
            text: "As the business grew, so did the workflows. So I mapped every one of them, then rebuilt them into a clean structure where each workflow has a clear job. I also rewrote the SMS and email copy for each role in the sales team: the phone setter, the DM setter and the closer. The system has captured 6,798 leads through the CRM and the organic funnels I built. The details are in [the Smog King case study](/work/smog-king).",
          },
          {
            t: "p",
            text: "That is what to look for: someone who maps before they build, who names things so your team can follow them, and who cares about the words customers read as much as the triggers behind them. For the follow-up side specifically, see [SMS and email automation](/services/automation).",
          },
          {
            t: "p",
            text: "Notice what the work was not. It was not switching on every feature or importing a template. It was understanding how leads actually moved through the business, then making the account match that, so each person on the team knew which messages were theirs and what happened next.",
          },
        ],
      },
      {
        h2: "What deliverables should I put in writing?",
        blocks: [
          {
            t: "ol",
            items: [
              "The pipelines and every stage, with what moves a lead from one to the next.",
              "Each form, calendar and phone number, and where its enquiries go.",
              "Each workflow by name, what starts it and what it sends.",
              "All SMS and email copy, approved by you before launch.",
              "Integrations (ads, website forms, webhooks, payments, email tools) and how each was tested.",
              "Who gets notified of new leads, and how.",
              "The report you will receive and when.",
              "A handover note and a period of support after launch.",
            ],
          },
          {
            t: "p",
            text: "If you are still deciding on budget, [what GoHighLevel setup costs](/guides/gohighlevel-setup-cost) explains what drives the price. If you are still choosing a platform, read [GoHighLevel vs HubSpot](/guides/gohighlevel-vs-hubspot) first.",
          },
        ],
      },
      {
        h2: "How do I check a GoHighLevel expert's track record?",
        blocks: [
          {
            t: "p",
            text: "Look for work you can read about in detail, and for feedback from clients who paid them. Ask them to walk you through one past build: what the business needed, what they changed and what happened afterwards. People who did the work can explain it without notes. Marketplace profiles help because the ratings come from real contracts. For transparency, here is mine: I am Mian Sufyan Rauf, I am an Upwork Rising Talent with 100% Job Success on [my Upwork profile](https://www.upwork.com/freelancers/~019454b48a20aefa4e), and I have been doing this work for 7 years with 64+ companies across 7 countries.",
          },
          {
            t: "p",
            text: "Clients pay me either through Upwork or by invoice, whichever suits them. If you already have an account that feels messy, the free CRM review goes through your pipeline stage by stage and shows what to fix so no lead sits untouched. [Book a free CRM review call](/#book-call), or see how the CRM fits into the wider [lead generation system](/services/lead-generation).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Should I hire a freelancer or an agency for GoHighLevel?",
        a: "Either can work. What matters more is who actually builds it, whether you own the account, and whether the scope and testing are written down.",
      },
      {
        q: "Can an expert fix an account someone else built?",
        a: "Yes. The first step is mapping what exists, so nothing customers rely on is switched off by accident during the clean-up.",
      },
      {
        q: "Do I need to understand GoHighLevel myself?",
        a: "Not deeply. You should be able to read your pipeline, reply in the inbox and understand the weekly report. The builder should show you those three things.",
      },
      {
        q: "Is a cheap setup a false economy?",
        a: "It can be, if it leaves untested workflows or an account you do not own. Compare written scopes, not just prices.",
      },
    ],
  },

  // 8. Missed-call text-back
  {
    slug: "missed-call-text-back",
    name: "Missed-call text-back",
    title: "Missed-Call Text-Back Explained | Mian Sufyan Rauf",
    description:
      "How missed-call text-back works step by step in GoHighLevel, example messages, compliance basics, when it does not fit, and how it compares with voicemail.",
    h1: "Missed-call text-back: how it works and why it wins jobs",
    eyebrow: "Guide",
    updated: "2026-12-10",
    readMinutes: 7,
    services: ["automation", "gohighlevel", "lead-generation"],
    lede:
      "Missed-call text-back automatically sends a text message to anyone whose call you did not answer, so the caller hears from you within moments instead of ringing the next business on their list. It turns a missed call into a written conversation you can pick up as soon as your hands are free.",
    sections: [
      {
        h2: "Why do missed calls cost jobs?",
        blocks: [
          {
            t: "p",
            text: "Think about how people call a tradesperson, a clinic or a studio. They search, tap the first few numbers they see and keep going until someone picks up or replies. If your phone rings out while you are on a roof, with a client or driving, that caller has not decided against you. They have simply moved on.",
          },
          {
            t: "p",
            text: "Voicemail does not solve it, because many people hang up rather than leave a message, and even a message waits until you listen to it. A text that arrives straight away does something different: it tells the caller a real business saw the call and will deal with it, and it gives them an easy way to explain what they need without calling again.",
          },
        ],
      },
      {
        h2: "How does missed-call text-back work in GoHighLevel?",
        blocks: [
          {
            t: "p",
            text: "GoHighLevel has a built-in feature called Missed Call Text Back. In the sub-account it sits under Settings, then Phone System, then Voice, then Voicemail & Missed Call Text Back. You tick Enable Missed Call Text Back, click Customize to write the message, send yourself a test and save. The same screen has an incoming call timeout slider that decides how long the phone rings before a call counts as missed; GoHighLevel suggests 10 to 20 seconds ([GoHighLevel help centre](https://help.gohighlevel.com/support/solutions/articles/48001239140)). The flow, end to end, looks like this:",
          },
          {
            t: "steps",
            items: [
              {
                name: "A tracked business number",
                body: "Your ads, website and Google Business Profile show a phone number from your GoHighLevel account, which forwards calls to your mobile or office.",
              },
              {
                name: "The call goes unanswered",
                body: "The phone rings past your incoming call timeout and nobody picks up. Answered calls never trigger a text.",
              },
              {
                name: "The text goes out",
                body: "GoHighLevel sends your prepared message from the number the caller rang, if that number can send SMS. If it cannot (a call tracking number, for example), it picks another eligible number in your account.",
              },
              {
                name: "A contact and conversation appear",
                body: "The caller is saved as a contact and the thread shows in the Conversations inbox, on desktop and in the mobile app.",
              },
              {
                name: "A workflow takes over",
                body: "A workflow can add the caller to your pipeline, alert the right person and send a gentle follow-up if there is no reply. The built-in setting texts on every missed call, even when the same person rings several times in a few minutes, so GoHighLevel recommends using its workflow recipe with a wait step if you want to avoid repeat texts ([source](https://help.gohighlevel.com/support/solutions/articles/48001239140)).",
              },
              {
                name: "You reply or ring back",
                body: "When you are free, you answer by text or call back already knowing what the job is.",
              },
            ],
          },
          {
            t: "p",
            text: "The text-back itself is the easy part. The value comes from steps four to six, where the caller becomes a tracked lead with an owner rather than a number in your call log. That is what a proper [GoHighLevel CRM setup](/services/gohighlevel) gives you.",
          },
        ],
      },
      {
        h2: "What should a missed-call text say?",
        blocks: [
          {
            t: "p",
            text: "Short, human and with one clear next step. Name the business, admit you missed the call, and ask a question they can answer in a few words. Some examples you can adapt:",
          },
          {
            t: "ul",
            items: [
              "Trades: 'Hi, it's Dan from Northside Roofing. Sorry I missed your call, I'm on a job. What's the address and what needs doing? I'll ring you back this afternoon.'",
              "Beauty studio: 'Hi, thanks for calling Bloom Studio! We're with clients right now. Which treatment are you after? You can also grab a time here: [booking link]'",
              "Professional services: 'Hello, this is Clearway Documents. Sorry we missed you. Could you tell us briefly what you need help with? A member of the team will reply within business hours.'",
              "After hours: 'Thanks for calling. We're closed for the evening but saw your call. Reply with your name and what you need and we'll be in touch first thing.'",
            ],
          },
          {
            t: "note",
            text: "These business names are made up for illustration. Write yours in your own voice, and avoid anything that sounds like a robot or a sales script.",
          },
          {
            t: "p",
            text: "A few rules I follow when writing these: keep the first message under two lines on a phone screen, never promise a time you cannot keep, and do not send a wall of links. If you offer a booking link, make sure the calendar behind it has real availability.",
          },
        ],
      },
      {
        h2: "What happens after the caller replies?",
        blocks: [
          {
            t: "p",
            text: "Once the caller replies, they are an enquiry like any other and should be handled the same way: in the pipeline, with an owner and a time to respond. I set up a notification so the right person sees the reply straight away, and a task to call back if the conversation stalls. If the caller does not reply at all, one polite follow-up later in the day is usually enough. Chasing harder tends to annoy people who were only ringing to ask a quick question.",
          },
          {
            t: "p",
            text: "This sits alongside the rest of your follow-up. Every new form enquiry should also get an instant SMS and email, which is covered in [the 5-minute rule for lead follow-up](/guides/lead-follow-up-5-minute-rule).",
          },
        ],
      },
      {
        h2: "What compliance basics should I know before switching it on?",
        blocks: [
          {
            t: "ul",
            items: [
              "Only text people who actually called you, and keep the message about their call. Do not add them to marketing lists without permission.",
              "Say who you are in the message, so it is never anonymous.",
              "Respect opt-outs. If someone asks you to stop texting, stop, and make sure the CRM records it. GoHighLevel's Missed Call Text Back does not text contacts marked as DND ([source](https://help.gohighlevel.com/support/solutions/articles/48001239140)).",
              "If you text people in the United States from a standard 10-digit local number, A2P 10DLC registration is required. In GoHighLevel it is done under Settings, Phone System, Trust Center, and it records who is sending, what the messages are for and how recipients consented. Toll-free numbers go through a separate verification instead ([GoHighLevel help centre](https://help.gohighlevel.com/support/solutions/articles/155000002380-what-is-a2p-10-dlc-brand-and-campaign-registration-faqs-and-summary)).",
              "Outside the US, check what registration your phone provider and your country require for business text messaging before you go live.",
              "If you are unsure about the rules where you operate, ask your provider or a legal adviser. This guide is not legal advice.",
            ],
          },
        ],
      },
      {
        h2: "When does missed-call text-back not fit?",
        blocks: [
          {
            t: "ul",
            items: [
              "Urgent call-outs where the caller needs a person right now, such as a burst pipe or a lock-out. A text helps, but it is not a substitute for answering.",
              "Callers on landlines, who will not usually receive a text at all.",
              "Sensitive services where a text on someone's phone could be seen by others. Keep the wording neutral or switch it off.",
              "Businesses where nobody will reply to the texts. An auto-text followed by silence is worse than no text.",
              "Teams that already answer nearly every call live. The gain is small if few calls are missed.",
            ],
          },
        ],
      },
      {
        h2: "Is missed-call text-back better than voicemail or an answering service?",
        blocks: [
          {
            t: "p",
            text: "They solve slightly different problems. Many businesses use more than one.",
          },
          {
            t: "table",
            caption: "Voicemail vs missed-call text-back vs answering service",
            head: ["", "Voicemail", "Missed-call text-back", "Answering service"],
            rows: [
              [
                "What the caller gets",
                "A recorded greeting",
                "A personal-sounding text within moments",
                "A live person who takes a message",
              ],
              [
                "Effort for the caller",
                "Must leave a message",
                "Can reply in their own time",
                "Explains the job on the spot",
              ],
              [
                "Works after hours",
                "Yes",
                "Yes",
                "Depends on the service's hours",
              ],
              [
                "Lands in your CRM",
                "Usually not, unless set up",
                "Yes, as a contact and conversation",
                "Only if the service is connected to it",
              ],
              [
                "Ongoing cost type",
                "Usually included with your phone line",
                "Part of your CRM and messaging costs",
                "A separate service fee",
              ],
              [
                "Best for",
                "Callers who prefer to talk",
                "Busy owners and small teams who miss calls on the job",
                "High call volumes or calls that need a person every time",
              ],
            ],
          },
        ],
      },
      {
        h2: "How do I set it up so it actually wins jobs?",
        blocks: [
          {
            t: "p",
            text: "Switching the feature on takes minutes. Making it win work takes a bit more thought: the right number on every ad and listing, a message that sounds like you, the caller landing in a pipeline, and someone accountable for the reply. That is why missed-call text-back is part of the system I build for [local service businesses](/industries/local-services) and [construction and trades](/industries/construction-and-trades), alongside calls and forms in one pipeline and a weekly lead report.",
          },
          {
            t: "p",
            text: "I am Mian Sufyan Rauf, and I set this up as part of [SMS and email follow-up automation](/services/automation). If you want to know which follow-ups to automate first, the free automation plan covers exactly that: what to send, what it should say and when. [Book a free automation plan call](/#book-call), or run [a lead-leak audit](/guides/lead-leak-audit) on your own phone line first.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Does missed-call text-back need a new phone number?",
        a: "It needs a number that your CRM controls, so the text can be sent from it. Many businesses add one and forward it to their existing phone.",
      },
      {
        q: "Will it text people I deliberately ignore, like sales calls?",
        a: "It can. Keep the wording neutral so it does no harm, and mark known numbers so they are not added to your pipeline.",
      },
      {
        q: "Can the text include a booking link?",
        a: "Yes. It works well for appointment businesses, as long as the calendar shows real availability and confirms bookings automatically.",
      },
      {
        q: "Can I change the message for evenings and weekends?",
        a: "Yes. A workflow can send a different message outside business hours, so callers know when to expect a reply.",
      },
    ],
  },
];
