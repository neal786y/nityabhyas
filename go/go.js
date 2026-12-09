// Short links (go/<channel>/, app/): Android and computers go to Google Play with the channel's install tag
// (the link with id="play"). iPhone and iPad go to the iPhone waitlist page instead, because Google Play
// doesn't open there. Nothing is counted or stored. Without JavaScript the page's <noscript> refresh
// sends everyone to Play, and the page shows a visible link to the waitlist.
(function () {
  var play = document.getElementById("play");
  if (!play) return;
  var ua = navigator.userAgent || "";
  var ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  if (!ios) { location.replace(play.href); return; }
  var hindi = /^hi\b/i.test(navigator.language || "");
  location.replace(play.getAttribute("data-site") + (hindi ? "hi/" : "") + "iphone");
})();
