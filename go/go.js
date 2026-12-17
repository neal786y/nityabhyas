// Smart short links (app/, go/<channel>/), the same way as ankoo.in/ankoo: Android goes straight to Google Play
// with the link's install tag (id="play"), iPhone and iPad straight to the App Store with the link's campaign token
// (id="appstore"), because Google Play doesn't open there. Computers stay on the page and see both badges.
// Without JavaScript everyone sees the page. Nothing is counted or stored.
(function () {
  var play = document.getElementById("play");
  var appStore = document.getElementById("appstore");
  if (!play || !appStore) return;
  var ua = navigator.userAgent || "";
  var ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  if (/Android/.test(ua)) { location.replace(play.href); return; }
  if (ios) { location.replace(appStore.href); }
})();
