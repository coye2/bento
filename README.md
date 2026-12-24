<p align="center"><img src="docs/icon.png" width="120" alt="Bento icon"></p>
<h1 align="center">Bento</h1>
<p align="center"><b>An App Store for coye2's apps.</b><br>Today, Apps, Search and Library tabs, product pages, and one-tap installs on iPhone.</p>
<p align="center"><a href="https://bento.pwr97pnmkn.workers.dev"><b>Open Bento</b></a></p>

---

## The apps

| App | What it is |
| --- | --- |
| **Spot+** | Music without the limits |
| **Iro** | A private drawing and colouring studio for kids |
| **PIXL** | RPG Maker games in your browser |
| **HYORYU** | A murder mystery visual novel |
| **Poptropica Islands** | The classic islands again, fan-made |
| **Mochi** | NX Infinity in the browser |
| **kinako** | A Cloudflare terminal with a real Linux shell |
| **NX Infinity** | Switch emulator for PC |
| **Takumi** | A local coding model (coming soon) |

## Using it

- **Get** on iPhone downloads that app's install profile: tap Allow, open Settings → Profile Downloaded → Install.
  Elsewhere Get opens the app; add it to your Home Screen from the browser menu.
- **Share** on any app page gives a link straight to it (`/#app/<id>`).
- **Library** lists the apps you got.
- Bento works offline once opened.

## Security

- Strict Content-Security-Policy: only Bento's own script runs (pinned by hash), no outside connections,
  no framing (`frame-ancestors 'none'`, `X-Frame-Options: DENY`), HSTS, and a locked-down Permissions-Policy.
- Listing edits are owner-only and stay on that device. Links must be `https://`, colours must be hex,
  and every field is escaped and length-limited before it is shown.
- Install profiles are served with `no-store` so you always get the current one. They are unsigned, so iOS
  shows "Not Verified"; that is expected for personal profiles.

## Editing (owner)

Open `https://bento.pwr97pnmkn.workers.dev/#edit` once on your device to turn on editing in Library.
Built-in listings live in `DEF` in `index.html`; edit them there so everyone gets the change.

After changing the `<script>` in `index.html`, run `python3 tools/csp.py` so the CSP hash matches.

Deploy from kinako: `gh-deploy coye2/bento`

## Link previews and installs
- `node tools/share.mjs` draws `og.png` and `og/<id>.png` and writes `app/<id>/index.html`, so a pasted `/app/<id>` link shows a card in Discord and opens that app in Bento. Run it after changing listings.
- `python3 tools/profiles.py` rebuilds `profiles/<id>.mobileconfig` from `icons/<id>.png` (copy the app's current apple-touch-icon there first).
- `python3 tools/csp.py` after editing the page's script.
