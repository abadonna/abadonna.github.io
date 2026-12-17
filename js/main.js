/* ==========================================================================
   Ktulhu Solutions — minimal site behaviour
   1. Age gate (18+) with localStorage persistence
   2. Mobile navigation toggle
   3. Steam outbound-click tracking (sends "steam_click" to GA4 via gtag)
   Loaded synchronously in <head> so returning visitors never see the gate.
   ========================================================================== */

(function () {
  "use strict";

  var STORAGE_KEY = "ktulhu_age_verified";
  var root = document.documentElement;

  function hasConsent() {
    try {
      return window.localStorage.getItem(STORAGE_KEY) === "true";
    } catch (error) {
      return false;
    }
  }

  function saveConsent() {
    try {
      window.localStorage.setItem(STORAGE_KEY, "true");
    } catch (error) {
      // Storage can be unavailable (private mode, blocked cookies).
      // The visitor can still enter; the gate will simply ask again next visit.
    }
  }

  // Runs before the body is parsed: returning visitors get the gate hidden
  // on first paint, newcomers get their page scroll locked until they confirm.
  if (hasConsent()) {
    root.classList.add("age-verified");
  } else {
    root.classList.add("age-locked");
  }

  function initAgeGate() {
    var gate = document.getElementById("age-gate");

    if (!gate) {
      root.classList.remove("age-locked");
      return;
    }

    if (hasConsent()) {
      gate.hidden = true;
      root.classList.remove("age-locked");
      return;
    }

    var enterButton = document.getElementById("age-enter");
    var background = Array.prototype.slice
      .call(document.body.children)
      .filter(function (element) {
        return element !== gate && element.tagName !== "SCRIPT";
      });

    function setBackgroundInert(isInert) {
      background.forEach(function (element) {
        if (isInert) {
          element.setAttribute("inert", "");
        } else {
          element.removeAttribute("inert");
        }
      });
    }

    function getFocusable() {
      return Array.prototype.slice
        .call(gate.querySelectorAll("button:not([disabled]), a[href]"))
        .filter(function (element) {
          return element.offsetParent !== null;
        });
    }

    function onKeydown(event) {
      if (event.key === "Escape") {
        // The gate is mandatory: Escape must not dismiss it.
        event.preventDefault();
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      var focusable = getFocusable();
      if (!focusable.length) {
        return;
      }

      var first = focusable[0];
      var last = focusable[focusable.length - 1];
      var active = document.activeElement;

      if (event.shiftKey) {
        if (active === first || !gate.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !gate.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    }

    function finishEnter() {
      gate.hidden = true;
      gate.classList.remove("is-closing");
      root.classList.add("age-verified");
      root.classList.remove("age-locked");
      setBackgroundInert(false);
      document.removeEventListener("keydown", onKeydown);

      var main = document.getElementById("main");
      if (main) {
        main.setAttribute("tabindex", "-1");
        main.focus({ preventScroll: true });
        main.addEventListener("blur", function onMainBlur() {
          main.removeAttribute("tabindex");
          main.removeEventListener("blur", onMainBlur);
        });
      }
    }

    function enterSite() {
      if (gate.classList.contains("is-closing")) {
        return;
      }

      saveConsent();
      gate.classList.add("is-closing");
      document.removeEventListener("keydown", onKeydown);

      var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.setTimeout(finishEnter, reduceMotion ? 0 : 280);
    }

    gate.hidden = false;
    setBackgroundInert(true);
    document.addEventListener("keydown", onKeydown);

    if (enterButton) {
      enterButton.addEventListener("click", enterSite);
      window.setTimeout(function () {
        enterButton.focus();
      }, 80);
    }
  }

  function initMobileMenu() {
    var header = document.getElementById("site-header");
    if (!header) {
      return;
    }

    var toggle = header.querySelector(".nav-toggle");
    var nav = document.getElementById("primary-nav");
    if (!toggle || !nav) {
      return;
    }

    function setOpen(isOpen) {
      header.classList.toggle("nav-open", isOpen);
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    }

    toggle.addEventListener("click", function () {
      setOpen(!header.classList.contains("nav-open"));
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        setOpen(false);
      }
    });

    document.addEventListener("click", function (event) {
      if (header.classList.contains("nav-open") && !header.contains(event.target)) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && header.classList.contains("nav-open")) {
        setOpen(false);
        toggle.focus();
      }
    });

    var desktopQuery = window.matchMedia("(min-width: 861px)");
    function handleBreakpoint(event) {
      if (event.matches) {
        setOpen(false);
      }
    }

    if (typeof desktopQuery.addEventListener === "function") {
      desktopQuery.addEventListener("change", handleBreakpoint);
    } else if (typeof desktopQuery.addListener === "function") {
      desktopQuery.addListener(handleBreakpoint);
    }
  }

  /* ---------- Steam click tracking ---------- */

  var STEAM_GAME_TITLES = {
    "671390": "Metropolis",
    "811890": "Perky Little Things",
    "1525050": "Jerry Wanker and the Quest to get Laid",
    "2653920": "The Allure Of Wanton Cove",
    "4054720": "Wild Weekend",
    "4478850": "StripoRama"
  };

  function getSteamPlacement(anchor) {
    if (anchor.closest(".buy-card")) {
      return "game_buy_card";
    }
    if (anchor.closest(".hero")) {
      return "hero";
    }
    if (anchor.closest(".site-header")) {
      return "header";
    }
    if (anchor.closest(".site-footer")) {
      return "footer";
    }
    return "other";
  }

  function initSteamTracking() {
    // Delegated capture listener: picks up every link to Steam on the site,
    // including links added later, without needing markup changes.
    document.addEventListener(
      "click",
      function (event) {
        var anchor = event.target && event.target.closest ? event.target.closest("a[href]") : null;
        if (!anchor) {
          return;
        }

        var url;
        try {
          url = new URL(anchor.href, window.location.href);
        } catch (error) {
          return;
        }

        var host = url.hostname.toLowerCase();
        if (host !== "steampowered.com" && !host.endsWith(".steampowered.com")) {
          return;
        }

        var appMatch = url.pathname.match(/^\/app\/(\d+)/);
        var appId = appMatch ? appMatch[1] : "";
        var destination = appId
          ? "game_page"
          : /^\/developer\//.test(url.pathname)
            ? "developer_page"
            : "steam_page";
        var gameTitle = appId ? STEAM_GAME_TITLES[appId] || "" : "";

        if (appId && !gameTitle) {
          var heading = document.querySelector(".game-article__title");
          gameTitle = heading ? heading.textContent.trim() : "";
        }

        if (typeof window.gtag === "function") {
          window.gtag("event", "steam_click", {
            link_url: url.href,
            link_text: (anchor.textContent || "").replace(/\s+/g, " ").trim(),
            steam_destination: destination,
            steam_app_id: appId,
            steam_game: gameTitle,
            steam_placement: getSteamPlacement(anchor)
          });
        }
      },
      true
    );
  }

  function init() {
    initAgeGate();
    initMobileMenu();
    initSteamTracking();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
