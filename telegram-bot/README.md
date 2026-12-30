# OpenHotlink Telegram Bot

Minimal Node bot, no dependencies. It checks VideoNext/FileNext share-link
shape and replies with plan info plus a button to the official share page.
It never downloads or stores any file.

Design language website jaisi hi hai: garam, saaf Hindi, koi shor nahi.
Telegram mein glass nahi hota, isliye wahi pehchan saaf structure se
aati hai — title line, halki divider line, saans lene ki jagah, aur
wahi button ke naam jo website par hain ("Official page par kholo",
"Plans dekho").

Plans shown by the bot: ₹39 / 19 days, ₹49 / 29 days, ₹79 / 45 days.

## BotFather steps (owner does this)

1. Telegram mein @BotFather kholo.
2. `/newbot` bhejo.
3. Bot ka naam do: `OpenHotlink`
4. Username do, jo `bot` par khatam ho, jaise `OpenHotlink_bot`
   (jo username free hoga wahi milega).
5. BotFather ek token dega. Token kisi ko mat bhejo, GitHub par mat dalo.

## BotFather profile text (copy-paste)

Bot banne ke baad @BotFather mein `/mybots` → apna bot chuno →
Edit Bot, aur ye teen cheezein waisi hi bharo jaisi website par hain:

Name (naam):
```
OpenHotlink
```

About (chhoti line, profile par dikhti hai, 120 akshar tak):
```
VideoNext/FileNext link bhejo, official page kholne ka button milega.
```

Description (bot khulte hi dikhne wala parichay):
```
Chat mein aaya VideoNext ya FileNext ka share link yahan bhejo. OpenHotlink link check karke official page kholne ka button deta hai, video wahi chalta hai ya download hota hai.

Free use mein website par 3 ads dikhenge. Premium mein koi ads nahi: ₹39/19 days, ₹49/29 days, ₹79/45 days Unlimited.

Sirf wahi link bhejo jise use karne ki permission hai.
```

Commands (`/setcommands` mein ye paste karo):
```
start - Shuruaat, link bhejo
plans - Teen plan, price aur din
help - Kaise kaam karta hai
```

Profile photo: website wala hi nishan rakho (favicon.svg ko PNG banakar
lagao), taaki website aur bot ek hi pehchan lagein.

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

- `/start` — parichay, Plans aur Help ke button ke saath
- `/plans` — teen plan, exact price aur din
- `/help` — kaise kaam karta hai, teen kadam mein
- Share link bhejo — sahi link par official page ka button milega,
  galat par saaf error aur sahi link ki misaal
