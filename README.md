# OpenHotlink

VideoNext / FileNext share-link opener page. Paste a share link, the page
checks its shape and opens the official share page for play/download.
OpenHotlink hosts no files and is not affiliated with FileNext or VideoNext.

Plans: ₹39 / 19 days, ₹49 / 29 days, ₹79 / 45 days.

## Files

- `index.html`, `styles.css`, `app.js`, `config.js`, `favicon.svg` — static
  site, GitHub Pages ready (deploy from repo root).
- `docs/` — planning docs: technical requirements, app flow, testing
  guide, implementation plan.
- `telegram-bot/` — minimal Node bot (second step), see its README.

## Settings

Edit `config.js` only:

- `PAYMENT_LINKS` — real payment link per plan; empty shows
  "Payment jald aayega".
- `RESOLVER_URL` — official/permitted resolver backend only; empty means
  official-page open only.
- `SUPPORT_EMAIL` — shown in the takedown section.

## Local check

```bash
python3 -m http.server 8000
# http://localhost:8000
```
