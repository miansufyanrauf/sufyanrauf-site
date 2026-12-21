import type { GuidePage } from "../types";

// Batch published 2026-12-22. Industry-neutral. No outside prices or statistics are quoted;
// menu names in GoHighLevel change often, so steps describe what to pick, not exact paths.

export const guidesD: GuidePage[] = [
  {
    slug: "missed-call-text-back-message-examples",
    name: "Text-back message examples",
    title: "Missed-Call Text-Back Message Examples | Mian Sufyan Rauf",
    description:
      "Missed-call text-back messages you can copy: first replies, after-hours, follow-ups and booking links, plus the rules that make callers actually answer.",
    h1: "Missed-call text-back message examples that get a reply",
    eyebrow: "Guide",
    updated: "2026-12-22",
    published: "2026-12-22",
    readMinutes: 5,
    services: ["automation", "gohighlevel", "lead-generation"],
    lede:
      "The best missed-call text-back message is short, names your business, says you saw the call and asks one easy question. Below are examples for the first text, after hours, a follow-up and a booking link, which you can copy and change to fit how you talk.",
    sections: [
      {
        h2: "What makes a text-back message work?",
        blocks: [
          {
            t: "ul",
            items: [
              "It names the business in the first few words, so the caller knows who is texting.",
              "It sounds like a person, not a system. No \"Your call is important to us\".",
              "It asks one question that is easy to answer from a phone.",
              "It is short enough to read in a glance, ideally one or two sentences.",
              "It includes opt-out wording if the rules where you operate require it.",
            ],
          },
          {
            t: "p",
            text: "If you have not set text-back up yet, start with [how missed-call text-back works](/guides/missed-call-text-back), then come back for the wording.",
          },
        ],
      },
      {
        h2: "What should the first text say?",
        blocks: [
          {
            t: "p",
            text: "Use the one that sounds most like you, swap in your business name, and keep it plain.",
          },
          {
            t: "ul",
            items: [
              "\"Hi, it's [Business]. Sorry we missed your call, we're with a customer. What can we help you with?\"",
              "\"Hey, [Name] here from [Business]. Just missed you. Is this about a quote or a booking?\"",
              "\"Hi from [Business]! Couldn't get to the phone. Text back what you need and we'll reply shortly.\"",
              "\"[Business] here. Missed your call, sorry about that. Want us to call you back, or is text easier?\"",
            ],
          },
          {
            t: "note",
            text: "Asking \"quote or booking?\" works well because it is a one-word answer and tells you straight away who should reply.",
          },
        ],
      },
      {
        h2: "What should you send after hours?",
        blocks: [
          {
            t: "p",
            text: "After hours, set expectations honestly. Saying you will reply first thing is better than an instant promise nobody keeps.",
          },
          {
            t: "ul",
            items: [
              "\"Hi, it's [Business]. We're closed for the night but saw your call. Reply with what you need and we'll get back to you first thing in the morning.\"",
              "\"Thanks for calling [Business]. We're out of hours right now. If you'd like to book, you can pick a time here: [link]. Otherwise we'll text you in the morning.\"",
            ],
          },
        ],
      },
      {
        h2: "What if they don't reply?",
        blocks: [
          {
            t: "p",
            text: "One gentle follow-up is fair. More than two starts to feel like spam. Space them out and give an easy way to say no.",
          },
          {
            t: "steps",
            items: [
              { name: "After a few hours", body: "\"Hi again from [Business]. Still happy to help with whatever you called about. Just reply here.\"" },
              { name: "Next day", body: "\"Last one from us, promise. If you still need [service], reply YES and we'll call you at a time that suits.\"" },
              { name: "Then stop", body: "Move the contact to a quiet list. If they come back later, the history is all in one place." },
            ],
          },
        ],
      },
      {
        h2: "Should you put a booking link in the first text?",
        blocks: [
          {
            t: "p",
            text: "Usually not in the very first message. A link straight away can look like spam and some phones filter it. Ask what they need first, then send the link once they reply. The exception is after hours, when nobody can answer, so a link lets keen callers book without waiting.",
          },
          {
            t: "p",
            text: "I write these messages and build the automation behind them as part of my [automation service](/services/automation), usually inside [GoHighLevel](/services/gohighlevel).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "How long should a missed-call text be?",
        a: "One or two short sentences. Long texts get skimmed or ignored, and they can cost more to send if they split into several message parts.",
      },
      {
        q: "Should the text come from a person's name or the business?",
        a: "Both works well: a first name plus the business name feels personal and still tells the caller who you are.",
      },
      {
        q: "Do I need to add STOP or opt-out wording?",
        a: "It depends on where you and your callers are, and on your texting provider's rules. Check what applies to you, and when in doubt, add a short line like \"Reply STOP to opt out\".",
      },
    ],
  },
  {
    slug: "gohighlevel-missed-call-text-back-setup",
    name: "Missed-call text-back in GoHighLevel",
    title: "GoHighLevel Missed-Call Text-Back Setup | Mian Sufyan Rauf",
    description:
      "How missed-call text-back is built in GoHighLevel: phone number, texting registration, the workflow, reply routing, testing, and the mistakes that break it.",
    h1: "How to set up missed-call text-back in GoHighLevel",
    eyebrow: "Guide",
    updated: "2026-12-22",
    published: "2026-12-22",
    readMinutes: 7,
    services: ["gohighlevel", "automation"],
    lede:
      "In GoHighLevel, missed-call text-back is a workflow that starts when an incoming call to your business number goes unanswered and sends the caller a text, with replies landing in the shared conversations inbox. Getting it working takes a GoHighLevel phone number, any texting registration your country requires, the workflow itself, and a proper test.",
    sections: [
      {
        h2: "What do you need before you start?",
        blocks: [
          {
            t: "ul",
            items: [
              "A GoHighLevel sub-account for the business, with a phone number bought in it or ported into it.",
              "Calls to your published number going through that GoHighLevel number, so the system can see which calls were missed.",
              "Texting registration done if your country needs it. In the US that means A2P 10DLC, covered in [why business texts don't deliver](/guides/a2p-10dlc-registration).",
              "Someone who owns the replies, plus the GoHighLevel mobile app on their phone.",
            ],
          },
          {
            t: "note",
            text: "GoHighLevel moves menus around often. The steps below describe what to choose, not exact click paths, so look for these names in your account.",
          },
        ],
      },
      {
        h2: "How do you build the workflow?",
        blocks: [
          {
            t: "steps",
            items: [
              { name: "Create a new workflow", body: "Start from scratch and name it clearly, for example \"Missed call text back\"." },
              { name: "Add the call trigger", body: "Use the call status trigger and filter it to incoming calls that were not answered, so it fires on missed calls only." },
              { name: "Add a short wait", body: "Wait a minute or so. If someone calls straight back or you return the call, you avoid texting them pointlessly." },
              { name: "Send the SMS", body: "Write a short message that names the business and asks one question. Examples are in [text-back message examples](/guides/missed-call-text-back-message-examples)." },
              { name: "Notify the owner", body: "Send an internal notification or create a task so a named person knows there is a new conversation." },
              { name: "Add business hours logic", body: "Use an if/else on time of day to send a different message after hours." },
              { name: "Publish and test", body: "Save, turn the workflow on, then test from a phone that is not in the account." },
            ],
          },
        ],
      },
      {
        h2: "How do you test it properly?",
        blocks: [
          {
            t: "ol",
            items: [
              "Call the business number from a personal phone and let it ring out.",
              "Check the text arrives, and how long it took.",
              "Reply to the text and confirm the reply shows in the conversations inbox and on the mobile app.",
              "Check the contact was created or updated with the right details.",
              "Repeat after hours to check the second message.",
            ],
          },
        ],
      },
      {
        h2: "What usually breaks it?",
        blocks: [
          {
            t: "ul",
            items: [
              "Calls ring a mobile directly instead of going through the GoHighLevel number, so no missed call is ever recorded.",
              "Texting registration is missing or pending, so messages are filtered or not delivered at all.",
              "The trigger is too broad and also fires on outgoing or answered calls.",
              "Nobody watches the inbox, so the text goes out and the reply sits there.",
              "The same contact gets texted every time they call, because there is no rule to skip people already in a conversation.",
            ],
          },
          {
            t: "p",
            text: "To see what fixing this is worth to you, put your own numbers into the [missed call cost calculator](/tools/missed-call-calculator).",
          },
        ],
      },
      {
        h2: "Should you build it yourself or get it set up?",
        blocks: [
          {
            t: "p",
            text: "If you are comfortable in GoHighLevel, the workflow itself is quick. The time goes on number routing, registration and testing. If you would rather not deal with that, I set it up as part of my [GoHighLevel service](/services/gohighlevel), tested and handed over with a short walkthrough.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Does GoHighLevel have missed-call text-back built in?",
        a: "Yes. You build it with a workflow that starts on a missed incoming call. Some accounts also show a simpler built-in option in the phone settings, but a workflow gives you more control.",
      },
      {
        q: "Will it work with my existing business number?",
        a: "Yes, if calls to that number pass through GoHighLevel, either by porting the number in or forwarding it. If calls never reach GoHighLevel, it cannot know they were missed.",
      },
      {
        q: "Why are my texts not being delivered?",
        a: "The most common reason in the US is missing or incomplete A2P 10DLC registration. Check the registration status in your phone settings first.",
      },
    ],
  },
  {
    slug: "is-gohighlevel-worth-it",
    name: "Is GoHighLevel worth it?",
    title: "Is GoHighLevel Worth It? | Mian Sufyan Rauf",
    description:
      "When GoHighLevel is worth it for a small business, when a simpler tool fits better, what it replaces, and the setup work people underestimate.",
    h1: "Is GoHighLevel worth it for a small business?",
    eyebrow: "Guide",
    updated: "2026-12-22",
    published: "2026-12-22",
    readMinutes: 6,
    services: ["gohighlevel", "automation", "growth-systems-consulting"],
    lede:
      "GoHighLevel is worth it for a small business that gets enquiries from several places, needs fast follow-up and would otherwise pay for separate tools for forms, texting, booking and email. It is not worth it if you only need a simple contact list, or if nobody will set it up properly and keep an eye on it.",
    sections: [
      {
        h2: "What does GoHighLevel actually replace?",
        blocks: [
          {
            t: "p",
            text: "Most small businesses end up with a form tool, a booking tool, an email tool, a texting app and a spreadsheet of leads. GoHighLevel puts those in one place: a CRM, forms and landing pages, calendars, a shared inbox for texts, email and social messages, automations, and review requests.",
          },
          {
            t: "p",
            text: "The real value is not having fewer logins. It is that every enquiry lands in one record, and follow-up can run automatically without someone remembering to do it.",
          },
        ],
      },
      {
        h2: "When is it worth it?",
        blocks: [
          {
            t: "ul",
            items: [
              "Leads come from ads, your website, calls and social messages, and you lose track of some.",
              "Speed matters, because customers contact several businesses and the first reply wins.",
              "You want missed-call text-back, booking reminders and review requests running on their own.",
              "You are already paying for three or more tools that it would replace.",
            ],
          },
        ],
      },
      {
        h2: "When is a simpler tool the better choice?",
        blocks: [
          {
            t: "ul",
            items: [
              "You get a handful of enquiries a month and reply to all of them personally anyway.",
              "You mainly need a sales pipeline for a long B2B process, where a sales-first CRM may suit better. See [GoHighLevel vs HubSpot](/guides/gohighlevel-vs-hubspot).",
              "Nobody has time to set it up or check it, so it would become another unused subscription.",
            ],
          },
        ],
      },
      {
        h2: "What do people underestimate?",
        blocks: [
          {
            t: "p",
            text: "The setup. GoHighLevel can do a lot, which also means a fresh account does very little until someone connects the phone number, completes texting registration, builds the pipeline, writes the messages and tests every path. That is the part where most accounts stall.",
          },
          {
            t: "p",
            text: "What that setup involves and what it tends to cost is covered in [GoHighLevel setup cost](/guides/gohighlevel-setup-cost). For the wider choice of systems, see [which CRM suits a small service business](/guides/crm-for-small-service-business).",
          },
        ],
      },
      {
        h2: "How do you get value from it quickly?",
        blocks: [
          {
            t: "steps",
            items: [
              { name: "Start with the leak", body: "Fix the biggest place enquiries are lost, usually missed calls or slow replies to forms." },
              { name: "One pipeline", body: "A simple pipeline with stages that match how you actually sell." },
              { name: "One inbox", body: "Calls, texts, forms and messages all landing in the shared conversations inbox." },
              { name: "Add automation later", body: "Reminders, review requests and nurture emails once the basics are working." },
            ],
          },
          {
            t: "p",
            text: "I set GoHighLevel up for small businesses this way: the leak first, the extras after. Details are on the [GoHighLevel service page](/services/gohighlevel).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Is GoHighLevel too complicated for a small business?",
        a: "The full platform is big, but a small business only needs a few parts. Set up properly with just those parts, day-to-day use is mostly the inbox and the pipeline.",
      },
      {
        q: "Can I use GoHighLevel just for missed-call text-back?",
        a: "You can, but you would be paying for much more than you use. It makes most sense when you also want the inbox, booking and follow-up.",
      },
      {
        q: "Do I need an agency to use GoHighLevel?",
        a: "No. You can subscribe directly, or use an account provided by a freelancer or agency. Either way, make sure you have access to your own data.",
      },
    ],
  },
  {
    slug: "how-to-get-more-google-reviews",
    name: "Get more Google reviews",
    title: "How to Get More Google Reviews | Mian Sufyan Rauf",
    description:
      "How small businesses get more Google reviews: when to ask, what to send, how to automate the request, and what Google does not allow.",
    h1: "How to get more Google reviews without chasing every customer",
    eyebrow: "Guide",
    updated: "2026-12-22",
    published: "2026-12-22",
    readMinutes: 5,
    services: ["automation", "gohighlevel", "lead-generation"],
    lede:
      "The way to get more Google reviews is to ask every happy customer, at the right moment, with a direct link, and to make the ask happen automatically so it never depends on someone remembering. Most businesses have plenty of satisfied customers. They just never get asked.",
    sections: [
      {
        h2: "When should you ask for a review?",
        blocks: [
          {
            t: "p",
            text: "Ask as soon as the customer has seen the result: the job is finished, the appointment is over, the order has arrived. Interest drops quickly after that.",
          },
          {
            t: "ul",
            items: [
              "Right after the job or visit is marked complete.",
              "After the customer says thanks, in person or by message.",
              "Once, with one reminder a few days later. Not more.",
            ],
          },
        ],
      },
      {
        h2: "What should the request say?",
        blocks: [
          {
            t: "p",
            text: "Short and personal, with the link on its own line. For example:",
          },
          {
            t: "note",
            text: "\"Hi [Name], thanks again for choosing [Business]. If you were happy with the work, a quick Google review would help us a lot: [link]. It only takes a minute.\"",
          },
          {
            t: "p",
            text: "Use the direct review link from your Google Business Profile, so customers land on the review box instead of searching for you.",
          },
        ],
      },
      {
        h2: "How do you automate review requests?",
        blocks: [
          {
            t: "steps",
            items: [
              { name: "Pick the trigger", body: "Something that already happens when a job ends: a pipeline stage, an appointment marked complete, or a paid invoice." },
              { name: "Wait a little", body: "An hour to a day, depending on the business, so the request does not arrive mid-job." },
              { name: "Send by text first", body: "Texts are read far more reliably than emails. Send an email as a backup if you like." },
              { name: "Remind once", body: "If no review after a few days, send one friendly reminder and then stop." },
              { name: "Reply to every review", body: "Thank good reviews by name and answer bad ones calmly. Future customers read the replies." },
            ],
          },
          {
            t: "p",
            text: "In GoHighLevel this is a short workflow plus the reviews features. I build it as part of my [automation service](/services/automation).",
          },
        ],
      },
      {
        h2: "What does Google not allow?",
        blocks: [
          {
            t: "ul",
            items: [
              "Paying or rewarding customers for reviews, including discounts.",
              "Only asking customers you expect to be positive while steering others away. Google calls this review gating.",
              "Writing reviews for yourself, or having staff or family post them.",
            ],
          },
          {
            t: "p",
            text: "Breaking these rules can get reviews removed or the profile restricted. Check Google's current review policies before you launch any campaign.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "How many reviews does a business need?",
        a: "There is no magic number. What matters is a steady flow of recent reviews, because customers notice when the newest one is months old.",
      },
      {
        q: "Can I send review requests to old customers?",
        a: "Yes, a one-off message to recent past customers is a common way to get started. Keep it personal and do not send it more than once.",
      },
      {
        q: "Should I ask unhappy customers for a review?",
        a: "Google does not allow filtering who you ask. The better move is to fix problems fast, which also makes negative reviews less likely.",
      },
    ],
  },
  {
    slug: "a2p-10dlc-registration",
    name: "A2P 10DLC explained",
    title: "A2P 10DLC Registration Explained | Mian Sufyan Rauf",
    description:
      "Why your business texts are not delivering in the US: what A2P 10DLC is, who needs it, what registration involves, and the mistakes that get it rejected.",
    h1: "Why your business texts are not delivering: A2P 10DLC explained",
    eyebrow: "Guide",
    updated: "2026-12-22",
    published: "2026-12-22",
    readMinutes: 6,
    services: ["gohighlevel", "automation"],
    lede:
      "If your business sends texts to US phone numbers from a normal 10-digit number, the US mobile carriers expect it to be registered under A2P 10DLC. Unregistered texts can be filtered, blocked or charged extra, which is why missed-call text-back and reminders sometimes seem to work in testing and then quietly fail.",
    sections: [
      {
        h2: "What is A2P 10DLC?",
        blocks: [
          {
            t: "p",
            text: "A2P means application-to-person: texts sent by software rather than typed one by one on a phone. 10DLC means a standard 10-digit long code, a normal US phone number. Registration tells the carriers who your business is and what kind of messages you send, so they can trust the traffic.",
          },
          {
            t: "p",
            text: "If you text from GoHighLevel, Twilio or a similar platform to US numbers, it applies to you, including small businesses and automated replies like [missed-call text-back](/guides/missed-call-text-back).",
          },
        ],
      },
      {
        h2: "What does registration involve?",
        blocks: [
          {
            t: "steps",
            items: [
              { name: "Brand registration", body: "Your legal business details: name exactly as registered, business type, tax ID where it applies, address and website." },
              { name: "Campaign registration", body: "What you will send and why: the use case, sample messages, how people opt in, and how they opt out." },
              { name: "Review", body: "The application is checked, which can take from days to a few weeks. Your platform shows the status." },
              { name: "Number assignment", body: "Once approved, your sending numbers are attached to the campaign." },
            ],
          },
          {
            t: "note",
            text: "Fees and review times change, and they differ by platform. Check the current figures in your texting platform's own settings before you start.",
          },
        ],
      },
      {
        h2: "Why do registrations get rejected?",
        blocks: [
          {
            t: "ul",
            items: [
              "The business name or tax ID does not match official records exactly.",
              "The website is missing, unfinished, or does not show what the business does.",
              "There is no visible privacy policy, or it does not say how phone numbers are used.",
              "The opt-in is unclear, for example a form with no wording about receiving texts.",
              "Sample messages do not match the use case, or have no business name or opt-out wording.",
            ],
          },
        ],
      },
      {
        h2: "How do you get approved the first time?",
        blocks: [
          {
            t: "ol",
            items: [
              "Copy your legal business details from official documents, not from memory.",
              "Make sure your website clearly shows your services, contact details and a privacy policy that covers text messages.",
              "Add consent wording next to every form that collects a phone number.",
              "Write sample messages that sound like your real ones, with the business name and an opt-out line.",
              "Choose the use case that matches what you actually send.",
            ],
          },
          {
            t: "p",
            text: "Registration is one of the steps I handle when I [set up GoHighLevel](/services/gohighlevel) for US clients, because text-back and reminders are only as good as their delivery.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Do I need A2P 10DLC if I only text a few customers?",
        a: "If the texts go from a platform to US numbers using a normal 10-digit number, yes. Low volume does not remove the requirement.",
      },
      {
        q: "Does this apply outside the US?",
        a: "A2P 10DLC is a US system. Other countries have their own rules for business texting, such as sender registration, so check what applies where your customers are.",
      },
      {
        q: "Can I keep texting while registration is pending?",
        a: "Delivery may be limited or blocked until approval. Plan registration before launching anything that depends on texts.",
      },
    ],
  },
];
