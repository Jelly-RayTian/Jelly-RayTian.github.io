// Refreshes src/content/data/bilibili.json from Bilibili's public, no-login endpoints
// (read-only GET requests, no cookies).
//   - followers, likes: /x/web-interface/card
//   - videos:           /x/space/navnum (the "video" count on the profile)
// Total plays need a logged-in session, so they are not fetched here and stay as the
// hand-entered snapshot in content.json.
//
// The file is rewritten only when a number changes or the date changes, so a scheduled
// run commits at most once a day when nothing moves. Any failure (blocked request,
// unexpected response) keeps the previous file and exits 0, so the site still builds.
//
// Usage: node scripts/update-bilibili.mjs   (writes changed=true|false to $GITHUB_OUTPUT)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const file = path.join(root, 'src/content/data/bilibili.json');
const MID = '597194489';
const HEADERS = {
  'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36',
  Referer: `https://space.bilibili.com/${MID}`,
  Accept: 'application/json',
};

function output(changed) {
  if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `changed=${changed}\n`);
}

async function get(url) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url, { headers: HEADERS });
      if (res.ok) {
        const body = await res.json();
        if (body.code === 0 && body.data) return body.data;
        throw new Error(`code ${body.code}: ${body.message}`);
      }
      throw new Error(`HTTP ${res.status}`);
    } catch (e) {
      if (attempt === 2) throw e;
      await new Promise((r) => setTimeout(r, 2000 * 2 ** attempt));
    }
  }
}

const count = (v) => (Number.isInteger(v) && v >= 0 ? v : null);

const old = JSON.parse(fs.readFileSync(file, 'utf8'));
try {
  const [card, nav] = await Promise.all([
    get(`https://api.bilibili.com/x/web-interface/card?mid=${MID}&photo=false`),
    get(`https://api.bilibili.com/x/space/navnum?mid=${MID}`),
  ]);
  const next = {
    followers: count(card.follower ?? card.card?.fans),
    likes: count(card.like_num),
    videos: count(nav.video),
  };
  const missing = Object.entries(next).filter(([, v]) => v === null).map(([k]) => k);
  if (missing.length) throw new Error(`missing ${missing.join(', ')}`);

  const date = new Date().toISOString().slice(0, 10);
  const same = ['followers', 'likes', 'videos'].every((k) => old[k] === next[k]) && old.date === date;
  if (same) {
    console.log('bilibili: unchanged', next);
    output(false);
  } else {
    fs.writeFileSync(file, JSON.stringify({ date, ...next }, null, 2) + '\n');
    console.log('bilibili: updated', { date, ...next });
    output(true);
  }
} catch (e) {
  console.warn(`bilibili: keeping ${old.date} data (${e.message})`);
  output(false);
}
