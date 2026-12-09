# trionn.com audit (9 Dec 2026)

Captured with Playwright at 1440px and on an iPhone 13 profile; JS bundles downloaded and searched. Reference only: learn techniques, copy no code, images, text or layouts.

## Stack
- Next.js (Turbopack build), Lenis smooth scroll.
- GSAP 3 with ScrollTrigger, SplitText, Flip, Observer, Draggable and Inertia (all bundled, nothing global).
- Three.js WebGL for the hero (an interactive field of shards: "hold to blast", "dare to touch the lines").
- AudioContext: a sound toggle next to "Let's talk".
- MP4 video with separate mobile files (awards card, team member, services rock).
- Fonts: Familjen Grotesk, Neue Haas Display, Martian Mono (labels), PP Editorial New.
- Booking: Calendly; analytics: Google Tag Manager.

## Page, top to bottom
1. **Hero:** "Designed to mean depth.", with a rotating last word. The WebGL shard field reacts to the cursor, and holding the mouse blasts it. Also a small "Est. 2012, 14+ years" badge and a one-line description.
2. **Statement:** one huge paragraph about the studio, with two small columns under it (motto and mission) and "More about us".
3. **Marquee:** giant IMPACT + INSPIRE + INNOVATE. Then the signature transition: horizontal stripes wipe the screen from dark to light. It is used again between later chapters.
4. **Key facts:** three cards (50+ awards, 1.5K projects, 20+ team) using lion-head mascot photos and video, then a client logo row.
5. **Selected work:** a horizontal scroll of project cards. The title letters blur in one by one, and each card has a short description and "Explore project".
6. **Services:**
   - Four giant stacked words (A.I., Design, Development, Branding).
   - A 3D rock (video) flies in and shatters the letters, which scatter.
   - Glass service cards then orbit around the rock, each with a line icon.
   - This is the second big "wow" moment.
7. **Stripe wipe** back to light.
8. **Client stories:** client names listed on the left, the active quote large on the right, with photo, name and role, plus arrow controls.
9. **Design in motion:** Dribbble shots on a curved 3D ribbon that bends as you scroll, then settles into a grid.
10. **Close:**
    - awards and team video;
    - "Ready to build something bold?" with "Discuss your project" and "Book a 30-minute call";
    - email, phone and socials;
    - a giant outlined TRIONN in the footer.

## Look
- Monochrome: near-black (#040508) and light grey (#d8d8d8). The chapters alternate dark and light, with no colour accent at all.
- Huge, tight grotesk headlines with very little copy, plus tiny monospace labels and hairline dividers.
- On phones the same chapters stack; the 3D and video stay in.

## Cost (Lighthouse mobile, this sandbox)
| Metric | Result |
|---|---|
| Performance | 60 |
| Total blocking time | 920 ms |
| Layout shift | 0.19 |
| Page weight | 3.7 MB |
| JavaScript | about 500 KB gzipped (Three.js alone is about 125 KB) |

## Why it sells
The site is the portfolio. A visitor plays with the hero, watches the rock shatter the services and thinks "if they made this, they can make mine". That trust comes from four things:
- **Craft you can touch:** an interactive hero.
- **Cinematic chapter changes:** the stripe wipes.
- **Restraint:** monochrome, few words, big type.
- **Real proof:** logos, named testimonials with photos, awards.

## What to take for sufyanrauf.com
- **Two signature moments at most:**
  1. a hero you can play with;
  2. a scroll set-piece, which for Sufyan is the lead travelling through his machine (ad, website, CRM, text, booked).
- **Look:** monochrome dark and light chapters, connected by one transition used consistently.
- **Type:** giant type, few words, small mono labels.
- **Work:** a horizontal scroll of work with real screenshots.
- **Testimonials:** a list of names with one quote at a time, but **only real testimonials** (none supplied yet).
- **Ending:** a single clear booking CTA and a giant name in the footer.

## What not to take
- The weight. Sufyan's buyers open the link from a cold email, often on a phone. A 60 score and 920 ms of blocking time loses some of them before the hero loads. The target stays at 90+ on mobile, so the 3D has to be cheap: one small WebGL scene or CSS/canvas, loaded after first paint.
- Mascots, invented-looking numbers, and sound. Every number on Sufyan's site must be provable.

---

# halo-lab.com, robin-noguier.com, madewithgsap.com (9 Dec 2026)

## halo-lab.com (agency)
- **Stack:** Webflow, GSAP 3 (ScrollTrigger, SplitText, Flip, ScrollSmoother), Lenis, Swiper and Lottie.
- **Hero:** a glowing 3D hand holding an orb on deep navy. The page then fades from navy through cobalt to white as you scroll.
- **Proof stats:** white cards with big serif numbers: 500+ projects, 2-3 months to launch, $12B+ raised by clients, $321B market cap of their biggest client.
- **The rest:**
  - a 3D diamond as the section centrepiece;
  - services as two clean lists (Design, Development);
  - full-bleed case studies with photos;
  - "6 reasons why clients choose us" with line icons;
  - "100+ verified love letters" (reviews with Clutch, GoodFirms and Trustpilot badges);
  - blog, then a big footer with offices.
- **What sells:** it reads as large and safe, with heavy proof (logos, money figures, ratings).
- **Cost:** Lighthouse mobile 60; total blocking time 3.9 s; 14 MB.

## robin-noguier.com (one designer's portfolio)
- **Stack:** Three.js and a custom page-transition router (taxi). No GSAP.
- **The whole site is one WebGL screen.** Project images sit on curved, bending 3D planes. Scrolling moves between projects, with a dotted progress rail, a thumbnail strip and "Open case study".
- **Type and colour:** one huge serif word per project ("Fun"), and the background colour changes per project.
- **What sells:** the portfolio itself is the proof of skill. It feels like an app, not a page.
- **Cost:** Lighthouse mobile 60; LCP 5.1 s; on a phone it shows only a static first screen.

## madewithgsap.com (GSAP effects shop)
- **Stack:** GSAP 3 (ScrollTrigger, SplitText, Flip, Observer, Inertia, MorphSVG, CustomEase) and Lenis. **No WebGL at all:** the effects are DOM, CSS and video.
- **Sections:**
  - a split hero ("Unique JS effects ... ready to use") with a draggable gallery;
  - text that types and scrambles in;
  - a stack of feature cards (1-4) fanning out as you scroll;
  - pricing, testimonials and a scattered collage of showcase cards;
  - a giant "Get ready to animate" CTA.
- **Look:** near-black and white with one lime accent (buttons only), plus a small monospace counter in the corner.
- **Cost:** Lighthouse mobile **98**; LCP 1.8 s; total blocking time 30 ms.
- **Why it matters:** it shows the trionn-level "wow" can be done without WebGL weight.

## Lighthouse mobile, all four
| Site | Score | LCP | Blocking | Layout shift | Weight |
|---|---|---|---|---|---|
| trionn.com | 60 | 1.7 s | 920 ms | 0.19 | 3.7 MB |
| halo-lab.com | 60 | 2.5 s | 3,890 ms | 0 | 14 MB |
| robin-noguier.com | 60 | 5.1 s | 660 ms | 0.006 | 1.5 MB |
| madewithgsap.com | 98 | 1.8 s | 30 ms | 0.002 | 5.0 MB (mostly lazy video) |

## Common thread
- **The site is the proof.** A visitor plays with something, and the craft does the selling.
- **Monochrome base plus at most one accent.** Huge type, tiny mono labels, hairlines.
- **One or two set-pieces, not twenty.** Everything else is calm and well spaced.
- **Proof is everywhere:** logos, real numbers, named reviews with faces.
