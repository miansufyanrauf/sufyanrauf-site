import type { MetadataRoute } from "next";
import { site } from "@/content";

// Search engines and AI search/answer crawlers are all welcome. Named explicitly so no default blocks them.
const bots = ["Googlebot", "Bingbot", "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "PerplexityBot", "Google-Extended", "Applebot-Extended"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [...bots.map((userAgent) => ({ userAgent, allow: "/", disallow: ["/api/", "/leads"] })), { userAgent: "*", allow: "/", disallow: ["/api/", "/leads"] }],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
