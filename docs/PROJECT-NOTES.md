# sufyanrauf.com: project notes (read this first in any new chat)

Owner: Mian Sufyan Rauf. Keep answers short, no em dashes, do hands-on setup yourself.

## Where things live
- Code: GitHub miansufyanrauf/sufyanrauf-site. Working branch: `claude/v2` (main is old).
- Hosting: Vercel project `sufyanrauf-site` (team "Sufyan Rauf", Hobby plan). Deploys are made from `claude/v2` via CLI; there is no auto-deploy from GitHub.
- Domain/DNS: Spaceship. sufyanrauf.com = main site. getsufyanrauf.com = cold-email domain (redirects to main site; never touch its MX, SPF, DKIM, DMARC, SRV).

## Leads
- Free audit form (homepage and /free-audit) -> saved to /leads (Vercel Blob, BLOB_READ_WRITE_TOKEN) -> emailed via Resend to hello@sufyanrauf.com, from leads@sufyanrauf.com.
- hello@ = Spaceship free email forwarding (catch-all) -> miansufyanrauf@gmail.com. Gmail filter: to:(sufyanrauf.com) never spam.
- Resend: sufyanrauf.com verified 12 Dec 2026. DNS: TXT resend._domainkey, CNAME rsend, CNAME send, TXT _dmarc (p=none). Key RESEND_API_KEY in Vercel (Prod + Preview). Free plan: 3,000/month, 100/day.
- ntfy push alerts were removed.
- Tested end to end 13 Dec 2026: TEST lead email arrived.

## Analytics and search
- GA4 G-J4J000JY9Q, Microsoft Clarity zqj62wo3zb (both confirmed firing).
- Search Console (domain property) and Bing Webmaster set up, sitemap submitted.
- Booking: Cal.com event sufyanrauf/chat, custom booking pop-up on the site.

## Open items
- Recreate BLOB_READ_WRITE_TOKEN as a sensitive variable (Vercel flags it "Needs Attention").
- Resend key has Full access; swap for a Sending-only key some time.
- Recheck calendar scroll fix on mobile (shake/stuck scroll).
- Video testimonials from clients (scripts written), add to site when they arrive.
- Possible later: free private dashboard (leads, bookings, GA4, Search Console) at /admin.
- No packages or prices on the site (owner's decision).
- Vercel Hobby is non-commercial; move only if Vercel complains.
