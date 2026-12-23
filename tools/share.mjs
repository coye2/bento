// Builds the link previews Discord, iMessage and others show for Bento links:
//   og.png            the card for bento's home page
//   og/<id>.png       one card per app
//   app/<id>/index.html  a tiny page per app with that app's preview tags; it opens the app's page in Bento
// Run after changing listings: node tools/share.mjs   (needs playwright and Chrome to draw the cards)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BASE = 'https://bento.pwr97pnmkn.workers.dev';
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const apps = Function('return ' + html.match(/const DEF=(\[[\s\S]*?\n\]);/)[1])();
const IMG = JSON.parse(html.match(/const IMG=(\{.*?\});/s)[1]);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const clip = (s, n) => (s.length > n ? s.slice(0, s.lastIndexOf(' ', n - 1)) + '…' : s);
const icon = a => IMG[a.img] || IMG.bento || '';
const bentoIcon = html.match(/rel="apple-touch-icon" href="(data:[^"]+)"/)[1];

// Pages
fs.mkdirSync(path.join(root, 'app'), { recursive: true });
for (const a of apps) {
  const title = `${a.name}: ${a.tag}`, desc = clip(a.desc || a.tag, 190), url = `${BASE}/app/${a.id}`, img = `${BASE}/og/${a.id}.png`;
  const page = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(a.name)} on Bento</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="${esc(a.c1 && a.c1 !== '#ffffff' ? a.c1 : '#7c4dff')}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Bento">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${img}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(a.name)} on Bento">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${img}">
<link rel="canonical" href="${url}">
<meta http-equiv="refresh" content="0; url=/#app/${a.id}">
</head>
<body style="font:17px system-ui,sans-serif;text-align:center;padding:40px">
<p><a href="/#app/${a.id}">Open ${esc(a.name)} on Bento</a></p>
</body>
</html>
`;
  fs.mkdirSync(path.join(root, 'app', a.id), { recursive: true });
  fs.writeFileSync(path.join(root, 'app', a.id, 'index.html'), page);
}
// Remove pages of apps that are gone
for (const d of fs.readdirSync(path.join(root, 'app'))) if (!apps.some(a => a.id === d)) fs.rmSync(path.join(root, 'app', d), { recursive: true });

// Cards
const font = `-apple-system,'SF Pro Display','DM Sans',system-ui,sans-serif`;
const light = c => { const n = parseInt(String(c).slice(1), 16); return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000 > 160; };
const appCard = a => { const dk = light(a.c1); return `<html><body style="margin:0;width:1200px;height:630px;overflow:hidden;font-family:${font};
  background:radial-gradient(120% 140% at 0% 0%,${a.c1} 0%,${a.c2} 70%);display:flex;align-items:center">
  <div style="position:absolute;inset:0;background:${dk ? 'none' : 'linear-gradient(90deg,rgba(0,0,0,0),rgba(0,0,0,.35))'}"></div>
  <img src="${icon(a)}" style="position:relative;width:300px;height:300px;border-radius:68px;margin-left:96px;box-shadow:0 30px 80px rgba(0,0,0,.45)">
  <div style="position:relative;margin-left:64px;width:640px;color:${dk ? '#1b1530' : '#fff'};text-shadow:${dk ? 'none' : '0 2px 18px rgba(0,0,0,.35)'}">
    <div style="font-size:30px;font-weight:600;opacity:.85;letter-spacing:.02em">${esc(a.cat)} · ${esc(a.kind === 'PWA' ? 'Web app' : 'Desktop')}</div>
    <div style="font-size:104px;font-weight:800;line-height:1.02;letter-spacing:-.02em;margin:8px 0 14px">${esc(a.name)}</div>
    <div style="font-size:40px;font-weight:500;line-height:1.2;opacity:.95">${esc(a.tag)}</div>
    <div style="display:inline-flex;align-items:center;gap:14px;margin-top:40px;padding:14px 26px 14px 14px;border-radius:999px;background:${dk ? '#1b1530' : 'rgba(255,255,255,.95)'};color:${dk ? '#fff' : '#111'};text-shadow:none;font-size:30px;font-weight:700">
      <img src="${bentoIcon}" style="width:48px;height:48px;border-radius:12px">Get it free on Bento</div>
  </div></body></html>`; };
const shown = apps.filter(a => icon(a));
const homeCard = `<html><body style="margin:0;width:1200px;height:630px;overflow:hidden;font-family:${font};
  background:radial-gradient(110% 130% at 15% 0%,#7c4dff 0%,#2a1270 55%,#0d0626 100%);color:#fff">
  <div style="position:absolute;left:84px;top:92px;display:flex;align-items:center;gap:28px">
    <img src="${bentoIcon}" style="width:132px;height:132px;border-radius:30px;box-shadow:0 20px 60px rgba(0,0,0,.4)">
    <div><div style="font-size:96px;font-weight:800;letter-spacing:-.02em;line-height:1">Bento</div>
    <div style="font-size:36px;font-weight:500;opacity:.9;margin-top:10px">The app store for web apps</div></div></div>
  <div style="position:absolute;left:84px;top:290px;font-size:32px;line-height:1.35;opacity:.85;width:1030px">
    Free apps that install from your browser. No accounts, no ads.</div>
  <div style="position:absolute;left:84px;bottom:76px;display:flex;gap:26px">
    ${shown.slice(0, 8).map(a => `<img src="${icon(a)}" style="width:112px;height:112px;border-radius:26px;box-shadow:0 14px 34px rgba(0,0,0,.4)">`).join('')}
  </div></body></html>`;

const { chromium } = await import('/opt/npm-tools/node_modules/playwright/index.mjs').catch(() => import('playwright'));
const browser = await chromium.launch({ executablePath: fs.existsSync('/usr/bin/google-chrome') ? '/usr/bin/google-chrome' : undefined });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
fs.mkdirSync(path.join(root, 'og'), { recursive: true });
const draw = async (doc, file) => { await page.setContent(doc, { waitUntil: 'load' }); await page.screenshot({ path: file, type: 'png' }); };
await draw(homeCard, path.join(root, 'og.png'));
for (const a of apps) await draw(appCard(a), path.join(root, 'og', `${a.id}.png`));
await browser.close();
console.log(`pages and cards for ${apps.length} apps, plus og.png`);
