import { guides, industries, locations, services } from "@/seo/content";
import { CaseCards, LinkGrid } from "@/components/x/XDoc";

const svc = (slugs: string[]) => slugs.map((s) => services.find((x) => x.slug === s)).filter((x) => !!x).map((x) => ({ href: `/services/${x!.slug}`, label: x!.name, note: x!.short }));
const ind = (slugs: string[]) => slugs.map((s) => industries.find((x) => x.slug === s)).filter((x) => !!x).map((x) => ({ href: `/industries/${x!.slug}`, label: x!.name, note: x!.short }));
const gds = (filter: (g: (typeof guides)[number]) => boolean, limit = 4) =>
  guides.filter(filter).slice(0, limit).map((g) => ({ href: `/guides/${g.slug}`, label: g.name, note: `${g.readMinutes} min read` }));

export function ServiceRelated({ slug, cases, inds }: { slug: string; cases: string[]; inds: string[] }) {
  const others = services.filter((s) => s.slug !== slug).map((s) => s.slug);
  return (
    <>
      <CaseCards slugs={cases} title="Case studies that used this" />
      <LinkGrid id="x-rel-ind" title="Industries I build this for" links={ind(inds)} />
      <LinkGrid id="x-rel-gd" title="Guides" links={gds((g) => g.services.includes(slug), 4)} />
      <LinkGrid id="x-rel-svc" title="Other services" links={svc(others)} />
    </>
  );
}

export function IndustryRelated({ cases, svcs }: { cases: string[]; svcs: string[] }) {
  return (
    <>
      <CaseCards slugs={cases} title="Related case studies" />
      <LinkGrid id="x-rel-svc" title="Services for this industry" links={svc(svcs)} />
    </>
  );
}

export function LocationRelated({ cases, svcs, slug }: { cases: string[]; svcs: string[]; slug: string }) {
  const others = locations.filter((l) => l.slug !== slug && !l.parent).map((l) => ({ href: `/locations/${l.slug}`, label: l.name, note: l.short }));
  return (
    <>
      <CaseCards slugs={cases} title="Case studies" />
      <LinkGrid id="x-rel-svc" title="Services" links={svc(svcs)} />
      <LinkGrid id="x-rel-loc" title="Other countries I work with" links={others} />
    </>
  );
}

export function GuideRelated({ slug, svcs }: { slug: string; svcs: string[] }) {
  return (
    <>
      <LinkGrid id="x-rel-svc" title="Services mentioned in this guide" links={svc(svcs)} />
      <LinkGrid id="x-rel-gd" title="More guides" links={gds((g) => g.slug !== slug, 3)} />
    </>
  );
}
