// OpenHotlink settings. Edit this file only; no other file needs changes
// when payment links or an official resolver arrive.
window.OPENHOTLINK_CONFIG = {
  // Official/permitted resolver backend. Empty = official page open only.
  // When set, the page POSTs { url } and shows only returned fields:
  // { title, size, playUrl, downloadUrl }
  RESOLVER_URL: "",

  // Real payment links per plan. Empty = button shows "Payment jald aayega".
  // Never put a fake UPI ID or a guessed link here.
  PAYMENT_LINKS: {
    starter: "", // ₹39, 19 days
    popular: "", // ₹49, 29 days
    value: ""    // ₹79, 45 days
  },

  // Premium daily video limit per plan. null = Unlimited.
  // Premium user ko koi ads nahi dikhenge (payment/login chalu
  // hone ke baad active hoga). Quality ka koi HD vaada nahi hai:
  // official page par jo quality available hogi, wahi milegi.
  PLAN_LIMITS: {
    starter: 5,    // ₹39, 19 days — 5 video/day
    popular: 15,   // ₹49, 29 days — 15 video/day
    value: null    // ₹79, 45 days — Unlimited
  },

  // Adsterra ads — free user ko kul 3 ads, is order mein:
  //   1) processing : link daalte hi, link check hote samay
  //   2) preplay    : check ke baad, play/official button se pehle
  //   3) invideo    : video card ke saath wala ad. Video official
  //      page par chalta hai, isliye ye ad unke player ke andar
  //      nahi, card ke saath dikhta hai.
  // Teeno khaali hain to page par koi ad jagah nahi dikhegi aur
  // user bina ruke aage badhega.
  // Adsterra dashboard se banner ka code lo. Us code mein aam taur par
  // do hisse hote hain:
  //   1) atOptions wala chhota code  -> "code" mein paste karo
  //      (sirf script ke andar wala hissa, <script> tag nahi)
  //   2) invoke.js wale script ka src -> "scriptSrc" mein paste karo
  //      (jaise https://www.highperformanceformat.com/xxxx/invoke.js)
  // Paste the real Adsterra banner code here only. Never guess a
  // publisher ID or copy another site's ad code.
  // Note: subscription par ads band (ad-free) abhi active nahi hai,
  // kyunki payment/login chalu nahi hai. Woh baad mein lagega.
  ADSTERRA: {
    processing: { // 1) link check / processing ke samay, Banner 300x250
      code: "atOptions={'key':'7d9cca30b56e096cece9b24b97e48761','format':'iframe','height':250,'width':300,'params':{}};",
      scriptSrc: "https://bauval.org/22/7d9cca30b56e096cece9b24b97e48761"
    },
    preplay: {    // 2) play se pehle, Banner 320x50
      code: "atOptions={'key':'35d32511addf58032ba891cccbbe4ab8','format':'iframe','height':50,'width':320,'params':{}};",
      scriptSrc: "https://bauval.org/22/35d32511addf58032ba891cccbbe4ab8"
    },
    invideo: {    // 3) video card ke saath, Banner 468x60
      code: "atOptions={'key':'d358e99503f692add4b6b6d10de72ca6','format':'iframe','height':60,'width':468,'params':{}};",
      scriptSrc: "https://bauval.org/22/d358e99503f692add4b6b6d10de72ca6"
    },
    // Purane naam (backward compatible): agar processing khaali hai
    // aur top bhara hai to top wala code processing mein chalega;
    // invideo khaali hai aur lower bhara hai to lower wala code
    // invideo mein chalega. Isse kul ads 3 se zyada nahi honge.
    top: {
      code: "",
      scriptSrc: ""
    },
    lower: {
      code: "",
      scriptSrc: ""
    }
  },

  // Shown in the takedown/contact section once the owner sets it.
  SUPPORT_EMAIL: ""
};
