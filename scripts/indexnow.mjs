// Tell Bing, Yandex and other IndexNow engines which URLs are new or changed.
// Run after a production deploy: node scripts/indexnow.mjs        (only URLs whose lastmod changed)
//                                 node scripts/indexnow.mjs --all  (every URL in the sitemap)
import fs from "node:fs";

const HOST = "sufyanrauf.com";
const KEY = "04bd1d7c79babab7b38e1064675350b2";
const SENT = new URL("./indexnow-sent.json", import.meta.url);

const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
const now = Object.fromEntries([...xml.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)].map((m) => [m[1], m[2]]));
const before = fs.existsSync(SENT) ? JSON.parse(fs.readFileSync(SENT, "utf8")) : {};
const urls = Object.keys(now).filter((u) => process.argv.includes("--all") || before[u] !== now[u]);
if (!urls.length) {
  console.log("Nothing changed since the last ping.");
  process.exit(0);
}
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} for ${urls.length} URL(s)`);
if (res.ok) fs.writeFileSync(SENT, JSON.stringify(now, null, 2) + "\n");
else process.exit(1);
