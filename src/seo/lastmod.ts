// When each page's content last changed. Bump the date for a path when you edit it;
// the sitemap and the IndexNow ping both read from here.
export const SITE_LAUNCH = "2026-12-10";
export const lastmod: Record<string, string> = {
  "/guides": "2026-12-21",
  "/tools/missed-call-calculator": "2026-12-21",
  "/guides/missed-call-text-back-vs-answering-service": "2026-12-21",
  "/guides/is-google-ads-worth-it-for-small-business": "2026-12-21",
  "/guides/crm-for-small-service-business": "2026-12-21",
  "/guides/meta-lead-form-vs-landing-page": "2026-12-21",
  "/guides/ai-chatbot-for-small-business-website": "2026-12-21",
};
export const modified = (path: string) => lastmod[path] ?? SITE_LAUNCH;
