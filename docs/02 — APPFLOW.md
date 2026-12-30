# OpenHotlink — App Flow

## Website flow

1. User lands on the page. First screen: name, one plain line explaining
   the tool, the link box, and the chat-to-file-card scene.
2. User pastes a VideoNext/FileNext link (or taps Paste, if the browser
   allows clipboard read).
3. User taps "Link kholo".
   - Link shape wrong: red-tinted error line under the box, in simple
     Hindi+English, saying what a correct link looks like. No card.
   - Link shape right: a file card appears with the link code, the host
     name, and one clear button: "Official page par kholo".
4. Tapping the button opens the official share page in a new tab.
   Play/download, sign-in, quality and Premium stay on FileNext's side.
5. If `RESOLVER_URL` is set later (official/permitted backend only), the
   card first asks that backend and shows only what it returns.

## Plans flow

1. User scrolls to Plans: ₹39 / 19 days, ₹49 / 29 days, ₹79 / 45 days.
2. Taps a plan button.
   - No payment link configured: button area shows "Payment jald aayega".
   - Payment link configured in `config.js`: opens that link.
3. No account, no login on this page in this version.

## Reading flow

How it works (3 steps) → Plans → FAQ → Terms, Privacy, Takedown in footer
sections. Every claim on the page matches what the page actually does.

## Telegram bot flow (second step)

1. User sends `/start` — bot explains itself in Hindi+English, shows plans.
2. User sends `/plans` — bot lists the three plans with exact prices/days.
3. User sends a share link — bot checks the shape.
   - Wrong shape: bot says what a correct link looks like.
   - Right shape: bot replies with plan info and an inline button
     "Official page par kholo" pointing at the official share page.
4. Bot never downloads, stores, or re-hosts any file.
