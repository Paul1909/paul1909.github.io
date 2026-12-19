---
name: offline-github-pages-app
description: Build, change or publish a small web app or game for Paolo's Arcade (the GitHub Pages repo Paul1909/paul1909.github.io) that installs on a phone, opens fullscreen and works fully offline. Use for any new arcade app or game, an update to an existing one, or moving an old web app into the arcade. Not for apps that need live data, streaming, text-to-speech or online libraries; use online-github-pages-app for those.
---

# Offline phone app for GitHub Pages

If the app needs the internet (live API data, streamed audio or video, text-to-speech, libraries or fonts from a CDN), use the online-github-pages-app skill instead.

The goal is a plain folder that lives inside the user's GitHub Pages repo (one folder per app or game). The user is Paolo, and the site is **Paolo's Arcade**. In a browser tab it behaves like a normal web page. Once it's added to the home screen it opens fullscreen and works with no connection.

## This repo and this computer

- **Repo:** `Paul1909/paul1909.github.io` (public), published from `main`. It's a user site, so an app's address is `https://paul1909.github.io/<app-slug>/`, with no repo name in between.
- **Work in a local clone.** If the open workspace isn't the repo, clone it. Other agents push here too, so run `git pull --rebase` before starting, and again after committing, right before the push. Never force-push, and commit only the files you meant to change.
- **Paths** like `scripts/...` and `resources/...` in this file are relative to this skill's own folder, not the repo. Run the scripts from where they are; don't copy them into the app or the repo.
- **Python** may be called `python`, `python3` or `py` here; use whichever works. The tests need Playwright: `python -m pip install playwright`. They use the installed Chrome or Edge; if there is neither, run `python -m playwright install chromium`.
- **Pictures:** where this file says to look at a screenshot or icon, open the image file and really look at it. Don't assume it's fine because the script passed.
- **Read existing code before imitating it.** Two or three recent app folders in the repo show the current style better than any description.

## Ground rules

Keep these in mind throughout, because each one is easy to get wrong:

1. **Everything the app needs must be in the folder.** No CDN scripts, web fonts, remote images, API keys or server calls (the GoatCounter tag in point 6 is the one exception). An AI Studio / CodePen style export that pulls React or Tailwind from a CDN opens blank offline, so rewrite it in plain HTML/CSS/JS (or copy the library file into the folder if it's truly needed).
2. **A service worker must cache every file**, and its cache name must change on each update, or the phone keeps running the old version.
3. **Several apps share one origin.** Every game in the repo is served from the same `paul1909.github.io` address, so they share the browser's Cache Storage and `localStorage`. A service worker that deletes "all caches except mine" wipes the other games' offline copies, and a `localStorage` key like `"settings"` gets overwritten by the next game. Scope both to the app's slug (the templates do this).
4. **Relative paths only.** The app sits in a subfolder, so `/app.js` or `href="/"` points at the wrong place. Use `app.js`, `./`, `icon-192.png`.
5. **Fullscreen comes from the manifest, not from code.** `"display": "fullscreen"` makes the installed app open fullscreen. In a browser tab it should stay a normal page, so don't call `requestFullscreen()` or add a fullscreen button.
6. **Every page carries the arcade's GoatCounter tag.** The user tracks visits at `paolosarcade.goatcounter.com`, so each app's `index.html` (and the showcase page at the repo root) has this line right before `</head>`:

   ```html
   <script data-goatcounter="https://paolosarcade.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>
   ```

   It's the one allowed outside script: the app runs fine without it, and offline the visit just isn't counted. Don't add it to `sw.js` (the service worker only handles same-origin files). Each app shows up as its own path in the GoatCounter dashboard, so nothing needs setting up on GoatCounter's side. If a page sets a Content-Security-Policy, its `script-src` must include `https://gc.zgo.at`.

Keeping JavaScript in `.js` files rather than inline `<script>` blocks is still tidy, but it's no longer required: GitHub Pages injects no badge, and there's no `_headers` file or Content-Security-Policy.

## Folder layout

Name the folder after the app in kebab-case (`{{APP_SLUG}}`). `index.html` sits directly inside it.

```
{{APP_SLUG}}/
├── index.html             markup + <style>
├── app.js                 app code, incl. service worker registration
├── sw.js                  offline cache
├── manifest.webmanifest   makes it installable + fullscreen
├── icon.svg               favicon + source art
├── icon-192.png  icon-512.png  icon-maskable-512.png  apple-touch-icon.png
└── README.md              what the files are + how to update
```

More `.js`, `.css`, audio or image files are fine. Each one must be listed in `sw.js`. Don't name files or folders starting with `_` (GitHub Pages' Jekyll step drops them unless the repo root has a `.nojekyll` file).

## Workflow

1. **Understand the app.** If the user attached, linked or named an existing app (it may already be in the Pages repo), read all of it first and list everything it loads from the internet. Keep the look and behaviour the user already has unless they asked for changes. If it's an old Netlify build, also see "Moving a Netlify app over" below.
2. **Write the files** from the templates, then the app itself.
3. **Design the icon** (see Icons).
4. **Run the static check and the offline test** (see Verify). Fix everything they report.
5. **Let Paolo try a new app before it goes on the homepage** (see Publish). Small changes to a live app don't need this.
6. **Publish** (see Publish), then give the address and the install steps in a short list.

## Templates

Copy the four files in `resources/template/` into the new app folder: `index.html`, `app.js`, `sw.js`, `manifest.webmanifest`. They use `{{PLACEHOLDERS}}`. Replace every one with the real app's values; the static check fails if any `{{` is left.

| Placeholder | What to put |
|---|---|
| `{{APP_NAME}}` | Full name, shown in the install prompt and app switcher |
| `{{SHORT_NAME}}` | Name under the home-screen icon, max ~12 characters or it gets cut off |
| `{{APP_SLUG}}` | Folder name, cache prefix and storage prefix, kebab-case (e.g. `dots-and-lines`) |
| `{{DESCRIPTION}}` | One short sentence about the app |
| `{{THEME_COLOR}}` | Hex colour of the status bar; usually the app's background |
| `{{BG_COLOR}}` | Hex colour of the splash screen while the app opens; usually the same |
| `{{ORIENTATION}}` | `portrait`, `landscape` or `any` |
| `{{LANG}}` | Language code of the app's text (`en`, `it`, `de`, ...) |

### About `manifest.webmanifest`

Use `fullscreen` for every app unless the user asks for a visible status bar (then `standalone`). Android Chrome hides the status and navigation bars for an installed fullscreen app. iPhones don't support `fullscreen` and fall back to standalone; the `black-translucent` status bar in the head template makes that edge-to-edge anyway. The relative `id`, `start_url` and `scope` keep each app in the repo a separate install.

### About `sw.js`

List every file of the app in `FILES`, and bump `VERSION` on each update.

Why these details: network-first means a redeploy reaches the phone the next time the app opens online. GitHub Pages tells browsers to cache files for 10 minutes, and `cache: 'no-cache'` / `'reload'` stop that from serving a stale copy right after a push. The scoped cleanup and `cacheName` lookups keep the games from deleting or borrowing each other's caches.

### About `index.html`

System fonts only, or font files inside the folder: a Google Fonts link would fail offline. The safe-area padding matters more with fullscreen: without it, content slides under the camera cut-out and the gesture bar. The GoatCounter line counts visits (point 6); keep it in every app.

### About `app.js`

The template registers the service worker and has two helpers: `store.get(key, default)` / `store.set(key, value)`, which prefix every `localStorage` key with the slug, and `installed`, true when running as the installed app (e.g. to hide "Add to home screen" hints).

## Phone defaults

Apply these where they fit the app. They came from what users noticed on real phones.

- **Touch:** `touch-action: none` on game canvases / drag areas, `-webkit-tap-highlight-color: transparent`, `user-select: none` on controls, buttons at least 44 px.
- **Back gesture:** in games, `history.pushState` on start and pause on `popstate`, so Android's back swipe pauses instead of closing the app.
- **Screen on:** for games or timers, request `navigator.wakeLock.request('screen')` while active (inside try/catch), and re-request it on `visibilitychange`.
- **Fullscreen:** leave it to the manifest. No fullscreen button, no `requestFullscreen()` on first tap. In a browser tab the app is a normal page.
- **Sound:** generate effects with the Web Audio API (oscillators + gain envelopes) instead of downloading files. Create or resume the `AudioContext` on the first tap, since phones block audio before a user gesture. Give a mute toggle and remember it.
- **Vibration:** `navigator.vibrate?.(15)` for hits/taps, with an off switch.
- **Games:** move things by elapsed time (`dt`) rather than per frame, so speed is the same on 60 and 120 Hz screens. Cap `dt` after the tab was hidden.
- **Settings:** remember choices with the `store` helper above.
- **Share button (required in every app):** every app for Paolo's Arcade ships with a Share button built in, no exceptions. Apps with an end point (results, game over, a finished score or creation) put it there with a recap picture; tools and references put it in the header or menu and share the app's link. See "Share button" below.

## Share button

Every app on Paolo's Arcade must have a **Share** button built in, so friends can find it. The static check and the hand-over should both confirm it's there.

- **Apps with an end screen** (games, quizzes, anything with a score or a result): the Share button sits on that screen and sends a recap picture plus the link to the game, as described below.
- **Apps without one** (tools, references, explorers): put a small "Share ↗" button in the header, menu or settings, which shares the app's name and link through the same `share()` code below. If the app has a natural thing to show off (a picture made, a spot found), share that picture too.
- **The homepage card** gets its share button automatically: the arcade's `index.html` adds one to every card from the `GAMES` list, so nothing extra is needed there when adding a new app.

- **Build the picture ahead of time.** When the end screen opens, draw the recap on a `<canvas>` (about 1080 px wide, in the app's own colours and fonts: title, score, the key details such as each round's answer and the player's pick, and the game address at the bottom), then keep `canvas.toBlob(...)` as a promise. Building it inside the click can take long enough that the phone refuses the share sheet. Call `document.fonts.load(...)` for the bundled fonts first, or the canvas falls back to a default font.
- **On phones, the system share sheet:** `navigator.canShare({ files: [file] })` → `navigator.share({ files: [file], text })`. Put the link inside `text` too, because some apps (WhatsApp, for one) drop the `url` field when a picture is attached. Without file support use `navigator.share({ title, text, url })`. Ignore `AbortError` (the user closed the sheet).
- **On computers, the app's own share panel, never the system window.** The Windows and macOS share windows take only the picture, lose the text and link, and often can't pass it to a chat. So when `matchMedia('(hover: hover) and (pointer: fine)')` matches, open a panel with a preview and the buttons Copy picture, Copy text + link, Download picture and More… (which opens the system window). It is also the fallback wherever `navigator.share` is missing or fails. Style it with the app's own colours and button classes, and write its wording in the app's language. When updating an older app that lacks the panel, add it then.
- **Game address:** `new URL('./', location.href).href`, which gives the app's folder address both in a tab and in the installed app.
- Keep the button wording short ("Share ↗"). Test three cases in Playwright: on a phone (`is_mobile=True, has_touch=True`, `navigator.share`/`canShare` stubbed) the PNG and link reach the share sheet and no panel opens; on a computer (1280 px, share stubbed too) the panel opens, the system sheet stays shut, and Copy picture, Copy text + link and Download all work (grant `clipboard-read` and `clipboard-write`, use `http://localhost`); with `navigator.share` missing, the panel opens.

The code is ready to adapt: `resources/share.js` (`share()` and `sharePanel()`, with `GAME_URL` and `onComputer`) goes into `app.js`, and `resources/share.css` into the page's styles.

## Moving a Netlify app over

Older apps were built for Netlify Drop. When one comes in:

- Delete `_headers`, `_redirects` and `netlify.toml`, and drop them from `sw.js` if listed.
- Remove any fullscreen button or `requestFullscreen()` call, and set the manifest's `display` to `fullscreen`.
- Replace `sw.js` with the template (scoped cache cleanup) and bump the version.
- Prefix `localStorage` keys with the slug. Saved scores and settings from the Netlify address don't carry over anyway (different origin), so no migration is needed there. But if the app was already in the Pages repo with unprefixed keys, read the old key once, save it under the new one, and remove the old one, so the user doesn't lose progress.
- Change any absolute `/…` path to a relative one.
- Add the GoatCounter tag before `</head>` (point 6). If the page has a Content-Security-Policy meta tag, add `https://gc.zgo.at` to its `script-src`.

## Icons

The arcade has one icon style, **Candy Tile**, with a generator in the repo: `icons/make_icons.py`, rules in `icons/STYLE-GUIDE.md`. Read the style guide first, then:

1. Write a glyph function `g_<app>(k, a)` in `icons/make_icons.py` following the guide: one bold idea, inside the safe circle (radius 200), white or dark ink chosen by the generator, glass fills via `T()`, cut-outs in the tile colour `a`, no `<text>`.
2. Add `('<slug>', '<homepage card colour>', g_<app>)` to `APPS`, using the same colour as the app's `color` in the homepage `GAMES` list.
3. Run `python scripts/build_icons.py <repo folder> <slug>`. It calls the generator, and draws with Chrome when `rsvg-convert` isn't installed (the usual case on Windows). It writes the five icon files into `<repo>/<slug>/`, plus `icons/<slug>.svg` for the homepage card and a refreshed `icons/style-guide.png`. For an app that is only in `test/`, move the five icon files to `test/<slug>/` afterwards.
4. Look at `icon-512.png` and the 48 px picture it prints the path of, next to a couple of existing icons, before moving on.

## Verify

Run both from this skill's folder. Don't hand over an app that fails either one.

1. **`python scripts/check_app.py <app folder>`** reads the files: leftover placeholders, anything loaded from the internet, absolute paths, Netlify leftovers, manifest and icons, the service worker's file list and clean-up, storage prefixes, the GoatCounter tag and the Share button. It must print `PASS: static check`. Compare with a run on the untouched app when updating an old one: about half of the older apps lack the share panel for computers (add it while you're there), and a few, such as `iron-log` and `jukebox`, leave files out of `sw.js`. Don't introduce new failures, and don't restructure an app that works just to please the script.
2. **`python scripts/offline_test.py <app folder> [scratch folder]`** serves the app the way GitHub Pages will, loads it at phone size, checks that it doesn't go fullscreen by itself in a browser tab and that another game's cache survives, then reloads with the network off. It blocks the GoatCounter script, so test runs never show up in the visitor stats. Look at `offline.png` in the scratch folder afterwards (the system temp folder by default).

Also click through the app's main flow once, with Playwright or the built-in browser (tap the buttons, play a round), since some bugs only show when used. Block `gc.zgo.at` and `*.goatcounter.com` when testing a live address, so it isn't counted as a visit. The installed fullscreen mode can't be tested here; the static check covers the manifest instead.

## Publish

One folder per app, with a showcase `index.html` at the repo root listing them.

**When to ask Paolo.** Small changes to an app that's already live: push straight away, without asking (his standing preference). A new app, or a big change to a live one: let him try it first and wait for his go. A push to `main` is live for everyone within a minute or so.

1. **Trying it first:** offer to put it in the test folder. That address is public too, just not linked from the homepage, so do it only once he agrees: copy the folder to `test/{{APP_SLUG}}/`, commit, push, and give him `https://paul1909.github.io/test/{{APP_SLUG}}/` to open on his phone. No homepage card. For a look on the computer without putting anything online, run `python -m http.server 8000` in the repo root and use `http://localhost:8000/{{APP_SLUG}}/` on the computer.
2. **Going live:** put the folder at `{{APP_SLUG}}/` in the repo root, replacing the old copy, and remove the `test/` copy. Keep the empty `.nojekyll` file in the repo root.
3. **Homepage card, for a new app:** the comment above `const GAMES = [` in the root `index.html` explains every field. Add a block at the top of the list: `title`, `emoji` (only a fallback), `desc`, `desc_it`, `url: "./{{APP_SLUG}}/"`, `added` (today, YYYY-MM-DD), `cat` (`"game"`, `"tool"` or `"misc"`: misc is for toys, experiments, pranks and retro things; pick the closest, and ask Paolo if it could go either way), `tags`, `color`. The homepage is in English and Italian, so `desc_it` is required, and `title_it` too if the name changes. A brand-new tag also needs a line in `TAG_IT`. Name-that-song games don't get their own card: they go inside the Jukebox (read `jukebox/README.md`). The card's share button, like button and icon appear by themselves. Leave the homepage's own GoatCounter tag in place.
4. **Commit and push:** commit with a short message ("Add Atomic Chess", "Dots and Lines v4: new colours"), then `git pull --rebase`, then push to `main`. If the push is refused because of sign-in, stop and ask Paolo to sign in to GitHub on this computer; never ask him to paste a password or token into the chat.
5. **Check it's live:** wait about a minute, open the address, and make sure the new version shows. Then give him the address.

Install steps to give Paolo (also put them in the app's README):

- Android: open the address in Chrome → ⋮ → **Add to home screen** → **Install**. It opens fullscreen from the icon.
- iPhone: Safari → Share → **Add to Home Screen**.
- Open it once while online. After that it works offline.

**Updating later:** change the files, bump `VERSION` in `sw.js`, push. When an icon changes, rerun `scripts/build_icons.py <repo folder> <slug>` instead of editing the PNGs. The phone picks up the new version the next time the app is opened with internet (a second open may be needed, since the new service worker takes over on the first).