// Short links (go/<channel>/, app/): Android goes to Google Play with the channel's install tag (the link with
// id="play"). iPhone and iPad go to the App Store, because Google Play doesn't open there. Computers (Mac, PC) go
// to the home page's store badges (data-site + "#get-app"), so people pick the store for their phone.
// Nothing is counted or stored. Without JavaScript the page's <noscript> refresh sends everyone to Play,
// and the page shows a visible App Store link.
(function () {
  var play = document.getElementById("play");
  if (!play) return;
  var ua = navigator.userAgent || "";
  var ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var android = /Android/.test(ua);
  location.replace(
    ios ? "https://apps.apple.com/in/app/nityabhyas-aptitude-practice/id6847375825"
      : android ? play.href
      : (play.getAttribute("data-site") || "/") + "#get-app"
  );
})();
