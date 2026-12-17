# Nityabhyas website

Live at **https://nityabhyas.in/** (GitHub Pages with a custom domain; the old https://neal786y.github.io/nityabhyas/ addresses redirect).

Product website for **Nityabhyas**, the daily aptitude-practice app (English and Hindi). Static HTML on GitHub Pages: no build step, no dependencies, no tracking.

## Pages
| English | Hindi | What |
|---|---|---|
| `index.html` | `hi/index.html` | Home: hero, features, how it works, exams, Free vs Pro, screenshots, FAQ, about |
| `support.html` | `hi/support.html` | Help & FAQ and contact (the app's support link) |
| `privacy.html` | `hi/privacy.html` | Privacy policy (Play and the app link here: never rename) |
| `terms.html` | `hi/terms.html` | Terms of use (the app links here: never rename) |
| `iphone.html` | `hi/iphone.html` | Nityabhyas on iPhone: the App Store badge (https://apps.apple.com/in/app/nityabhyas-aptitude-practice/id6847375825) and the Play badge for Android. Was the iPhone waitlist (Google Form, decision 115) until 18 Dec 2026; nobody signed up, so the form and its privacy section were removed |
| `404.html` | – | One bilingual "not found" page for the whole site |
| `app/index.html` | – | Short address **nityabhyas.in/app**: redirects to the Play listing (`utm_source=website`, `utm_medium=shortlink`). iPhone and iPad go to the App Store. Used on statuses and print; not a page (skipped by `sync.py`, `noindex`) |
| `go/<ig\|yt\|wa\|in\|college>/index.html` | – | Tracked short links (MARKETING_PLAN §6): Instagram, YouTube Shorts, WhatsApp, LinkedIn, colleges. Each sends to Play with its own `utm_source`, so Play Console shows installs per channel. For a creator, copy one to `go/c-<handle>/` and set `utm_source=creator`, `utm_medium=<handle>`. Same rules as `app/` |
| `go/go.js` | – | Used by `app/` and every `go/*` page (smart links, same as ankoo.in/ankoo): Android goes straight to Play with the channel tag, iPhone and iPad straight to the App Store with the campaign token `ct=<channel>`; computers stay on the page, a small "Get Nityabhyas" page with both badges. Counts and stores nothing. Without JavaScript, a `<noscript>` refresh sends everyone to Play and the page shows a visible App Store link. A new short link needs `id="play"` on its Play link and `<script src="../go.js">` |

Public addresses drop `.html` (`/privacy`, `/hi/terms`); GitHub Pages serves the file at both.

## Store badges
Pages show Google's Play badge and Apple's "Download on the App Store" badge side by side (`<span class="store-badges">`; Apple's badge from developer.apple.com, `images/app-store-badge.svg`, English on both languages). `script.js` changes the buttons that go to Play (header "Get the app", pricing): on iPhone and iPad they go to the App Store; on computers the header button becomes two icon buttons (Android → Play, Apple → App Store) and the pricing buttons open `/app` (both badges); Android keeps Play.

## Design
The app's design system (Rozabhyas repo, `docs/DESIGN.md`): the *Jamun* palette in light and the designed dark set, Mukta (self-hosted in `fonts/`, Latin + Devanagari), flat cards with 1 px borders, purple for action, apricot only for rewards, green/red never decorative. All tokens are at the top of `styles.css`.

## Editing
- Edit any page directly. Shared parts (`<head>` basics, header, footer) live in `tools/partials/`; after changing one, run:
  ```
  python3 tools/sync.py          # updates every page's shared blocks and sitemap.xml
  python3 tools/sync.py --check  # fails if a page is out of date
  ```
  The site address (`SITE`) is set once at the top of `tools/sync.py`.
- Hindi text is marked `TODO-HI-REVIEW` until reviewed.
- Legal texts change only together with the app's Data safety answers (source drafts: Rozabhyas `docs/legal/`).
- No inline styles or scripts: the Content-Security-Policy allows only this site's own files.

## Check every link
```
python3 tools/linkcheck.py https://nityabhyas.in    # after each push (exit 1 = broken links)
```

## Preview locally
```
python3 -m http.server 8765    # then open http://127.0.0.1:8765/  (add ?theme=dark to preview dark mode)
```

## Screenshots
From the app's Play kit (Rozabhyas `docs/play/screenshots/{en,hi}`):
```
for l in en hi; do for f in <rozabhyas>/docs/play/screenshots/$l/*.png; do n=$(basename $f .png); n=${n#*-}
  sips -s format jpeg -s formatOptions 82 --resampleWidth 540 $f --out images/shots/$l/$n.jpg; done; done
```

## Deploy
GitHub Pages from `main`, root folder (`.nojekyll` serves files as they are): every push to `main` is live in about a minute.

All links are relative (written by `tools/sync.py`), so the same files work at `github.io/nityabhyas/`, on a custom domain and in a local preview. The 404 page is the exception: its links are absolute from `BASE`.

**Never rename this repo or the GitHub account:** released app versions link to `https://neal786y.github.io/nityabhyas/privacy`, `/terms` and `/support`.

### Custom domain: nityabhyas.in (same setup as ankoo.in)
- **Registrar:** GoDaddy, DNSSEC off; nameservers point to Cloudflare.
- **DNS (Cloudflare, Free plan):** 4 × `A @` 185.199.108–111.153, 4 × `AAAA @` 2606:50c0:8000–8003::153, `CNAME www → neal786y.github.io`. All **DNS only** (grey cloud); proxied records stop GitHub from issuing the HTTPS certificate.
- **Repo:** the `CNAME` file holds `nityabhyas.in`, and `SITE` in `tools/sync.py` is `https://nityabhyas.in`. `www.nityabhyas.in` redirects to the bare domain.
- **Pages:** custom domain `nityabhyas.in`, HTTPS enforced (`gh api -X PUT repos/neal786y/nityabhyas/pages -F https_enforced=true` once the certificate is approved).
- **Email:** Cloudflare Email Routing `support@nityabhyas.in` → the owner's Gmail. SPF `v=spf1 include:_spf.mx.cloudflare.net include:_spf.google.com ~all` (one record), DMARC `p=none`. Replies are sent from Gmail "Send mail as".
- GitHub redirects every old `github.io/nityabhyas/...` address (path included) to the domain, so old app versions keep working.
