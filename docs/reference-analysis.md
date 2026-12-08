# Reference analysis: sufyanrauf.com

Phase 1 output. Techniques only: no code, images, copy or exact layouts are to be reused.

## Method

- Playwright (Chromium, software WebGL) at **1440x900, 768x1024 and 390x844** (390 with an iPhone user agent and touch).
- Each site: load, wait 7s, then wheel-scroll in steps of 85% of the viewport, screenshot after each step, plus mid-transition frames at 1440. Raw HTML and runtime globals checked for the stack; stylesheets scanned for easing curves.
- Screenshots: `docs/references/v2/<site>/<width>/` with contact sheets `sheet-<width>.jpg`. First pass in `docs/references/<site>/` (Lusion and Igloo at 768/390 are only in the first pass; the second pass timed out because WebGL is slow under software rendering).
- Limits to be honest about: payload numbers come from `Content-Length` headers, so they are **lower bounds**. Hover states and cursor behaviour were read from the DOM and frames, not felt by hand. Analytics hosts were blocked, which doesn't affect rendering.

## At a glance

| Site | Stack | Scroll | Payload (lower bound) | Verdict for Sufyan |
|---|---|---|---|---|
| dennissnellenberg.com | PHP, GSAP 3.9 + ScrollTrigger, Locomotive Scroll, Barba.js, jQuery | Smooth, native-ish | **0.5 to 0.8 MB** | Best model for restraint, structure and speed |
| juanmora.co | Webflow, GSAP 3.14/3.15 (SplitText, CustomEase, ScrollTrigger), Lenis, Unicorn Studio, Lottie | Lenis smooth | **23 to 27 MB** | Best model for personality and storytelling; too heavy as built |
| landonorris.com | Webflow + Rive (about 19 canvases), by OFF+BRAND | Native + scroll-linked Rive | about 2.4 MB | Best model for art direction and texture |
| lusion.co | Astro, three.js r158, custom virtual scroll | Hijacked | **16 to 39 MB** | Best 3D craft; wrong weight class |
| igloo.inc | Svelte, three.js r165, three-mesh-bvh, GSAP, Vite (Awwwards Site of the Year 2024) | Fully hijacked, one WebGL scene | **14 MB** | Pure spectacle; zero content for a buyer |
| robin-noguier.com | Next.js (2020 Pages Router), WebGL canvas, Prismic CMS | Hijacked | small HTML, images via CDN | Best "project carousel" idea |

## 1. Dennis Snellenberg

**Layout.** Full-bleed portrait on a flat mid-grey, subject centred. A giant single-line name runs as a horizontal marquee across the lower third, behind and over the photo. Small meta on the right ("Freelance Designer & Developer") and a pill on the left ("Located in the Netherlands" with a spinning globe). Then a two-column intro (big sentence + small sentence + round "About me" button), a project **list** (rows: name left, discipline right), a "More work" pill, and a dark contact block ("Let's work together", big round blue "Get in touch", email and phone pills), with a footer showing version and **local time**.

**Type and colour.** One custom grotesk (Dennis Sans, weight 450) at every size. Palette is near-monochrome: `#1C1D20` ink, white, `#E9EAEB`/`#999D9E` greys, and one accent `#455CE9` used only on the primary CTA.

**Animations.**
| Element | Trigger | What moves | Easing |
|---|---|---|---|
| Preloader | Page load | "Hello" cycles through languages, then a curved panel wipes up | `cubic-bezier(0.7, 0, 0.2, 1)` |
| Name marquee | Always + scroll | Loops horizontally; direction and speed follow scroll velocity | Linear loop, scroll-scrubbed |
| Header | Scroll past hero | Text nav collapses into a fixed circular burger button that scales in | `(0.34, 1, 0.64, 1)` (back-out) |
| Buttons | Hover | Magnetic: button and label follow the cursor; fill rises from below | `(0.16, 1, 0.3, 1)` expo-out |
| Project rows | Hover | A floating preview image follows the cursor, with a round "View" cursor; other rows dim | Lerped follow |
| Section edge | Scroll | The white section's bottom is a **curve** that flattens as the dark footer arrives | Scrubbed |
| Pages | Navigation | Barba panel transition, no full reload | `(0.7, 0, 0.2, 1)` |

**Phone (390).** Photo stays, marquee stays (cropped), meta moves below. Burger is always the round button. Project list becomes stacked cards with image on top (sensible). Everything else is the same content, just reflowed. This is the lightest, most robust site of the six.

**Take:** the restraint, the single accent colour reserved for "act now", project list with cursor preview, magnetic round CTA, local time in the footer, curved section transitions.
**Leave:** the preloader (it spends 1 to 2 seconds of the 5-second trust window on "Hello").

## 2. Juan Mora

**Layout.** Warm duotone (peach on black) video-like photo of him at his desk, giant name with a strip of project images set **inside the gap between the two words**. Then a statement with pill-highlighted words ("click and scroll" in a peach pill), floating soft 3D shapes, a pinned "I help companies to succeed on projects like:" section where each service title blurs in with a strip of project thumbnails, a giant word "Work" with a folder icon that opens, a pinned photo where a sentence types itself across scroll, a checklist that ticks in, a contact card with "copy email", and a closing 3D cartoon avatar of him at the desk with the stack listed ("Website made using: Figma, Webflow, GSAP, AE/Lottie, Lenis").

**Type and colour.** Goga (600/700), tight negative tracking (about -4.5% at 112px). Peach `#FFBC95`, cream `#FAF6EF`, charcoal `#333`, electric blue `#2E54FE` as a tiny accent. Warm and human.

**Animations.**
| Element | Trigger | What moves | Easing |
|---|---|---|---|
| Headlines | Enter viewport | SplitText by line/word: rises from a mask, plus blur to sharp | `(0.165, 0.84, 0.44, 1)` quart-out |
| Highlight pills | Enter | Pill scales in behind the word with overshoot | `(0.275, 2.254, 0.281, 0.996)` strong spring |
| 3D shapes | Scroll | Parallax at different depths, slight rotation | Scrubbed |
| Services | Pinned | Each title fades from blurred to sharp, the previous one fades back; image strip scrolls sideways | Scrubbed |
| "Work" | Pinned | Folder opens, cards rise out | Spring |
| Photo statement | Pinned | Words light up one by one as you scroll (text "fills" with colour) | Scrubbed |
| Nav (phone) | Always | Floating pill at the bottom: About / logo / Work, thumb-reachable | n/a |
| Cursor | Desktop | Custom cursor with icon states (`cursor-jm`) | Lerp |

**Phone (390).** Very good adaptation: content reflows into one column, the bottom floating nav is ideal for thumbs, pins become simpler fades.

**Take:** the personality (his real face and desk, a self-avatar), word highlight pills, blur-in reveals, pinned "words light up as you scroll" statement, bottom thumb nav on phones, listing the stack as a quiet flex.
**Leave:** the weight. 23 to 27 MB for a portfolio is mostly unoptimised video and images; it would fail the Lighthouse bar.

## 3. Lando Norris (OFF+BRAND)

**Layout.** Starts on a near-white page with a big portrait and a WebGL/Rive layer over the face ("tap to look" on phones). Then a dark olive section where his **signature draws itself** in neon over a photo while a message runs as a distorted marquee behind it. A centred manifesto in heavy caps with some words in a lime serif. Then a scattered, editorial photo collage with tiny dated captions, on a **topographic contour line** texture. "On track / Off track" split with a scribbled overlay. A dark "Helmets hall of fame" grid. Store, partners (with a handwritten "Collabs" scribble over logos), fanned social cards, and a footer slogan with signature.

**Type and colour.** Mona Sans Variable (200 to 900) for heavy caps, Brier (a sharp display serif) for contrast words. Dark olive `#282C20`, paper `#F4F4ED`, neon lime `#D2FF00` (used sparingly but loudly), warm greys.

**Animations.**
| Element | Trigger | What moves | Easing |
|---|---|---|---|
| Signature and scribbles | Scroll (`rive-scrolltrigger-start/target` attributes) | Rive state machines draw strokes tied to scroll progress | Scroll-scrubbed |
| Hero face | Pointer / tap | Reactive overlay follows the cursor | Rive state machine |
| Manifesto | Enter | Lines rise from masks | `(0.19, 1, 0.22, 1)` expo-out |
| Collage | Scroll | Photos parallax at different speeds over the contour texture | Scrubbed |
| Hover states | Hover | Rive hover machines (`rive-hover`) on cards and buttons | `(0.65, 0.05, 0, 1)` |

**Phone (390).** Strong. The scribbles, marquee and collage survive and still feel premium; the hero becomes "tap to look". Only 2.4 MB of known payload, because Rive files are tiny vector animations, not video.

**Take:** **Rive** as the motion tool for hand-drawn, scroll-linked vector animation (kilobytes, not megabytes, and it works on phones), a texture layer (contour lines) for depth without weight, a signature, one neon accent, editorial collage of real photos with small captions.
**Leave:** the celebrity-merch sections; tiny low-contrast captions (they fail accessibility contrast).

## 4. Lusion

**Layout.** Loader (counter 0 to 100 with a split "L"). A rounded card holding a live 3D scene of tumbling blue/black/white plugs. "Bold Ideas, Brought to Life" with a **3D tube that snakes through the text**. A "Play reel" video on a plane that bends and unrolls as it enters. Featured work as a two-column grid with small tag lines. A tablet that zooms into a full-screen astronaut, while the headline splits into words that **drift apart** across the screen as you scroll.

**Type and colour.** Aeonik plus IBM Plex Mono for labels. Cool lavender-white `#F0F1FA`, black, ultramarine `#1A2FFB`, tiny lime `#C1FF00`.

**Animations.** Everything is driven by their own engine on three.js with virtual scroll: physics-ish 3D objects, a ribbon following a spline, shader distortion on the video plane (bend and ripple), text split and spread tied to scroll, a camera dolly into the astronaut scene.

**Phone (390).** Keeps 3D but simplifies; still 16 MB+ on a phone.

**Take:** the idea of a **single 3D object that "threads" through the page** (a line or tube connecting sections), images on bending planes, mono labels for a technical tone.
**Leave:** virtual scroll (breaks native scrolling, find-in-page, accessibility), the loader, the payload.

## 5. Igloo Inc (Abeto / Bureaux)

**Layout.** Not a page, a film. One WebGL scene: wireframe lines assemble an igloo, it solidifies on a snowy mountain, blocks lift and explode, the camera dives into an ice crystal, through rings, into a glowing particle core. Text is a thin HUD (tiny mono labels, boxes, coordinates).

**Type and colour.** Almost none, deliberately. Monochrome cool grey.

**Animations.** Camera path on scroll, wireframe-to-solid material transition, instanced block physics, chromatic aberration and fog post-processing, particles. Credited stack: three.js, three-mesh-bvh, Svelte, GSAP, Vite.

**Phone (390).** Runs, but 14 MB and heavy on GPU and battery.

**Take:** the **wireframe-to-solid "assembly"** metaphor (a system being built piece by piece is exactly Sufyan's job), HUD-style micro labels as a texture.
**Leave:** everything else for this audience. A demolition business owner would learn nothing about what Igloo does from this page. It wins awards from designers, not clients.

## 6. Robin Noguier

**Layout.** Fixed viewport. On the right, a **stack of project images on curved planes** that scroll vertically like a bending film strip. On the left, one huge serif project title, a one-line description, "Open case study", and a small video thumbnail. The **whole background colour changes per project** (slate blue, white with red, crimson, sky, teal, pink, red). Vertical progress ticks on the right edge. A tongue-in-cheek toast: "Other people are watching this portfolio, reach out now! #darkpatterns".

**Type and colour.** Eksell (high-contrast display serif) for titles, Silka for body. Each project owns its palette.

**Animations.** WebGL plane curvature tied to scroll velocity, colour crossfade between projects, title swap.

**Phone (390).** Same concept, scaled; works but scroll-hijacked.

**Take:** **each case study owns a colour**, a project index with progress ticks, the bending-image-strip idea (can be done lightly with CSS 3D or a small shader), self-aware humour.
**Leave:** hijacked scroll.

## Patterns across all six

1. **Real face, big name.** 4 of 6 lead with the person (Dennis, Juan, Lando, Robin). The person is the brand. That fits Sufyan: buyers hire a person they trust.
2. **One accent colour, used for one job.** Dennis blue, Lando lime, Lusion ultramarine, Juan peach. The accent marks action or emphasis, never decoration.
3. **Type does the heavy lifting.** Huge, tight-tracked display type with a contrasting second face (Lando: grotesk + serif; Robin: serif + sans; Lusion: sans + mono).
4. **Masked line reveals** with an expo or quart ease-out are universal. Common curves: `(0.16, 1, 0.3, 1)`, `(0.19, 1, 0.22, 1)`, `(0.165, 0.84, 0.44, 1)`. Overshoot springs only on small UI (pills, buttons).
5. **Pinned storytelling** sections (Juan, Lusion, Igloo) are what people remember.
6. **Texture over flat colour** (Lando contours, Igloo HUD, Juan blur glows) gives "premium" cheaply.
7. **Nothing looks like a template.** No row of three identical cards anywhere. Project presentations vary: list + cursor preview (Dennis), carousel with colour shifts (Robin), editorial collage (Lando), folder reveal (Juan).

## Where the references fight Sufyan's goals

Being direct about this, because copying the "award" look wholesale would hurt the business result:

- **Weight.** Three of six ship 14 to 39 MB. Sufyan's bar is Lighthouse 90+ on mobile, and his buyers open links on a phone between jobs. Budget proposal: **under 1 MB** for the homepage on first load on mobile, 3D loaded after first paint and only where the device can handle it.
- **Scroll hijacking.** Lusion, Igloo and Robin replace native scroll. It breaks find-in-page and screen readers, and feels wrong on phones. Use Lenis on desktop only (it smooths, it doesn't replace), and native scroll on touch.
- **Preloaders.** Dennis, Lusion and Igloo all make you wait. The brief says trust in 5 seconds. **No preloader**: the hero must be readable at first paint with the photo, name and a call to action.
- **Content.** Igloo and Lusion say almost nothing concrete. Sufyan's strongest assets are concrete: "about 34 quote requests and calls a month", "17+ US companies", a broken form that was silently losing leads. Motion should **reveal proof**, not replace it.
- **Contrast.** Several sites use tiny grey captions. Keep all text WCAG AA.

## Ideas beyond the references (mine)

Each one serves the actual goal: a service-business owner trusts Sufyan and books a call.

1. **The hero 3D element means something.** Not a random blob: a glass **lead pipeline**. Small particles (clicks) drop in at the top, get filtered, and come out the bottom as solid tiles (booked jobs). It reacts to the cursor and to scroll, and it hands off to section 3. Built with instanced geometry in React Three Fiber, lazy-loaded after the hero text paints, with a static rendered image on low-end phones and for reduced motion. It borrows Igloo's wireframe-to-solid idea: the pipeline assembles as the page loads.
2. **"Watch a lead become a job" as a real UI, not an illustration.** The pinned story uses faithful, simplified recreations of the actual surfaces: a Google ad, a form, a GHL pipeline card sliding between stages, an SMS bubble arriving within seconds, a calendar slot filling, a "job won" stamp. A clock in the corner counts the elapsed time (for example, "0:00:47 from click to text"). This shows skill instead of claiming it. The timings will be labelled as an illustration of the flow, not a client statistic.
3. **"What is a slow reply costing you?" calculator.** Three sliders the visitor sets: average job value, leads per month, reply time. It shows the money at stake using the visitor's own numbers and a clearly cited assumption about how lead conversion drops with slower replies (the source gets verified and cited before launch, or the feature ships without that factor). This is the most persuasive thing on the page for a business owner, and nobody in the references does it.
4. **Time-zone overlap badge.** Most clients are in Australia, the US, the UK and Canada. The footer shows Islamabad local time (from the brief), and a header badge works out the visitor's own time zone in the browser: "It's 9:14 am for you and 3:14 am in Islamabad. Replies within your business day." The exact wording waits until Sufyan confirms his real availability, so it never promises something false. It addresses the hidden objection to hiring offshore before anyone says it.
5. **Case studies as before/after systems.** Instead of identical cards: each project shows a small diagram of its system "before" (broken reCAPTCHA, leads going nowhere) and "after" (form, webhook, GHL, SMS, report), with the result number set in huge type. Each project gets its own accent colour (Robin's idea) and its own `/work/[slug]` page.
6. **One thread through the page.** A single line (Lusion's tube, done as a light SVG path drawn on scroll) runs from the hero pipeline through every section to the booking calendar, so the whole site is literally "the path from click to booked call".
7. **Rive for the hand-made moments** (Lando's lesson): Sufyan's signature, check-marks, a scribbled underline under "booked". Kilobytes, works on phones.
8. **Platform features over libraries where they're now good enough:** CSS scroll-driven animations (`animation-timeline: view()`) for simple reveals and parallax on phones; this is now supported in Chrome, Safari 26+ and Firefox (shipped by default in late 2026), with a GSAP fallback. View Transitions for moving between the homepage and `/work/[slug]`. Both cost zero JavaScript bytes.
9. **Honest "Monday lead report" artefact.** A real (anonymised, with permission) or mocked-and-labelled weekly report card in the Monash case study. Business owners love seeing the deliverable.

## Tech notes verified for Phase 2/3

- **GSAP is fully free, including SplitText and the former Club plugins**, for commercial use since the 3.13 release (Webflow-backed standard licence, April 2025). Install from the public `gsap` npm package. SplitText was rewritten in 3.13, so older tutorials may be out of date.
- **Scroll-driven animations** are Baseline (Chrome/Edge 115+, Safari 26+, Firefox 159+). Sources disagree slightly on the Firefox release date; check caniuse before relying on exact versions.
- **Rive** runtime for the web is a WASM file of roughly a couple hundred KB; load it only when a Rive animation is near the viewport.

## Still open with Sufyan

- The `assets` folder (`sufyan_hero.png`, `sufyan_headshot.png`) was not uploaded with `CLAUDE.md`. It is needed before mockups use the real photos.
- Positioning: the brief says "lead generation specialist" (one person, one system). Sufyan's later message lists a much wider service range (websites, strategy, CRM, courses, funnels, automations, AI agents, organic, Meta, Google, email) and says "we". Recommendation: keep the headline on the single outcome (clicks into booked jobs) and present the wider range as parts of that system. If there is a team or agency name, that changes the copy.

## Sources

- [Awwwards: Igloo Inc case study and stack](https://awwwards.com/igloo-inc-case-study.html), [Awwwards Annual Awards 2024, Site of the Year](https://www.awwwards.com/annual-awards-2024/site-of-the-year)
- [Awwwards: OFF+BRAND profile (Lando Norris entry)](https://www.awwwards.com/offbrand/), [DesignRush: Lando Norris website](https://www.designrush.com/best-designs/websites/lando-norris-website-design)
- [Webflow: GSAP becomes 100% free](https://webflow.com/blog/gsap-becomes-free), [GSAP 3.13 release notes](https://gsap.com/blog/3-13/)
- [web.dev: New to the web platform, October 2026](https://web.dev/blog/web-platform-10-2026), [caniuse: scroll-driven animations](https://caniuse.com/wf-scroll-driven-animations), [WebKit guide to scroll-driven animations](https://www.webkit.org/blog/17101/a-guide-to-scroll-driven-animations-with-just-css/)
