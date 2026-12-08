# Design proposal: sufyanrauf.com

Phase 2. **Nothing gets built until Sufyan picks a direction.** Mockups are static HTML: open `docs/mockups/<direction>/index.html` in a browser, or see the screenshots in `docs/mockups/shots/`.

All copy in the mockups is real content from the brief. Two things are clearly marked as examples, not client data: the lead story's names and timings, and the docket in B.

## The job of the site

A service-business owner (demolition, trades, local services) in Australia, the US, the UK or Canada lands on the page, usually on a phone. Within 5 seconds they should know three things: who Sufyan is (a real person, face first), what he does (turns ad clicks into booked jobs), and that it works (about 34 enquiries a month for Monash). Then one obvious action: book a free call.

Everything flashy has to serve that, or it goes.

## Three directions

### A. Night Shift (recommended)

Cinematic and dark, built out of Sufyan's own photo.

| Token | Value | Role |
|---|---|---|
| Night | `#070B1F` | Base. The wall colour in the hero photo |
| Cobalt | `#2B4CFF` | System, structure, links. The monitor light |
| Lamp | `#FFB238` | **Only** for "booked / won" and the main button. The desk lamp in the photo |
| Mist | `#C9D2F2` | Body text on dark |
| Paper | `#F2F4FB` | Light sections (the lead story) |

- **Type:** Archivo (variable, weight 100 to 900, width 62% to 125%). One family. The name is set ultra-condensed and huge; numbers are set extra-wide. Motion uses the width axis: the name stretches as the page scrolls. Not a second typeface, the same one moving.
- **Layout:** full-bleed photo with Sufyan on the right; name, role, one-line pitch and the amber button stacked bottom-left. The glass lead pipeline floats over the monitors.
- **Memorable thing:** the 3D glass pipeline in the hero, catching clicks and dropping out amber "Booked" tiles. Amber means one thing everywhere on the site: a job was won.
- **Risk:** "dark page, one bright accent" is a common look. It stays its own because every colour comes from the real photo and amber has a strict meaning.

![A desktop](mockups/shots/a-1440-hero.jpg)
Full page: `mockups/shots/a-1440-full.jpg`, phone: `mockups/shots/a-390-full.jpg`

### B. Job Docket

Speaks the client's language: concrete, safety yellow, work dockets.

| Token | Value | Role |
|---|---|---|
| Concrete | `#D8D5CE` | Base, with a faint aggregate dot texture |
| Slate | `#1E2328` | Text, dark sections |
| Safety | `#FFD60A` | Main button, results |
| Survey blue | `#2343C9` | The "Booked" rubber stamp, links |
| Paper | `#FFFFFF` | Dockets |

- **Type:** Big Shoulders Display (condensed, industrial) for headlines, Big Shoulders Stencil for numbers, Public Sans for reading.
- **Memorable thing:** every lead is a printed docket that gets stamped "Booked". The stats sit on a tape measure.
- **Risk:** can read as a construction company rather than a marketer, and the yellow clashes with the blue in the logo options.

![B desktop](mockups/shots/b-1440-hero.jpg)
Full page: `mockups/shots/b-1440-full.jpg`, phone: `mockups/shots/b-390-full.jpg`

### C. Clear Line

Light, calm and fast. One drawn line runs through the page.

| Token | Value | Role |
|---|---|---|
| Fog | `#EEF1F3` | Base |
| Graphite | `#1A1D21` | Text |
| Line | `#2440F0` | The thread and the main button |
| Won | `#12A150` | Results, "after" |
| Lost | `#E5484D` | Only in "before" diagrams |

- **Type:** Hanken Grotesk, one family, heavy 800 against light 300.
- **Memorable thing:** a single line starts at the top, threads past the name and the proof, and ends at the booking calendar. Case studies are before/after system diagrams.
- **Risk:** the calmest of the three, so the least "award". The strongest on clarity and speed.

![C desktop](mockups/shots/c-1440-hero.jpg)
Full page: `mockups/shots/c-1440-full.jpg`, phone: `mockups/shots/c-390-full.jpg`

### Recommendation

**A as the base**, borrowing two pieces that fit inside it:
- From C: the **before/after system diagrams** for case studies. They show the work better than any card.
- From B: the **"Booked" stamp moment** at the end of the lead story.

Mixing directions can turn into design by committee. It works here because these are content devices, not competing styles: they take on A's palette and type.

## Logo

Recommended: the geometric **SR monogram** with the blue slanted bar (S runs into R in one stroke; the blue piece is the lead entering). It suits A and C.
- Redraw it as a clean SVG (the supplied files are AI-generated JPGs with compression).
- Make a simplified favicon version (at 16px the double slash merges).
- Use the monogram alone in the header, with the name set in Archivo. The wordmarks in the logo sheets are a generic geometric sans and would fight the site's type.
- In direction A, the logo stays white and cobalt; amber stays reserved for "booked".

Rejected: check marks, location pins, funnels and arrows (literal, clip-art feel); the serif "SR." with a blue square (reads law firm or fashion; the square full stop is a common trope).

## Homepage sections (adjusted after research)

| # | Section | What changed from the brief and why |
|---|---|---|
| 1 | Hero: name, role, one-line pitch, photo, glass pipeline, "Book a free call" | H1 is "Sufyan Rauf" plus role. **No preloader.** Text and photo visible at first paint |
| 2 | Proof: one sentence with the 3 real numbers, then client names | A sentence instead of three stat cards: reads as a claim from a person, not a template |
| 3 | Watch a lead become a job (pinned) | Realistic screens: ad, form, GHL card, SMS, calendar, "Booked" stamp. Clock counts click to reply. Labelled as an illustration |
| 4 | Work: project index + featured before/after for Monash | List with cursor-follow preview on desktop. Each project gets its own `/work/[slug]` page |
| 5 | What I do | Four groups, presented as parts of one system: **Ads** (Google, Meta), **Website and funnels**, **CRM and automation** (GHL, AI agents, ManyChat, email), **Reporting**. The wider list from Sufyan's message (strategy, courses, organic) lives inside these, not as a separate menu |
| 6 | Slow-reply calculator | **New.** Visitor sets job value, leads a month and reply time. Uses their numbers. The conversion-decay assumption gets a cited source before launch, or the feature ships without it |
| 7 | About: headshot, short story, credentials | HubSpot certifications, Upwork Rising Talent, 100% job success |
| 8 | Process (4 steps) | This is a real sequence, so numbered steps are justified here |
| 9 | FAQ | Feeds FAQPage JSON-LD |
| 10 | Big CTA + booking calendar embed | Calendar loads only when scrolled near |
| 11 | Footer: giant name, Islamabad time, visitor's own time | Time-zone badge answers the "offshore" doubt |

## Animation map

Easing: `cubic-bezier(.16, 1, .3, 1)` (expo-out) for reveals, `(.7, 0, .2, 1)` for panel moves, a spring only on buttons and the stamp.

| Moment | Desktop (fine pointer, wide) | Phone | Reduced motion |
|---|---|---|---|
| Page load | Name lines rise from masks (1.1s), photo settles from 106% scale, pipeline assembles from wireframe to glass | Same text rise, pipeline as a light 2D version | Everything shown at rest |
| Smooth scroll | Lenis | Native scroll | Native scroll |
| Name width | Archivo width animates 62% to 90% as the hero scrolls away (ScrollTrigger scrub) | Off | Off |
| Pipeline 3D | React Three Fiber, instanced particles, follows cursor, scroll speed changes flow | Static image or CSS version | Static image |
| Proof sentence | Words light up in sequence as it scrolls through (scrub) | CSS `view()` timeline fade | Shown |
| Lead story | Pinned for about 4 screens; the lead card moves between six stations; SMS arrives; stamp lands | Not pinned: stations stack vertically and each reveals on entry | All stations shown |
| Work index | Cursor-follow image preview, rows shift on hover | Image above each row, no hover | No movement |
| Case pages | View Transition from row to page header | Same | Instant |
| Buttons | Magnetic pull, fill from below | Press state only | Colour change only |
| Cursor | Custom dot, grows on links, shows "View" on projects | None | System cursor |
| Section edges | Curved edge flattens as the next section arrives | Straight edges | Straight |

## Tech choices

- **Next.js (App Router) + TypeScript + Tailwind**, statically generated, on Vercel.
- **GSAP 3.13+** with ScrollTrigger and SplitText. All plugins are free for commercial use now.
- **Lenis** on desktop only.
- **React Three Fiber** for the hero pipeline only, loaded after first paint with `next/dynamic`, skipped on low-end devices (checked with `navigator.hardwareConcurrency`, `deviceMemory` and `prefers-reduced-motion`).
- **Rive** for the stamp, signature and check marks if we want hand-drawn moments (kilobytes, loads only when near).
- **CSS scroll-driven animations** for simple reveals on phones, with GSAP as the fallback.
- **Fonts self-hosted** via `next/font/local`, subset to Latin, `font-display: swap` with matched fallback metrics so there's no layout shift.
- **Images** via `next/image` in AVIF/WebP, hero preloaded.

### Performance budget

| Item | Budget (mobile, first load) |
|---|---|
| HTML + CSS + JS before 3D | under 170 KB gzipped |
| Hero image | under 120 KB (AVIF) |
| Fonts | under 100 KB (one variable file, subset) |
| 3D chunk (desktop only, after paint) | under 250 KB |
| Largest Contentful Paint | under 2.0 s on mid-range 4G |
| Cumulative Layout Shift | 0 |
| Lighthouse mobile | 90+ on all four scores |

## Needed from Sufyan before or during Phase 3

1. **Pick a direction** (A, B, C, or A with the borrowed pieces).
2. **Logo:** confirm the SR monogram. If there's an original vector file, send it.
3. **Booking link** (GHL calendar or Calendly).
4. **Forged Demolition numbers.**
5. **Graydots figures:** "80K+, 110K+, 70K+ total earnings". Which currency, and whose earnings (the client's revenue, or ad-attributed sales)? The site must say it precisely.
6. **Project screenshots** for each case study.
7. **Testimonials**, only real ones, with permission.
8. **Socials** (LinkedIn, Upwork profile link, others).
9. **Availability statement** for the time-zone badge, so it promises only what's true (for example "replies within your business day").
10. **Personal brand or agency?** The brief says personal; a later message says "we".

## What's in the repo

- `docs/reference-analysis.md`: Phase 1 research.
- `docs/references/`: reference screenshots at 1440, 768 and 390.
- `docs/mockups/`: the three direction mockups, fonts and screenshots.
- The existing `index.html`, `hero.jpg`, `me.jpg`, `og.jpg`, `robots.txt` and `sitemap.xml` are untouched. Phase 3 will replace the single page with the Next.js app and reuse the images.
