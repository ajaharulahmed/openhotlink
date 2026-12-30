# OpenHotlink Telegram Bot

Minimal Node bot, no dependencies. It checks VideoNext/FileNext share-link
shape and replies with plan info plus a button to the official share page.
It never downloads or stores any file.

Plans shown by the bot: ₹39 / 19 days, ₹49 / 29 days, ₹79 / 45 days.

## BotFather steps (owner does this)

1. Telegram mein @BotFather kholo.
2. `/newbot` bhejo.
3. Bot ka naam do, jaise `OpenHotlink`.
4. Username do, jo `bot` par khatam ho, jaise `OpenHotlink_bot`
   (jo username free hoga wahi milega).
5. BotFather ek token dega. Token kisi ko mat bhejo, GitHub par mat dalo.

## Run

Node 18 ya usse naya chahiye.

```bash
cd telegram-bot
BOT_TOKEN=<BotFather wala token> node bot.js
```

Bot tab tak chalega jab tak ye process chalta rahe. Hamesha online rakhne
ke liye ise kisi chhote server/host par chalana hoga; token wahan bhi
environment variable mein hi rakho, code mein kabhi nahi.

## Commands

- `/start` — parichay aur plans
- `/plans` — teen plan, exact price aur din
- Share link bhejo — sahi link par official page ka button milega,
  galat par saaf error
