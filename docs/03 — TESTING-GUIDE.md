# OpenHotlink — Testing Guide

## Quick local run

```bash
cd ~/workspace/openhotlink
python3 -m http.server 8000
# open http://localhost:8000
```

Opening `index.html` as a file also works; clipboard Paste may be blocked
by the browser on `file://`, typing/pasting manually always works.

## Link validation cases

| Input | Expected |
| --- | --- |
| `https://videonext.in/s/5eb3c4891b07414f8c1b4f38118aea2d` (user sample) | Card appears, official open button |
| `https://filenext.in/s/abc123XYZ` | Card appears |
| `videonext.in/s/abc123` (no scheme) | Card appears, https added |
| `https://openfile.one/s/abc123` | Card appears |
| `https://youtube.com/watch?v=abc` | Error, no card |
| `https://videonext.in/` (no /s/ code) | Error, no card |
| `hello` | Error, no card |
| Empty box | Error, no card |

The sample link is only shape-checked. The file behind it is never
downloaded by OpenHotlink or during testing.

## Plans check

- Three cards, exact: ₹39 / 19 days, ₹49 / 29 days, ₹79 / 45 days.
- With empty `PAYMENT_LINKS`, each button shows "Payment jald aayega"
  and does not navigate anywhere.
- After a real payment link is added to `config.js`, the button opens it.

## Code checks

```bash
node --check app.js
node --check config.js
node --check telegram-bot/bot.js
```

Validation logic test (Node, no browser):

```bash
node -e "const {parseShareLink}=require('./app.js');console.log(parseShareLink('https://videonext.in/s/5eb3c4891b07414f8c1b4f38118aea2d'));console.log(parseShareLink('hello'))"
```

`app.js` exports `parseShareLink` only under Node (`module.exports` guard);
in the browser it runs the page.

## Visual check

- Phone width (360–420px): link box and button full width, scene below,
  plans stacked, nothing cut off, no horizontal scroll.
- Desktop: hero split, scene on the right, plans in one row.
- No purple gradient, no glow, no emoji labels, one accent colour.
- Screenshot at both widths before calling design done.

## Bot check (later, needs token)

```bash
cd telegram-bot
BOT_TOKEN=<token from BotFather> node bot.js
```

Then in Telegram: `/start`, `/plans`, send the sample link, send `hello`.
Expected replies are described in 02 — APPFLOW.md.
