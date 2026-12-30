"use strict";

// Share-link shape check. This only reads the link text the user pasted;
// it never calls FileNext/VideoNext and never fetches the file.
var ALLOWED_HOSTS = ["videonext.in", "filenext.in", "openfile.one"];

function parseShareLink(raw) {
  if (typeof raw !== "string") return null;
  var text = raw.trim();
  if (!text) return null;
  if (!/^https?:\/\//i.test(text)) text = "https://" + text;

  var url;
  try {
    url = new URL(text);
  } catch (e) {
    return null;
  }

  var host = url.hostname.toLowerCase().replace(/^www\./, "");
  if (ALLOWED_HOSTS.indexOf(host) === -1) return null;

  var match = url.pathname.match(/^\/s\/([A-Za-z0-9_-]+)\/?$/);
  if (!match) return null;

  return {
    host: host,
    code: match[1],
    officialUrl: "https://" + host + "/s/" + match[1]
  };
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { parseShareLink: parseShareLink };
}

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", function () {
    var config = window.OPENHOTLINK_CONFIG || {};
    var input = document.getElementById("link-input");
    var openBtn = document.getElementById("open-btn");
    var pasteBtn = document.getElementById("paste-btn");
    var errorBox = document.getElementById("link-error");
    var card = document.getElementById("file-card");
    var processing = document.getElementById("processing");
    var continueBtn = document.getElementById("processing-continue");

    // Adsterra: free user ko kul 3 ads — processing, preplay, invideo.
    // Script sirf tab load hota hai jab config.js mein us slot ka
    // code/scriptSrc bhara ho. Khaali hai to slot hidden rehta hai.
    // Purane naam backward compatible hain: top -> processing,
    // lower -> invideo (sirf tab, jab naya slot khaali ho).
    // Ads ek ke baad ek load hote hain taaki atOptions takrayein nahi.
    var adsterra = config.ADSTERRA || {};
    var adAliases = { processing: "top", invideo: "lower" };
    var adLoaded = {};
    var adQueue = [];
    var adLoading = false;

    function adSlotConfig(name) {
      var slot = adsterra[name] || {};
      if (slot.code || slot.scriptSrc) return slot;
      var alias = adAliases[name] ? (adsterra[adAliases[name]] || {}) : {};
      return (alias.code || alias.scriptSrc) ? alias : slot;
    }

    function adConfigured(name) {
      var slot = adSlotConfig(name);
      return !!(slot.code || slot.scriptSrc);
    }

    function loadAd(name) {
      if (adLoaded[name] || !adConfigured(name)) return;
      adLoaded[name] = true;
      adQueue.push(name);
      loadNextAd();
    }

    function loadNextAd() {
      if (adLoading) return;
      var name = adQueue.shift();
      if (!name) return;
      adLoading = true;
      var slotConfig = adSlotConfig(name);
      var body = document.querySelector('[data-ad-slot="' + name + '"]');
      function done() { adLoading = false; loadNextAd(); }
      if (!body) { done(); return; }
      body.parentElement.hidden = false;

      if (slotConfig.code) {
        var inline = document.createElement("script");
        inline.textContent = slotConfig.code;
        body.appendChild(inline);
      }
      if (slotConfig.scriptSrc) {
        var src = String(slotConfig.scriptSrc).trim();
        if (src.indexOf("//") === 0) src = "https:" + src;
        if (!/^https:\/\//i.test(src)) { done(); return; }
        var script = document.createElement("script");
        script.src = src;
        script.async = true;
        script.onload = done;
        script.onerror = done;
        body.appendChild(script);
      } else {
        done();
      }
    }

    // Processing state: link check hote samay pehla ad (agar configured
    // hai). "Aage badho" button hamesha dikhta hai — user kabhi atka
    // nahi rehta, koi zabardasti countdown nahi hai.
    var pendingRun = null;

    function cancelPending() {
      if (pendingRun && pendingRun.timer) clearTimeout(pendingRun.timer);
      pendingRun = null;
      processing.hidden = true;
    }

    function showError(message) {
      cancelPending();
      errorBox.textContent = message;
      errorBox.hidden = false;
      card.hidden = true;
    }

    function renderCard(parsed, resolved) {
      errorBox.hidden = true;
      document.getElementById("card-host").textContent = parsed.host;
      document.getElementById("card-code").textContent = parsed.code;
      document.getElementById("card-official").href = parsed.officialUrl;

      var titleEl = document.getElementById("card-title");
      var sizeEl = document.getElementById("card-size");
      var playEl = document.getElementById("card-play");
      var downloadEl = document.getElementById("card-download");

      // Title/size/play/download appear only if a permitted resolver
      // backend returned them. Nothing is guessed or invented here.
      titleEl.textContent = resolved && resolved.title ? resolved.title : "Share link mil gaya";
      sizeEl.textContent = resolved && resolved.size ? resolved.size : "";
      sizeEl.hidden = !(resolved && resolved.size);

      if (resolved && resolved.playUrl) {
        playEl.href = resolved.playUrl;
        playEl.hidden = false;
      } else {
        playEl.hidden = true;
      }
      if (resolved && resolved.downloadUrl) {
        downloadEl.href = resolved.downloadUrl;
        downloadEl.hidden = false;
      } else {
        downloadEl.hidden = true;
      }

      processing.hidden = true;
      card.hidden = false;
      // Ad 2 (preplay, button ke upar) aur ad 3 (invideo, card ke
      // saath). Video official page par chalta hai, isliye teesra ad
      // unke player ke andar nahi, card ke saath dikhta hai.
      loadAd("preplay");
      loadAd("invideo");
      card.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    function handleOpen() {
      var parsed = parseShareLink(input.value);
      if (!parsed) {
        showError("Link sahi nahi lag raha. Sahi link aisa hota hai: https://videonext.in/s/xxxx ya https://filenext.in/s/xxxx");
        return;
      }
      cancelPending();
      errorBox.hidden = true;
      card.hidden = true;

      // Ad 1 of 3: processing ke samay. Ad configured nahi hai to
      // processing bas ek pal dikhta hai, user rukta nahi.
      var run = { parsed: parsed, resolved: null, resolverDone: !config.RESOLVER_URL, proceed: false, timer: null };
      pendingRun = run;
      processing.hidden = false;
      loadAd("processing");
      processing.scrollIntoView({ behavior: "smooth", block: "nearest" });

      function maybeRender() {
        if (pendingRun !== run || !run.proceed || !run.resolverDone) return;
        if (run.timer) clearTimeout(run.timer);
        pendingRun = null;
        renderCard(run.parsed, run.resolved);
      }
      run.maybeRender = maybeRender;

      // Auto aage badho: ad hai to thoda samay do, nahi hai to turant
      // jaisa. "Aage badho" dabane par isse pehle bhi badh sakte ho.
      run.timer = setTimeout(function () {
        run.proceed = true;
        maybeRender();
      }, adConfigured("processing") ? 3500 : 700);

      if (config.RESOLVER_URL) {
        fetch(config.RESOLVER_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: parsed.officialUrl })
        })
          .then(function (res) { return res.ok ? res.json() : null; })
          .then(function (data) { run.resolved = data; })
          .catch(function () { run.resolved = null; })
          .finally(function () {
            run.resolverDone = true;
            maybeRender();
          });
      }
    }

    continueBtn.addEventListener("click", function () {
      if (!pendingRun) return;
      pendingRun.proceed = true;
      pendingRun.maybeRender();
    });

    openBtn.addEventListener("click", handleOpen);
    input.addEventListener("keydown", function (event) {
      if (event.key === "Enter") handleOpen();
    });

    if (navigator.clipboard && navigator.clipboard.readText) {
      pasteBtn.hidden = false;
      pasteBtn.addEventListener("click", function () {
        navigator.clipboard.readText().then(function (text) {
          if (text) {
            input.value = text.trim();
            handleOpen();
          }
        }).catch(function () {
          input.focus();
        });
      });
    }

    // Plan buttons: real link from config, or an honest waiting state.
    var paymentLinks = config.PAYMENT_LINKS || {};
    document.querySelectorAll("[data-plan]").forEach(function (button) {
      var link = paymentLinks[button.getAttribute("data-plan")];
      if (link) {
        button.addEventListener("click", function () {
          window.open(link, "_blank", "noopener");
        });
      } else {
        button.addEventListener("click", function () {
          var note = button.parentElement.querySelector(".plan-note");
          if (note) note.hidden = false;
        });
      }
    });

    // Support email config se aata hai. Khaali hai to page par
    // "jald aayega" wala sachcha text rehta hai, nakli email nahi.
    if (config.SUPPORT_EMAIL) {
      document.querySelectorAll(".js-support-email").forEach(function (slot) {
        var link = document.createElement("a");
        link.href = "mailto:" + config.SUPPORT_EMAIL;
        link.textContent = config.SUPPORT_EMAIL;
        slot.textContent = "";
        slot.appendChild(link);
      });
    }
  });
}
