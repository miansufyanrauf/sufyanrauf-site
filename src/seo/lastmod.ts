// When each page's content last changed. Bump the date for a path when you edit it;
// the sitemap and the IndexNow ping both read from here.
export const SITE_LAUNCH = "2026-12-10";
export const lastmod: Record<string, string> = {};
export const modified = (path: string) => lastmod[path] ?? SITE_LAUNCH;
