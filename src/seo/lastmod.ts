// When each page's content last changed. Bump the date for a path when you edit it;
// the sitemap and the IndexNow ping both read from here.
export const SITE_LAUNCH = "2026-12-10";
export const lastmod: Record<string, string> = {
  "/hire-gohighlevel-expert": "2026-12-22",
  "/guides": "2026-12-22",
  "/guides/missed-call-text-back-message-examples": "2026-12-22",
  "/guides/gohighlevel-missed-call-text-back-setup": "2026-12-22",
  "/guides/is-gohighlevel-worth-it": "2026-12-22",
  "/guides/how-to-get-more-google-reviews": "2026-12-22",
  "/guides/a2p-10dlc-registration": "2026-12-22",
  "/tools/missed-call-calculator": "2026-12-21",
  "/guides/missed-call-text-back-vs-answering-service": "2026-12-21",
  "/guides/is-google-ads-worth-it-for-small-business": "2026-12-21",
  "/guides/crm-for-small-service-business": "2026-12-21",
  "/guides/meta-lead-form-vs-landing-page": "2026-12-21",
  "/guides/ai-chatbot-for-small-business-website": "2026-12-21",
};
export const modified = (path: string) => lastmod[path] ?? SITE_LAUNCH;
