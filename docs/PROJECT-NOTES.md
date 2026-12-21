# sufyanrauf.com: project notes (read this first in any new chat)

Owner: Mian Sufyan Rauf. Keep answers short, no em dashes, do hands-on setup yourself.

## Where things live
- Code: GitHub miansufyanrauf/sufyanrauf-site. Working branch: `claude/v2` (main is old).
- Hosting: Vercel project `sufyanrauf-site` (team "Sufyan Rauf", Hobby plan). Connected to GitHub 13 Dec 2026: every push to `claude/v2` deploys to production; other branches get previews.
- Domain/DNS: Spaceship. sufyanrauf.com = main site. getsufyanrauf.com = cold-email domain (redirects to main site; never touch its MX, SPF, DKIM, DMARC, SRV).

## Leads
- Free audit form (homepage and /free-audit) -> saved to Vercel Blob store sufyanrauf-leads (OIDC auth since 13 Dec 2026; old read-write token revoked) -> emailed via Resend to hello@sufyanrauf.com, from leads@sufyanrauf.com.
- CRM at /leads: password login (CRM_PASSWORD, falls back to LEADS_KEY). Stages New, Contacted, Call booked, Proposal sent, Won, Lost; contact log; follow-ups; notes; Add lead; CSV export.
- Bookings: site calendar (/api/booking) saves each booking to the CRM; Cal.com webhook -> /api/cal-webhook (created, cancelled, rescheduled). No webhook secret set: it only accepts this site's own Cal.com user and event. Optional CAL_WEBHOOK_SECRET enables signature checks. Tested 13 Dec 2026.
- hello@ = Spaceship free email forwarding (catch-all) -> miansufyanrauf@gmail.com. Gmail filter: to:(sufyanrauf.com) never spam.
- Resend: sufyanrauf.com verified 12 Dec 2026. DNS: TXT resend._domainkey, CNAME rsend, CNAME send, TXT _dmarc (p=none). Key RESEND_API_KEY in Vercel (Prod + Preview), sending access only for sufyanrauf.com. Free plan: 3,000/month, 100/day.
- ntfy push alerts were removed.
- Tested end to end 13 Dec 2026: TEST lead email arrived.

## Analytics and search
- GA4 G-J4J000JY9Q, Microsoft Clarity zqj62wo3zb (both confirmed firing).
- GA4 key events: book_call_completed (marked 13 Dec 2026). generate_lead (form submit) has not reached GA4 yet; star it in Admin > Events once it appears.
- Search Console (domain property) and Bing Webmaster set up, sitemap submitted.
- Booking: Cal.com event sufyanrauf/chat, custom booking pop-up on the site.

## Open items
- Video testimonials from clients (scripts written), add to site when they arrive.
- Possible later: GA4 and Search Console numbers inside the CRM.
- Prices: starting prices live since 21 Dec 2026 (src/seo/pricing.ts): full system $497, website $249, GHL $199, Google/Meta Ads $199, AI $199, automations and missed-call text-back $149, consulting $99. Shown on service pages, /services and the end of every guide.
- Vercel Hobby is non-commercial; move only if Vercel complains.

## Rule
Only one chat works on this site at a time. Two Claude sessions deploying at once overwrote each other on 13 Dec.

## CRM v2 (13 Dec, commit dd9fdc2)
- /leads is now the full app: src/app/leads/CrmApp.tsx + crm.css (dark site theme, SR logo).
- Tabs (kept in the URL hash): Dashboard, Leads, Pipeline (drag and drop), Bookings (week view), Website & Google (links + lead-source bars).
- Times render in the viewer's browser time zone (the app draws client-side only).
- On phones the sidebar becomes a bottom bar; opening a lead scrolls to its panel.
- Not done yet: real GA4/Search Console charts inside the CRM (needs a Google read-only connection, user approval).

## CRM v3 (13 Dec)
- Scroll fix: the site's Lenis smooth scroll ate the mouse wheel on /leads. The CRM root has data-lenis-prevent and stops Lenis on mount.
- Lead drawer (slide-over, Esc closes), delete with typed DELETE (moves to trash/<id>.json in Blob, recoverable), bulk move/delete, sortable columns, toasts.
- Book a call for a lead: drawer > Book a call. Books on Cal.com, links the booking to the lead via bookmap/<uid>.json so the webhook updates that lead (no duplicate row). Stored in crm meta.call.
- Contacts tab: one row per person (same email or phone = same person), CSV export.
- Email: drawer > Emails. Sends via Resend from MAIL_FROM (default hello@sufyanrauf.com), saved in mail/<id>.json, logged. Replies come back only once MAIL_INBOUND_DOMAIN (subdomain with Resend receiving, MX on the subdomain only) and RESEND_READ_KEY (full-access Resend key) are set; webhook /api/mail-in (email.received). Copy of each reply goes to hello@.
- Claude: floating "Ask Claude" panel, endpoint /leads/ai (must stay under /leads: the sign-in cookie is scoped there). Needs ANTHROPIC_API_KEY. Reads leads/emails/free times; sends, books, moves only via confirm buttons. Call notes use the browser's speech recognition (Chrome/Edge), with a consent step.
- Google charts: keyless. Vercel OIDC (team issuer https://oidc.vercel.com/sufyan-rauf, audience https://vercel.com/sufyan-rauf) -> GCP project sufyanrauf-crm (number 32808195868), WIF pool/provider "vercel", condition limited to this project, impersonation only for environment:production -> service account crm-reader@sufyanrauf-crm.iam.gserviceaccount.com (no keys). Vercel env: GCP_PROJECT_NUMBER, GCP_WIF_POOL, GCP_WIF_PROVIDER, GCP_SERVICE_ACCOUNT. Chain verified live (Google answered 403 = needs access).
- PENDING: add crm-reader as Viewer in GA4 and Restricted in Search Console. Blocked by Google's known bug ("email not found" for service accounts created since April 2026); retry, usually works after a few hours.
- Chrome's Resend login is the client's (smogking) account. Don't touch it; Sufyan's own Resend needs his sign-in.

## 13 Dec, later
- Email replies: LIVE. Resend domain in.sufyanrauf.com (receiving only; MX in -> receive-apne1.forge.rmta.net, TXT resend._domainkey.in), webhook https://sufyanrauf.com/api/mail-in (email.received), Vercel MAIL_INBOUND_DOMAIN + RESEND_READ_KEY (full-access key, made by Sufyan). Tested end to end: reply saved on the lead + copy to hello@.
- Claude: LIVE (ANTHROPIC_API_KEY set by Sufyan; endpoint /leads/ai). Tested on real data.
- Website & Google tab rebuilt: Search Console-style metric tiles + chart + queries/pages/countries/devices tables, GA4 visitors chart, countries with flags, channel/device rings, top pages, sources, cities; 7/28/90 days via getGoogle action; dashboard strip. Shows a "pending" state until Google access works.
- All 7 test leads are Lost.
- Google charts LIVE via "Connect Google" (OAuth on miansufyanrauf@gmail.com, read-only scopes analytics.readonly + webmasters.readonly). GCP project sufyanrauf-crm, OAuth app "Sufyan Rauf CRM" published (External, unverified), client 32808195868-oll0tj67d2efj9dbbjh2spkn00l1jq70.apps.googleusercontent.com, redirect https://sufyanrauf.com/leads/google/callback. Vercel GOOGLE_CLIENT_ID (config) + GOOGLE_CLIENT_SECRET (secret). Refresh token AES-GCM encrypted in Blob secure/google.json. Service-account path stays as fallback.
- GA is switched off while on /leads (ga-disable flag), so CRM screens don't count as visits.

## Guides batch 21 Dec 2026
- guides-c.ts: 5 new guides (text-back vs answering service, Google Ads worth it, CRM for service business, Meta lead forms vs landing pages, AI chat). Plan: about 5 new guides a day, not 100 (scaled content risk). Search Console: "missed call text back" is the top query.

- 2026-12-22: guides batch D (guides-d.ts): text-back message examples, GHL text-back setup, is GHL worth it, Google reviews, A2P 10DLC. Sitemap resubmitted.
