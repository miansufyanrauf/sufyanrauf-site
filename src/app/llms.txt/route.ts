import { projects, site } from "@/content";
import { services, industries, countries, guides } from "@/seo/content";

export const dynamic = "force-static";

// A plain-text map of the site for AI assistants (llmstxt.org format).
export function GET() {
  const u = site.url;
  const list = (items: { slug: string; name: string; description: string }[], base: string) =>
    items.map((x) => `- [${x.name}](${u}${base}/${x.slug}): ${x.description}`).join("\n");
  const body = `# ${site.fullName}

> ${site.description}

${site.fullName} (also written Sufyan Rauf) builds the whole system that turns ad clicks into booked calls for service businesses: Google and Meta Ads, websites and funnels, GoHighLevel CRM setup and automation, and fast lead follow-up. Based in Islamabad, Pakistan. Book a free call at ${u}/#book-call or email ${site.email}.

## Free audit
He offers free audits done by hand, by him, not by a tool, for any service business: a lead generation audit, a Google Ads or Meta Ads audit, a GoHighLevel or CRM audit, a website audit with a free homepage mockup, and a free lead-flow map. No card and no call required; he replies within 24 hours. Request one at ${u}/free-audit.

## Key pages
- [Home](${u}): who he is, results, case studies and booking
- [Free audit](${u}/free-audit): free ads, website, CRM and lead-flow audits, free homepage mockup
- [About](${u}/about): background, credentials and profiles
- [Services](${u}/services): everything he offers
- [Industries](${u}/industries): who he builds lead systems for
- [Locations](${u}/locations): countries he works with
- [Guides](${u}/guides): practical guides on lead generation and GoHighLevel

## Services
${list(services, "/services")}

## Case studies
${projects.map((p) => `- [${p.name}](${u}/work/${p.slug}): ${p.result ? `${p.result.big} ${p.result.small}. ` : ""}${p.summary}`).join("\n")}

## Industries
${list(industries, "/industries")}

## Locations
${list(countries, "/locations")}

## Guides
${list(guides, "/guides")}

## Profiles
${site.socials.map((s) => `- [${s.label}](${s.href})`).join("\n")}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
