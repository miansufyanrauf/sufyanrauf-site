import type { MetadataRoute } from "next";
import { site } from "@/content";
import { allPaths } from "@/seo/routes";
import { modified } from "@/seo/lastmod";

export default function sitemap(): MetadataRoute.Sitemap {
  return allPaths().map((path) => ({
    url: `${site.url}${path === "/" ? "" : path}`,
    lastModified: modified(path),
    changeFrequency: path === "/" || path.startsWith("/guides") ? "monthly" : "yearly",
    priority: path === "/" ? 1 : path.split("/").length === 2 ? 0.8 : 0.6,
  }));
}
