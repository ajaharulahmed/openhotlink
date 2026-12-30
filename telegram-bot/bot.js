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

// Same brand voice as the website: warm, plain Hindi, no shouting.
// Telegram has no glass, so the design language is carried by clean
// structure — a title line, a quiet divider, room to breathe.
const DIVIDER = "————————————";

const PLANS_TEXT = [
  "<b>OpenHotlink plans</b>",
  DIVIDER,
  "<b>Starter</b> — ₹39 · 19 days · roz 5 video",
  "<b>Popular</b> — ₹49 · 29 days · roz 15 video",
  "<b>Value</b> — ₹79 · 45 days · Unlimited video",
  DIVIDER,
  "Website par free use mein kul 3 ads dikhenge. Premium user ko koi ads nahi dikhenge, payment chalu hone ke baad premium active hoga.",
  "Quality official page par jo available hogi, wahi milegi. HD download ka vaada nahi hai.",
  "",
  "Payment jald aayega. Plan lene ki jaankari yahi bot dega."
].join("\n");

const WELCOME_TEXT = [
  "<b>Namaste, main OpenHotlink bot hoon.</b>",
  DIVIDER,
  "Chat mein aaya VideoNext ya FileNext ka share link yahan bhejo. Main link check karke official page kholne ka button dunga, video wahi chalega ya download hoga.",
  "",
  "Sirf wahi link bhejo jise use karne ki permission hai.",
  "",
  "Link bhejo, ya /plans likhkar plan dekho."
].join("\n");

const HELP_TEXT = [
  "<b>Kaise kaam karta hai</b>",
  DIVIDER,
  "1. Telegram ya WhatsApp mein aaya link copy karo.",
  "2. Woh link yahan bhejo.",
  "3. Button dabate hi official share page khulega.",
  "",
  "Chalne wale link: videonext.in, filenext.in, openfile.one — jo /s/ se shuru hote hain.",
  "",
  "/plans — teen plan, price aur din"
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
  return call("sendMessage", Object.assign(
    { chat_id: chatId, text, parse_mode: "HTML", disable_web_page_preview: true },
    extra || {}
  ));
}

const PLANS_BUTTON = { text: "Plans dekho", callback_data: "plans" };
const HELP_BUTTON = { text: "Kaise kaam karta hai", callback_data: "help" };

async function handle(message) {
  const chatId = message.chat.id;
  const text = (message.text || "").trim();

  if (text === "/start") {
    await send(chatId, WELCOME_TEXT, {
      reply_markup: { inline_keyboard: [[PLANS_BUTTON, HELP_BUTTON]] }
    });
    return;
  }

  if (text === "/plans") {
    await send(chatId, PLANS_TEXT);
    return;
  }

  if (text === "/help") {
    await send(chatId, HELP_TEXT, {
      reply_markup: { inline_keyboard: [[PLANS_BUTTON]] }
    });
    return;
  }

  const parsed = parseShareLink(text);
  if (parsed) {
    await send(chatId, [
      "<b>Link sahi hai</b> · " + parsed.host,
      DIVIDER,
      "Play aur download official page par hoga. Wahan sign-in ya Premium FileNext ke niyam se lag sakta hai."
    ].join("\n"), {
      reply_markup: {
        inline_keyboard: [
          [{ text: "Official page par kholo", url: parsed.officialUrl }],
          [PLANS_BUTTON]
        ]
      }
    });
    return;
  }

  await send(chatId, [
    "<b>Link samajh nahi aaya.</b>",
    DIVIDER,
    "Sahi link aisa hota hai:",
    "https://videonext.in/s/xxxx",
    "https://filenext.in/s/xxxx"
  ].join("\n"), {
    reply_markup: { inline_keyboard: [[HELP_BUTTON, PLANS_BUTTON]] }
  });
}

async function handleCallback(query) {
  const chatId = query.message && query.message.chat.id;
  await call("answerCallbackQuery", { callback_query_id: query.id });
  if (!chatId) return;
  if (query.data === "plans") await send(chatId, PLANS_TEXT);
  if (query.data === "help") {
    await send(chatId, HELP_TEXT, {
      reply_markup: { inline_keyboard: [[PLANS_BUTTON]] }
    });
  }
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
          if (update.callback_query) await handleCallback(update.callback_query);
        }
      }
    } catch (err) {
      console.error("Network error, 5 second mein dobara koshish:", err.message);
      await new Promise((r) => setTimeout(r, 5000));
    }
  }
}

main();
