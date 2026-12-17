// Theme toggle and mobile menu. Everything works without JavaScript (the menu just stays visible on wide screens).
(function () {
  var root = document.documentElement;

  // One toggle in the header bar, one inside the menu on narrow phones; both flip the same theme.
  var toggles = document.querySelectorAll(".theme-toggle");
  function isDark() {
    return (root.getAttribute("data-theme") ||
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")) === "dark";
  }
  function sync() { toggles.forEach(function (t) { t.setAttribute("aria-pressed", String(isDark())); }); }
  toggles.forEach(function (toggle) {
    toggle.addEventListener("click", function () {
      var next = isDark() ? "light" : "dark";
      root.setAttribute("data-theme", next);
      sync();
      try { localStorage.setItem("theme", next); } catch (e) { /* not saved; fine */ }
    });
  });
  sync();

  // "Get the app" (header) and the pricing buttons point to Google Play. iPhone and iPad: they go to the App Store
  // (Play doesn't open there). Android: Play. Computers: the header button becomes two icon buttons, Android
  // (Google Play) and Apple (App Store), and the pricing buttons open the "Get Nityabhyas" page (/app) with both
  // badges. No scrolling. The store badges themselves never change.
  var AS = "https://apps.apple.com/in/app/nityabhyas-aptitude-practice/id6847375825";
  var ua = navigator.userAgent || "";
  var ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var android = /Android/.test(ua);
  if (!android) {
    var brand = document.querySelector(".site-header a.brand");
    var site = (brand ? brand.getAttribute("href") : "./").replace(/hi\/$/, "");
    document.querySelectorAll('a[href^="https://play.google.com/"]').forEach(function (a) {
      if (a.closest(".store-badges")) return;
      if (ios) { a.href = AS; return; }
      if (a.classList.contains("nav-cta")) {
        var hi = document.documentElement.lang === "hi";
        var icons = document.createElement("span");
        icons.className = "nav-stores";
        icons.innerHTML =
          '<a class="nav-store" href="' + a.href + '" aria-label="' + (hi ? "Android ऐप, Google Play पर" : "Android app on Google Play") + '" title="' + (hi ? "Android ऐप, Google Play पर" : "Android app on Google Play") + '">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.6 9.48l1.84-3.18a.63.63 0 0 0-.26-.85.64.64 0 0 0-.83.22l-1.88 3.24a11.4 11.4 0 0 0-8.94 0L5.65 5.67a.64.64 0 0 0-.87-.2.63.63 0 0 0-.22.83L6.4 9.48A10.8 10.8 0 0 0 1 18h22a10.8 10.8 0 0 0-5.4-8.52ZM7 15.25a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Zm10 0a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Z"/></svg></a>' +
          '<a class="nav-store" href="' + AS + '" aria-label="' + (hi ? "iPhone ऐप, App Store पर" : "iPhone app on the App Store") + '" title="' + (hi ? "iPhone ऐप, App Store पर" : "iPhone app on the App Store") + '">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.4.8 1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9 0 0-2.7-1-2.7-4.1ZM13.9 5c.7-.9 1.2-2 1-3.2-1 0-2.3.7-3 1.6-.7.8-1.2 2-1.1 3.1 1.2.1 2.3-.6 3.1-1.5Z"/></svg></a>';
        a.replaceWith(icons);
      } else {
        a.href = site + "app/";
      }
    });
  }

  // Sections fade in once as they scroll into view.
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }

  // App tour: tabs swap the screen in the big phone; it moves on by itself until the visitor picks one.
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".tour-tabs [role=tab]"));
  var shots = document.querySelectorAll(".tour-phone img");
  var panel = document.getElementById("tour-p");
  if (tabs.length && tabs.length === shots.length) {
    var current = 0, timer = null, picked = false;
    var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var show = function (i, focus) {
      current = (i + tabs.length) % tabs.length;
      tabs.forEach(function (t, k) {
        var on = k === current;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        shots[k].classList.toggle("on", on);
      });
      panel.setAttribute("aria-labelledby", tabs[current].id);
      if (focus) { tabs[current].focus(); }
      var strip = tabs[current].parentNode;
      if (strip.scrollWidth > strip.clientWidth) {
        strip.scrollTo({ left: tabs[current].offsetLeft - 16, behavior: still ? "auto" : "smooth" });
      }
    };
    var stop = function () { if (timer) { clearInterval(timer); timer = null; } };
    var pick = function (i, focus) { picked = true; stop(); show(i, focus); };
    tabs.forEach(function (t, k) {
      t.addEventListener("click", function () { pick(k); });
      t.addEventListener("keydown", function (e) {
        var d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
        if (d) { e.preventDefault(); pick(current + d, true); }
      });
    });
    if (!still && "IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting && !timer && !picked) {
            timer = setInterval(function () { show(current + 1); }, 4000);
          } else if (!e.isIntersecting) { stop(); }
        });
      }, { threshold: 0.4 }).observe(panel);
    }
  }

  var menuBtn = document.querySelector(".menu-btn");
  var nav = document.getElementById("site-nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.focus();
      }
    });
  }
})();
