# OpenHotlink — Technical Requirements

Date: 30 Dec 2026. Status: local build only, not deployed.

## What it is

OpenHotlink is a simple link-opener page for VideoNext / FileNext share links.
A user pastes a share link, the page checks the link shape, shows a clean file
card, and opens the official share page where play/download happens.

Reference the user pointed to: https://linkplay.in/videonext-filenext-downloader

## Hard limits (do not cross)

- No reverse-engineering of FileNext/VideoNext.
- No extracting undocumented/internal stream or download URLs.
- No bypassing their app, sign-in, ads, or Premium/HD paywall.
- No downloading the user's sample file.
- Official FileNext developer API (filenext.in/developers) is upload-only with
  the owner's API key. There is no official share-link resolver or stream
  endpoint, so in-page play/download cannot be built honestly today.
- No fake claims: no "download ready", no invented quality or subtitle list.

## Resolver interface (future, permitted only)

`config.js` holds `RESOLVER_URL`, empty by default.

- Empty: the card shows the official open button only.
- Set later to an official/permitted backend: the page will POST
  `{ "url": "<share link>" }` and expect JSON like
  `{ "title": "...", "size": "...", "playUrl": "...", "downloadUrl": "..." }`.
  Only fields returned by that backend are shown. Nothing is guessed.

## Pages and sections (static, GitHub Pages ready)

- `index.html` — hero with link box, file card area, how it works,
  plans, FAQ, terms/privacy/takedown.
- `styles.css` — mobile-first, one accent colour, no gradients/glows.
- `app.js` — link validation, card rendering, plan buttons.
- `config.js` — `RESOLVER_URL`, `PAYMENT_LINKS`, support email placeholder.
- `favicon.svg` — chain-link mark.

## Link validation rules

Accepted hosts: `videonext.in`, `filenext.in`, `openfile.one`
(also `www.` variants). Path must start with `/s/` followed by a code of
letters/digits/`-`/`_`. Scheme `https://` preferred; a missing scheme is
added. Anything else shows a clear Hindi+English error, no card.

Sample link given by the user for testing (30 Dec 2026):
https://videonext.in/s/5eb3c4891b07414f8c1b4f38118aea2d
Official page showed one 80.7 MB video file with a masked name.

## Subscription plans (user-fixed, exact)

| Plan | Price | Days |
| --- | --- | --- |
| Starter | ₹39 | 19 days |
| Popular | ₹49 | 29 days |
| Value | ₹79 | 45 days |

Payment buttons read `PAYMENT_LINKS` from `config.js`. Empty link means the
button shows "Payment jald aayega" and does nothing. No UPI ID or payment
link is invented.

## Copy and legal wording

- Hindi + English mix, simple words, ₹ prices.
- "Sirf wahi link kholo jise use karne ki permission hai."
- Copyright/takedown note: OpenHotlink hosts no files, lists no files;
  rights owners can ask for a link to be blocked.
- Not affiliated with FileNext, VideoNext, or TeraBox.

## Design direction (Unslop)

- Product: paste a share link, reach the official file page without confusion.
- Character: seedha, bharosemand, halka garam.
- World: phone chat where the link arrived, copy-paste on a small screen.
- Moment: a phone-shaped chat scene — message with a link, dotted route,
  file card. Built in code, no stock photo, no logo-only hero.
- Signature: dotted route line from chat bubble to file card.
- Palette: warm paper background, ink text, one deep green accent,
  marigold only inside the scene. No purple, no gradients, no glow,
  no emoji labels.

## Telegram bot (second step, code only)

`telegram-bot/` — minimal Node bot, no dependencies (built-in `fetch`).
Reads `BOT_TOKEN` from environment. `/start`, `/plans`, accepts a share
link and replies with plan info plus an official open button.
Not run, not deployed in this step.
