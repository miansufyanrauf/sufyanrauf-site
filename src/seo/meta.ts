import type { Metadata } from "next";
import { site } from "@/content";

export const OG_DEFAULT = { url: "/og/home-bw.jpg", width: 1200, height: 630, alt: "Mian Sufyan Rauf, lead generation and GoHighLevel CRM specialist" };

// Absolute titles everywhere (the layout template is not used), a self-referencing canonical and OG/Twitter tags.
export function pageMeta(path: string, title: string, description: string, opts: { type?: "website" | "article" | "profile"; image?: typeof OG_DEFAULT; published?: string; modified?: string } = {}): Metadata {
  const image = opts.image ?? OG_DEFAULT;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: opts.type ?? "website",
      url: `${site.url}${path === "/" ? "" : path}`,
      siteName: site.fullName,
      title,
      description,
      images: [image],
      locale: "en",
      ...(opts.type === "article" && opts.modified ? { modifiedTime: opts.modified, publishedTime: opts.published ?? opts.modified, authors: [`${site.url}/about`] } : {}),
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}
