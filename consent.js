/*
 * Velora Home - cookie consent.
 * Marketing / measurement pixels (Meta, TikTok) must be started through
 * VeloraConsent.whenGranted(fn): fn runs only after the visitor clicked "Accept".
 * Choice is stored in localStorage ("velora_consent_v1" = granted | denied).
 */
(function () {
  "use strict";

  var KEY = "velora_consent_v1";
  var PIXEL_COOKIES = ["_fbp", "_fbc", "_ttp", "ttclid", "_tt_enable_cookie", "_tt_sessionId"];

  var TEXTS = {
    it: {
      title: "Cookie e privacy",
      body: "Usiamo archiviazione locale essenziale per far funzionare il negozio e, con il tuo consenso, cookie di pubblicit\u00e0 e misurazione (Meta e TikTok).",
      accept: "Accetta",
      reject: "Rifiuta",
      more: "Informativa sulla privacy",
      slug: "informativa-sulla-privacy"
    },
    en: {
      title: "Cookies and privacy",
      body: "We use essential storage to run the store and, with your consent, advertising and measurement cookies (Meta and TikTok).",
      accept: "Accept",
      reject: "Reject",
      more: "Privacy policy",
      slug: "privacy-policy"
    },
    es: {
      title: "Cookies y privacidad",
      body: "Usamos almacenamiento esencial para el funcionamiento de la tienda y, con tu consentimiento, cookies de publicidad y medici\u00f3n (Meta y TikTok).",
      accept: "Aceptar",
      reject: "Rechazar",
      more: "Pol\u00edtica de privacidad",
      slug: "politica-de-privacidad"
    },
    pt: {
      title: "Cookies e privacidade",
      body: "Utilizamos armazenamento essencial para o funcionamento da loja e, com o seu consentimento, cookies de publicidade e medi\u00e7\u00e3o (Meta e TikTok).",
      accept: "Aceitar",
      reject: "Recusar",
      more: "Pol\u00edtica de privacidade",
      slug: "politica-de-privacidade"
    }
  };

  var queue = [];
  var banner = null;

  function read() {
    try {
      var v = window.localStorage.getItem(KEY);
      return v === "granted" || v === "denied" ? v : null;
    } catch (e) {
      return null;
    }
  }

  function write(v) {
    try { window.localStorage.setItem(KEY, v); } catch (e) { /* storage blocked */ }
  }

  function locale() {
    var m = window.location.pathname.match(/\/(it|en|es|pt)\//);
    if (m) return m[1];
    var l = (document.documentElement.lang || "").slice(0, 2).toLowerCase();
    return TEXTS[l] ? l : "en";
  }

  function run(fn) {
    try { fn(); } catch (e) { if (window.console) console.error(e); }
  }

  function clearPixelCookies() {
    var host = window.location.hostname;
    var parts = host.split(".");
    var domains = [host, "." + host];
    if (parts.length > 2) domains.push("." + parts.slice(-2).join("."));
    PIXEL_COOKIES.forEach(function (name) {
      domains.forEach(function (d) {
        document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=" + d;
      });
      document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
    });
  }

  function hide() {
    if (banner && banner.parentNode) banner.parentNode.removeChild(banner);
    banner = null;
  }

  function choose(value) {
    var previous = read();
    write(value);
    hide();
    if (value === "granted") {
      var pending = queue.splice(0);
      pending.forEach(run);
    } else if (previous === "granted") {
      // Pixels were already running in this page: stop them and drop their cookies.
      clearPixelCookies();
      window.location.reload();
    }
  }

  function injectStyle() {
    if (document.getElementById("velora-consent-style")) return;
    var css =
      "#velora-consent{position:fixed;left:16px;right:16px;bottom:16px;z-index:2147483000;max-width:560px;margin:0 auto;" +
      "background:#fff;color:#1a1a1a;border:1px solid rgba(0,0,0,.12);border-radius:12px;box-shadow:0 8px 32px rgba(0,0,0,.18);" +
      "padding:18px 18px 16px;font:14px/1.5 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif}" +
      "#velora-consent strong{display:block;font-size:15px;margin:0 0 4px}" +
      "#velora-consent p{margin:0 0 12px}" +
      "#velora-consent a{color:inherit;text-decoration:underline}" +
      "#velora-consent .vc-actions{display:flex;gap:10px;margin-top:6px}" +
      "#velora-consent button{flex:1 1 0;min-height:44px;border-radius:8px;border:1.5px solid #1a1a1a;font:inherit;font-weight:600;cursor:pointer}" +
      "#velora-consent .vc-accept{background:#1a1a1a;color:#fff}" +
      "#velora-consent .vc-reject{background:#fff;color:#1a1a1a}" +
      "#velora-consent button:focus-visible{outline:3px solid #2563eb;outline-offset:2px}";
    var style = document.createElement("style");
    style.id = "velora-consent-style";
    style.appendChild(document.createTextNode(css));
    document.head.appendChild(style);
  }

  function show() {
    if (banner) return;
    var t = TEXTS[locale()];
    injectStyle();

    banner = document.createElement("div");
    banner.id = "velora-consent";
    banner.setAttribute("role", "dialog");
    banner.setAttribute("aria-live", "polite");
    banner.setAttribute("aria-label", t.title);

    var title = document.createElement("strong");
    title.textContent = t.title;

    var p = document.createElement("p");
    p.appendChild(document.createTextNode(t.body + " "));
    var a = document.createElement("a");
    a.href = "/" + locale() + "/" + t.slug + ".html";
    a.textContent = t.more;
    p.appendChild(a);

    var actions = document.createElement("div");
    actions.className = "vc-actions";

    var reject = document.createElement("button");
    reject.type = "button";
    reject.className = "vc-reject";
    reject.textContent = t.reject;
    reject.addEventListener("click", function () { choose("denied"); });

    var accept = document.createElement("button");
    accept.type = "button";
    accept.className = "vc-accept";
    accept.textContent = t.accept;
    accept.addEventListener("click", function () { choose("granted"); });

    actions.appendChild(reject);
    actions.appendChild(accept);
    banner.appendChild(title);
    banner.appendChild(p);
    banner.appendChild(actions);
    document.body.appendChild(banner);
  }

  window.VeloraConsent = {
    status: read,
    whenGranted: function (fn) {
      if (read() === "granted") run(fn);
      else queue.push(fn);
    },
    open: show
  };

  /*
   * Meta (Facebook / Instagram) pixel: one pixel for every country.
   * Paste the numeric pixel ID below; while it is empty nothing is loaded.
   * fbq() calls are queued from the start and only sent once the visitor accepts.
   */
  var META_PIXEL_ID = "2283596095705150";

  function setupMetaPixel(id) {
    if (window.fbq) return;
    var fbq = window.fbq = function () {
      if (fbq.callMethod) fbq.callMethod.apply(fbq, arguments);
      else fbq.queue.push(arguments);
    };
    if (!window._fbq) window._fbq = fbq;
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = "2.0";
    fbq.queue = [];
    fbq("init", id);
    fbq("track", "PageView");
    window.VeloraConsent.whenGranted(function () {
      var s = document.createElement("script");
      s.async = true;
      s.src = "https://connect.facebook.net/en_US/fbevents.js";
      document.head.appendChild(s);
    });
  }

  if (META_PIXEL_ID) setupMetaPixel(META_PIXEL_ID);

  function init() {
    if (read() === null) show();
    document.addEventListener("click", function (ev) {
      var el = ev.target && ev.target.closest ? ev.target.closest("[data-cookie-settings]") : null;
      if (el) {
        ev.preventDefault();
        show();
      }
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
