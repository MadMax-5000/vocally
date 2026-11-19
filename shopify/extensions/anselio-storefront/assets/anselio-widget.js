/*
 * Anselio AI chat — storefront loader (theme app extension asset).
 *
 * 1. Asks the Shopify app proxy for store config + a signed context token.
 * 2. Mounts the existing Anselio widget iframe with the signed context.
 * 3. Forwards page context (current product, cart) as *advisory* data. The
 *    agent always re-reads authoritative data through the Admin API tools.
 */
(function () {
  "use strict";

  var root = document.getElementById("anselio-chat-root");
  if (!root || window.__anselioWidgetMounted) return;

  var mounted = false;
  var PROXY_URL = root.getAttribute("data-anselio-proxy") || "/apps/anselio/config";
  var DEBUG = root.getAttribute("data-anselio-debug") === "true";

  function log() {
    if (DEBUG && window.console) window.console.warn.apply(window.console, ["[anselio]"].concat([].slice.call(arguments)));
  }

  function currentProductHandle() {
    var match = window.location.pathname.match(/\/products\/([^/?#]+)/);
    if (!match) return "";
    try {
      return decodeURIComponent(match[1]);
    } catch (err) {
      return match[1];
    }
  }

  function currency() {
    try {
      if (window.Shopify && window.Shopify.currency && window.Shopify.currency.active) {
        return window.Shopify.currency.active;
      }
    } catch (err) {
      /* ignore */
    }
    return "";
  }

  function compactCart(cart) {
    if (!cart || !cart.items || cart.items.length === 0) return "";
    var items = cart.items
      .slice(0, 5)
      .map(function (item) {
        return item.quantity + "x " + item.title;
      })
      .join(", ");
    var total =
      typeof cart.total_price === "number"
        ? (cart.total_price / 100).toFixed(2) + (currency() ? " " + currency() : "")
        : "";
    return "Cart: " + items + (total ? " — total " + total : "");
  }

  function fetchCartContext() {
    if (typeof window.fetch !== "function") return Promise.resolve("");
    return window
      .fetch("/cart.js", { credentials: "same-origin", headers: { Accept: "application/json" } })
      .then(function (res) {
        return res.ok ? res.json() : null;
      })
      .then(compactCart)
      .catch(function () {
        return "";
      });
  }

  function buildContext(pageContext) {
    var parts = [];
    var handle = currentProductHandle();
    if (handle) parts.push("Viewing product: /products/" + handle);
    if (pageContext) parts.push(pageContext);
    var text = parts.join(" | ");
    return text.length > 480 ? text.slice(0, 477) + "..." : text;
  }

  function mount(config, pageContext) {
    if (mounted) return;
    mounted = true;
    window.__anselioWidgetMounted = true;

    var url;
    try {
      url = new URL(config.appUrl.replace(/\/$/, "") + "/widget/" + encodeURIComponent(config.agentId));
    } catch (err) {
      log("invalid app url", config.appUrl);
      return;
    }

    if (config.widgetToken) url.searchParams.set("token", config.widgetToken);
    url.searchParams.set("layout", "floating");
    url.searchParams.set("shop", config.shop);
    url.searchParams.set("shopCtx", config.ctx);
    if (config.title) url.searchParams.set("title", config.title);
    if (config.welcome) url.searchParams.set("welcome", config.welcome);
    var context = buildContext(pageContext);
    if (context) url.searchParams.set("context", context);

    var iframe = document.createElement("iframe");
    iframe.src = url.toString();
    iframe.title = config.title || "Chat";
    iframe.setAttribute("allow", "microphone");
    iframe.setAttribute("loading", "lazy");
    iframe.style.cssText = [
      "position:fixed",
      "bottom:4px",
      "inset-inline-end:4px",
      "width:380px",
      "height:128px",
      "max-width:calc(100vw - 8px)",
      "border:none",
      "background:transparent",
      "z-index:2147483646",
      "overflow:hidden",
      "color-scheme:normal",
    ].join(";");

    document.body.appendChild(iframe);

    window.addEventListener("message", function (event) {
      var data = event.data;
      if (!data || typeof data !== "object") return;
      if (data.type === "anselio-widget-resize") {
        if (typeof data.width === "string") iframe.style.width = data.width;
        if (typeof data.height === "string") iframe.style.height = data.height;
      }
    });
  }

  function init() {
    window
      .fetch(PROXY_URL, { credentials: "same-origin", headers: { Accept: "application/json" } })
      .then(function (res) {
        return res.ok ? res.json() : null;
      })
      .then(function (config) {
        if (!config || config.enabled !== true) {
          log("widget disabled", config && config.reason);
          return;
        }
        return fetchCartContext().then(function (cartContext) {
          mount(config, cartContext);
        });
      })
      .catch(function (err) {
        log("config fetch failed", err);
      });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
