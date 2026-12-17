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

  // "Get the app" and the pricing buttons point to Google Play. On iPhone and iPad they go to the App Store instead
  // (Play doesn't open there). On a computer they scroll to the two store badges (on pages without badges, to
  // the home page's), so Mac and PC visitors can pick their phone's store. Android keeps Play. The badges
  // themselves never change.
  var ua = navigator.userAgent || "";
  var ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var android = /Android/.test(ua);
  if (!android) {
    var badges = document.querySelector(".store-badges");
    var brand = document.querySelector(".site-header a.brand");
    if (badges && !badges.id) { badges.id = "get-app"; }
    var target = ios ? "https://apps.apple.com/in/app/nityabhyas-aptitude-practice/id6847375825"
      : (badges ? "#get-app" : (brand ? brand.getAttribute("href") : "./") + "#get-app");
    document.querySelectorAll('a[href^="https://play.google.com/"]').forEach(function (a) {
      if (!a.closest(".store-badges")) { a.href = target; }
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
