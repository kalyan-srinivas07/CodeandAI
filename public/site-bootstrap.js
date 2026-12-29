(function () {
  var PENDING_KEY = "cac-scroll-section";

  function navRoot() {
    return document.querySelector(".mad-page") ? "/mobile-application-development" : "/";
  }

  function syncSectionHrefs() {
    var root = navRoot();
    document.querySelectorAll("a[data-section-id]").forEach(function (anchor) {
      var mode = anchor.getAttribute("data-nav-href");
      if (mode === "auto") {
        anchor.setAttribute("href", root);
      }
    });
  }

  function stripHash() {
    if (!window.location.hash) return;
    window.history.replaceState(null, "", window.location.pathname + window.location.search);
  }

  function scrollToSection(sectionId) {
    stripHash();
    var target = document.getElementById(sectionId);
    if (!target) return false;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", window.location.pathname + window.location.search);
    return true;
  }

  function closeMobileNav() {
    document.querySelectorAll("details.landing-mobile-nav[open]").forEach(function (menu) {
      menu.removeAttribute("open");
    });
  }

  function consumePending() {
    var sectionId = null;
    try {
      sectionId = sessionStorage.getItem(PENDING_KEY);
    } catch (err) {
      sectionId = null;
    }
    if (!sectionId) return;
    try {
      sessionStorage.removeItem(PENDING_KEY);
    } catch (err) {}
    window.requestAnimationFrame(function () {
      scrollToSection(sectionId);
    });
  }

  document.addEventListener(
    "click",
    function (event) {
      var sectionLink = event.target.closest("a[data-section-id]");
      if (sectionLink) {
        var sectionId = sectionLink.getAttribute("data-section-id");
        var href = sectionLink.getAttribute("href") || "/";
        var targetPath = new URL(href, window.location.origin).pathname;
        if (window.location.pathname === targetPath) {
          event.preventDefault();
          scrollToSection(sectionId);
          closeMobileNav();
        } else {
          try {
            sessionStorage.setItem(PENDING_KEY, sectionId);
          } catch (err) {}
        }
      }
    },
    { passive: false },
  );

  function onReady() {
    syncSectionHrefs();
    stripHash();
    consumePending();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", onReady);
  } else {
    onReady();
  }

  window.addEventListener("hashchange", function () {
    var hashId = window.location.hash.replace(/^#/, "");
    stripHash();
    if (hashId) scrollToSection(hashId);
  });

  function loadGoogleTagManager() {
    var id = window.__GTM_ID;
    if (!id || window.__gtmLoaded) return;
    window.__gtmLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    var script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtm.js?id=" + id;
    document.head.appendChild(script);
  }

  function scheduleGtm() {
    var started = false;
    function start() {
      if (started) return;
      started = true;
      loadGoogleTagManager();
      window.removeEventListener("pointerdown", start);
      window.removeEventListener("keydown", start);
      window.removeEventListener("scroll", start);
    }
    window.addEventListener("pointerdown", start, { passive: true, once: true });
    window.addEventListener("keydown", start, { passive: true, once: true });
    window.addEventListener("scroll", start, { passive: true, once: true });
    window.setTimeout(start, 12000);
  }

  scheduleGtm();

  function loadClarity() {
    var id = window.__CLARITY_ID;
    if (!id || window.__clarityLoaded) return;
    window.__clarityLoaded = true;
    (function (c, l, a, r, i) {
      c[a] =
        c[a] ||
        function () {
          (c[a].q = c[a].q || []).push(arguments);
        };
      var t = l.createElement(r);
      t.async = 1;
      t.src = "https://www.clarity.ms/tag/" + i;
      var y = l.getElementsByTagName(r)[0];
      y.parentNode.insertBefore(t, y);
    })(window, document, "clarity", "script", id);
  }

  function scheduleClarity() {
    var started = false;
    function start() {
      if (started) return;
      started = true;
      loadClarity();
    }
    window.setTimeout(start, 15000);
    window.addEventListener("pointerdown", start, { passive: true, once: true });
  }

  scheduleClarity();
})();