/**
 * IndexNow: asks Bing, Yandex, Seznam and Naver to recrawl the public URLs.
 * Google does not use IndexNow, so this complements Search Console rather than replacing it.
 *
 *   node scripts/indexnow.mjs
 *
 * Run it after a production deploy. It reads the deployed sitemap, so it only ever
 * submits URLs that are already live.
 */
const HOST = "anselio.com";
const KEY = "c4f1a8e2b7d3469a80e5c2f6b1d9374e";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

const sitemap = await fetch(`https://${HOST}/sitemap.xml`);
if (!sitemap.ok) {
  throw new Error(`Could not read sitemap: ${sitemap.status}`);
}

const xml = await sitemap.text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) =>
  match[1].replaceAll("&amp;", "&"),
);

if (urlList.length === 0) {
  throw new Error("Sitemap contained no URLs");
}

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList }),
});

console.log(`IndexNow: ${response.status} for ${urlList.length} URLs`);
if (!response.ok) {
  console.error(await response.text());
  process.exit(1);
}
