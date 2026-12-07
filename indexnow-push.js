'use strict';

const fs = require('fs');
const path = require('path');

const HOST = '2027jichangtj.vip';
const KEY = '3033186150d4e3c3a4af4013e80818f3';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_PATH = path.join(__dirname, 'public', 'sitemap.xml');

async function main() {
  if (!fs.existsSync(SITEMAP_PATH)) {
    console.error(`[IndexNow] sitemap.xml not found at ${SITEMAP_PATH}`);
    process.exit(1);
  }

  const xml = fs.readFileSync(SITEMAP_PATH, 'utf8');
  const urlList = [];
  const regex = /<loc>(.*?)<\/loc>/g;
  let match;
  while ((match = regex.exec(xml)) !== null) {
    const u = match[1].trim();
    if (u && !u.includes('/go/') && !u.includes('/go.html')) {
      urlList.push(u);
    }
  }

  if (!urlList.length) {
    console.warn('[IndexNow] No URLs found in sitemap.xml');
    return;
  }

  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList: urlList
  };

  console.log(`[IndexNow] Submitting ${urlList.length} URLs for ${HOST}...`);
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload)
  });

  const text = await res.text();
  console.log(`[IndexNow] HTTP ${res.status} ${res.statusText}`);
  if (text) console.log(`[IndexNow] Response: ${text}`);

  if (res.status !== 200 && res.status !== 202) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error('[IndexNow] Error:', err);
  process.exit(1);
});
