// Tells Bing (which ChatGPT search relies on), Yandex and others about every URL in the
// live sitemap. Run after a deploy that adds or changes pages: node scripts/indexnow.mjs
const KEY = "72ff5466e556cf914307cc46c9f0459e";
const SITE = process.env.SITE_URL ?? "https://alihasansheikh.com";

const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: ${res.status} for ${urlList.length} URLs`);
