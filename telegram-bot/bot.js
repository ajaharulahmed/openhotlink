"use strict";

// OpenHotlink Telegram bot. No dependencies; needs Node 18+ (built-in fetch).
// Token comes from the environment only: BOT_TOKEN=... node bot.js
// The bot never downloads, stores, or re-hosts any file. It checks the
// link shape and points the user to the official share page.

const TOKEN = process.env.BOT_TOKEN;
if (!TOKEN) {
  console.error("BOT_TOKEN environment variable set karo, phir chalao.");
  process.exit(1);
}

const API = "https://api.telegram.org/bot" + TOKEN;
const ALLOWED_HOSTS = ["videonext.in", "filenext.in", "openfile.one"];

const PLANS_TEXT = [
  "OpenHotlink plans:",
  "Starter — ₹39, 19 days, roz 5 video",
  "Popular — ₹49, 29 days, roz 15 video",
  "Value — ₹79, 45 days, Unlimited video",
  "Website par free use mein kul 3 ads dikhenge. Premium user ko koi ads nahi dikhenge, payment chalu hone ke baad premium active hoga.",
  "Quality official page par jo available hogi, wahi milegi. HD download ka vaada nahi hai.",
  "",
  "Payment jald aayega. Plan lene ki jaankari yahi bot dega."
].join("\n");

function parseShareLink(raw) {
  if (typeof raw !== "string") return null;
  let text = raw.trim();
  if (!text) return null;
  if (!/^https?:\/\//i.test(text)) text = "https://" + text;
  let url;
  try {
    url = new URL(text);
  } catch {
    return null;
  }
  const host = url.hostname.toLowerCase().replace(/^www\./, "");
  if (!ALLOWED_HOSTS.includes(host)) return null;
  const match = url.pathname.match(/^\/s\/([A-Za-z0-9_-]+)\/?$/);
  if (!match) return null;
  return { host, code: match[1], officialUrl: "https://" + host + "/s/" + match[1] };
}

async function call(method, payload) {
  const res = await fetch(API + "/" + method, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  return res.json();
}

function send(chatId, text, extra) {
  return call("sendMessage", Object.assign({ chat_id: chatId, text }, extra || {}));
}

async function handle(message) {
  const chatId = message.chat.id;
  const text = (message.text || "").trim();

  if (text === "/start") {
    await send(chatId, [
      "Namaste, main OpenHotlink bot hoon.",
      "VideoNext ya FileNext ka share link bhejo, main official page kholne ka button dunga.",
      "Sirf wahi link bhejo jise use karne ki permission hai.",
      "",
      PLANS_TEXT
    ].join("\n"));
    return;
  }

  if (text === "/plans") {
    await send(chatId, PLANS_TEXT);
    return;
  }

  const parsed = parseShareLink(text);
  if (parsed) {
    await send(chatId, [
      "Link sahi hai (" + parsed.host + ").",
      "Play aur download official page par hoga.",
      "",
      PLANS_TEXT
    ].join("\n"), {
      reply_markup: {
        inline_keyboard: [[{ text: "Official page par kholo", url: parsed.officialUrl }]]
      }
    });
    return;
  }

  await send(chatId, "Link samajh nahi aaya. Sahi link aisa hota hai: https://videonext.in/s/xxxx ya https://filenext.in/s/xxxx\n\n/plans likhkar plan dekh sakte ho.");
}

async function main() {
  let offset = 0;
  console.log("OpenHotlink bot chal raha hai. Band karne ke liye Ctrl+C.");
  for (;;) {
    try {
      const data = await call("getUpdates", { offset, timeout: 30 });
      if (data.ok) {
        for (const update of data.result) {
          offset = update.update_id + 1;
          if (update.message) await handle(update.message);
        }
      }
    } catch (err) {
      console.error("Network error, 5 second mein dobara koshish:", err.message);
      await new Promise((r) => setTimeout(r, 5000));
    }
  }
}

main();
