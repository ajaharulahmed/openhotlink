# OpenHotlink — Implementation Plan

Order fixed by the user: website on GitHub first, Telegram bot after.
This step builds everything locally. Nothing is deployed yet.

## Step 1 — Planning docs (done first)

Four docs in `docs/`: technical requirements, app flow, testing guide,
this plan. Build follows them; changes go in the docs first.

## Step 2 — Static website

- `config.js` — `RESOLVER_URL` (empty), `PAYMENT_LINKS` (empty),
  support contact placeholder.
- `index.html` — hero + link box + scene, file card area, how it works,
  plans (₹39/19d, ₹49/29d, ₹79/45d), FAQ, terms/privacy/takedown.
- `styles.css` — mobile-first, warm paper, ink, deep green accent.
- `app.js` — `parseShareLink` validation, card render, plan buttons,
  optional resolver call only when `RESOLVER_URL` is set.
- `favicon.svg` — chain-link mark.

Verify: node --check, validation cases from the testing guide,
local serve + screenshots at phone and desktop width.

## Step 3 — GitHub deploy (next, needs user's go-ahead)

1. Create repo `openhotlink` on the user's GitHub account.
2. Push `index.html`, `styles.css`, `app.js`, `config.js`, `favicon.svg`
   (docs and telegram-bot can go in the same repo or stay local).
3. Repo Settings → Pages → deploy from `main` branch, root folder.
4. Site live at `https://<username>.github.io/openhotlink/`.
5. Custom domain later only if the user buys one.

## Step 4 — Payment links (needs user's payment method)

User gives real payment links (for example Razorpay/UPI links he creates).
Paste them into `config.js` `PAYMENT_LINKS` per plan. Until then buttons
honestly show "Payment jald aayega".

## Step 5 — Telegram bot (after website)

1. User creates the bot with @BotFather and keeps the token private.
2. `telegram-bot/bot.js` already written; run it on any small host with
   `BOT_TOKEN` in the environment. Token is never committed to GitHub.
3. Test `/start`, `/plans`, a valid link, an invalid message.

## Step 6 — Resolver (only if an official route appears)

If FileNext ever offers an official share-resolver/stream API, or the user
gets written permission for a backend, set `RESOLVER_URL` in `config.js`.
UI already knows how to show returned title/size/play/download fields.
No undocumented endpoints, no paywall bypass, ever.
