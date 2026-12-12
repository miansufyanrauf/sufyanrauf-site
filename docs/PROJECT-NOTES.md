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
- No packages or prices on the site (owner's decision).
- Vercel Hobby is non-commercial; move only if Vercel complains.

## Rule
Only one chat works on this site at a time. Two Claude sessions deploying at once overwrote each other on 13 Dec.

## CRM v2 (13 Dec, commit dd9fdc2)
- /leads is now the full app: src/app/leads/CrmApp.tsx + crm.css (dark site theme, SR logo).
- Tabs (kept in the URL hash): Dashboard, Leads, Pipeline (drag and drop), Bookings (week view), Website & Google (links + lead-source bars).
- Times render in the viewer's browser time zone (the app draws client-side only).
- On phones the sidebar becomes a bottom bar; opening a lead scrolls to its panel.
- Not done yet: real GA4/Search Console charts inside the CRM (needs a Google read-only connection, user approval).
