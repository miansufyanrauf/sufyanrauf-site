import type { MetadataRoute } from "next";
import { site } from "@/content";

// /leads is not listed: it is private (login + noindex header), and naming it here would only advertise it.
// Search engines and AI search/answer crawlers are all welcome. Named explicitly so no default blocks them.
const bots = ["Googlebot", "Bingbot", "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "PerplexityBot", "Google-Extended", "Applebot-Extended"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [...bots.map((userAgent) => ({ userAgent, allow: "/", disallow: ["/api/"] })), { userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
