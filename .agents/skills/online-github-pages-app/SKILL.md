---
name: online-github-pages-app
description: Build, change or publish a web app or game for Paolo's Arcade (the GitHub Pages repo Paul1909/paul1909.github.io) that needs the internet, such as live API data, streamed audio or video, text-to-speech, maps, or libraries and fonts from a CDN. It still installs on a phone and opens fullscreen. For apps that can work without a connection, use offline-github-pages-app instead.
---

# Online phone app for GitHub Pages

Same home as the offline apps: one folder per app in the user's GitHub Pages repo. The user is Paolo, and the site is **Paolo's Arcade**. Every app is installable from the home screen and opens fullscreen. The difference is that this app is allowed to use the internet: live data from APIs, streamed audio or video, the phone's text-to-speech, and libraries or fonts from a CDN. It must still open fast, and when there's no signal it says so instead of showing a blank page.

## This repo and this computer

- **Repo:** `Paul1909/paul1909.github.io` (public), published from `main`. It's a user site, so an app's address is `https://paul1909.github.io/<app-slug>/`, with no repo name in between.
- **Work in a local clone.** If the open workspace isn't the repo, clone it. Other agents push here too, so run `git pull --rebase` before starting, and again after committing, right before the push. Never force-push, and commit only the files you meant to change.
- **Paths** like `scripts/...` and `resources/...` in this file are relative to this skill's own folder, not the repo. Run the scripts from where they are; don't copy them into the app or the repo.
- **Python** may be called `python`, `python3` or `py` here; use whichever works. The tests need Playwright: `python -m pip install playwright`. They use the installed Chrome or Edge; if there is neither, run `python -m playwright install chromium`.
- **Pictures:** where this file says to look at a screenshot or icon, open the image file and really look at it. Don't assume it's fine because the script passed.
- **Read existing code before imitating it.** Two or three recent app folders in the repo show the current style better than any description.

## Ground rules

Keep these in mind throughout, because each one is easy to get wrong:

1. **The repo is public, so the code is public.** No secret API keys, tokens or passwords anywhere in the folder: anyone can read them. Use sources that need no key, or keys that are designed to be public and are locked to the arcade's address (e.g. a Google Maps key restricted by HTTP referrer). If a service only works with a secret key (most paid AI voices, OpenAI, ElevenLabs, Google Cloud TTS), stop and ask the user: it needs a small proxy (e.g. a Cloudflare Worker holding the key), which is a separate piece to set up.
2. **The browser must be allowed to read the source (CORS).** GitHub Pages has no server, so every request goes straight from the phone to the source, and the source has to send `Access-Control-Allow-Origin`. Check each API's docs for CORS, rate limits, attribution and terms before building on it. Don't route through public CORS proxies: they break often and see all the traffic.
3. **Pin every library to an exact version** (`three@0.187.0`, never `@latest` or an unversioned URL), so an upstream release can't break the app overnight. Find the current version with `npm view <package> version`.
4. **No signal is a normal state, not a crash.** Show a clear "You're offline" banner, keep the last good data where it's small enough, give every request a timeout, and show a retry instead of an endless spinner.
5. **Several apps share one origin.** Every app in the repo lives on the same `paul1909.github.io` address, so they share Cache Storage and `localStorage` (about 5 MB of `localStorage` for all of them together). Scope cache names and storage keys to the slug, and don't keep large data in `localStorage`.
6. **Relative paths only** (`app.js`, `./`, `icon-192.png`), since the app sits in a subfolder.
7. **Fullscreen comes from the manifest** (`"display": "fullscreen"`). Don't call `requestFullscreen()` for the app itself (a video player's own fullscreen button is fine).
8. **Every page carries the arcade's GoatCounter tag**, right before `</head>`:

   ```html
   <script data-goatcounter="https://paolosarcade.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>
   ```

9. **Every app has a Share button** (see "Share button").

## Folder layout

```
{{APP_SLUG}}/
├── index.html             markup + <style> + import map
├── app.js                 app code (an ES module), incl. service worker registration
├── sw.js                  caches the app shell and pinned libraries, leaves live data alone
├── manifest.webmanifest   installable + fullscreen
├── icon.svg  icon-192.png  icon-512.png  icon-maskable-512.png  apple-touch-icon.png
└── README.md              what the app uses from the internet + how to update
```

More local files are fine; each must be listed in `sw.js`. Don't start names with `_` (GitHub Pages' Jekyll step drops them unless the repo root has `.nojekyll`).

## Workflow

1. **Understand the app.** If it's an existing app, read all of it first. List every outside source it will use (libraries, APIs, streams, fonts) and check each one: no secret key needed, CORS allowed, free tier and terms fit a small public hobby site, attribution required or not. Tell the user up front if a source needs a key or a proxy.
2. **Write the files** from the templates, then the app itself.
3. **Design the icon** (see Icons).
4. **Run the static check and the online/offline test** (see Verify). Fix everything they report. Click through the main flow once, including speech and sharing.
5. **Let Paolo try a new app** in the repo's test folder, on his phone with real data, before it goes on the homepage (see Publish). Small changes to a live app don't need this.
6. **Publish** (see Publish), then give the address and the install steps in a short list.

## Templates

Copy the four files in `resources/template/` into the new app folder: `index.html`, `app.js`, `sw.js`, `manifest.webmanifest`. Replace every `{{PLACEHOLDER}}`; the static check fails if any `{{` is left.

| Placeholder | What to put |
|---|---|
| `{{APP_NAME}}` | Full name, shown in the install prompt and app switcher |
| `{{SHORT_NAME}}` | Name under the home-screen icon, max ~12 characters |
| `{{APP_SLUG}}` | Folder name, cache prefix and storage prefix, kebab-case |
| `{{DESCRIPTION}}` | One short sentence about the app |
| `{{THEME_COLOR}}` / `{{BG_COLOR}}` | Status bar / splash colour, usually the app's background |
| `{{ORIENTATION}}` | `portrait`, `landscape` or `any` |
| `{{LANG}}` | Language code of the app's text (`en`, `it`, `de`, ...); speech uses it too |

### About `sw.js`

List every local file in `FILES`, and bump `VERSION` on each update. Why this shape: the app's own files are network-first, so a push reaches the phone on the next open. Pinned library URLs never change, so they're cache-first, and the app opens fast and its code still starts without signal. Everything else isn't intercepted at all: a service worker sitting in front of API calls, live streams (`EventSource`, `fetch` streams) or audio/video breaks seeking and buffering, and caching API answers there would serve stale data. Add a host to `STATIC_HOSTS` only if every URL on it is version-pinned. Classic `<script src>` tags from a CDN need `crossorigin="anonymous"`, or the response is opaque and isn't cached.

### About `index.html`

The import map loads three.js as an example: change it to the libraries the app uses, or remove it (and the `import` line in `app.js`) if it uses none. The `#net` banner says there's no connection, and the `#boot` message with its 8-second timer replaces a blank page when the code never starts. Translate the banner and retry text into the app's language. Web fonts (Google Fonts with `&display=swap`) are allowed; always list system fonts after them so text still shows when they don't load.

### About `app.js`

The template registers the service worker, runs the offline banner, sets `window.appStarted = true` as its last line (which stops the boot timer, so keep it), and has these helpers:

- `store.get(key, default)` / `store.set(key, value)` prefix every `localStorage` key with the slug. All apps share about 5 MB.
- `getJSON(url, { ttl, timeout, keep })` fetches with a timeout and falls back to the last good answer. Pass `keep: false` for big answers.
- `installed` is true when running as the installed app.

Every place that calls `getJSON` or `fetch` catches the error and shows a short message with a retry button. When showing kept data while offline, say how old it is ("Last updated 14:05").

## Text-to-speech

Use the phone's own voices through the Web Speech API: free, no key, nothing leaves the device on most phones, and it follows the language of the text. Voices differ per phone (an iPhone, a Samsung and a Pixel all sound different), so offer a voice picker and a speed slider in settings when speech is central to the app, and remember the choice.

Copy `resources/speech.js` into the app. It gives `speak(text, { lang, rate, pitch })`, which resolves when the line is finished, and `stopSpeaking()`. Keep its workarounds, since each one fixes a real phone problem: voices load late, Chrome stops after about 15 seconds (so it speaks sentence by sentence), `onend` doesn't always fire on Android, and iPhones need speech unlocked by a first tap.

- Give a mute toggle (stored as `muted`) and a stop button while it speaks.
- To read text in another language than the page (a quiz in several languages), pass `lang` per call; if the phone has no voice for it, `pickVoice` returns null and the phone uses its default, so show the text too.
- Speech recognition (talking to the app): `const SR = window.SpeechRecognition || window.webkitSpeechRecognition;`. Works in Chrome, Edge and Safari, not Firefox; audio goes to Google's or Apple's servers; it needs microphone permission and a tap to start. Feature-detect and hide the mic button when `SR` is missing.
- Higher-quality cloud voices need a secret key, so see point 1 and ask first.

## Streaming and live content

- **APIs:** prefer keyless, CORS-enabled ones (e.g. Wikipedia/Wikimedia REST, Open-Meteo, Radio Browser for internet radio). Respect rate limits: cache answers (`getJSON` ttl), debounce search-as-you-type, and never poll faster than the data changes. Show the source's attribution where its terms ask for it (OpenStreetMap maps, Wikipedia text).
- **Streamed text** (chat-like or long answers): read `res.body.getReader()` with a `TextDecoder` and append as chunks arrive; or `EventSource` for server-sent events. Close streams on `visibilitychange` (hidden) and reconnect with a growing delay when back.
- **WebSockets:** reconnect with backoff (1 s, 2 s, 4 s ... max 30 s), and close when hidden.
- **Audio/video:** a plain `<audio>`/`<video>` with a remote `src`; HLS (`.m3u8`) plays natively on iPhone and needs `hls.js` (pinned) elsewhere. Start playback from a tap, since phones block autoplay with sound. Add `navigator.mediaSession` metadata and play/pause handlers so lock-screen controls work. Only add `crossorigin="anonymous"` when the audio feeds the Web Audio API (visualisers), and only if the source sends CORS headers, or it won't play.
- **Music and video from other people:** use official embeds (YouTube iframe API, Spotify/Deezer embeds) or APIs that provide preview clips, under their terms. Don't download or re-host copyrighted audio or video into the repo.
- **Maps:** Leaflet (pinned) with OpenStreetMap tiles is fine for light use with the attribution shown; heavy use needs a tile provider.

## Online libraries

- Load from jsDelivr with exact versions. Prefer ES modules through the import map; a library with only a classic build goes in a `<script src="..." crossorigin="anonymous" integrity="sha384-..." defer>` tag. Get the SRI hash from the same file in npm: `npm i <pkg>@<version>` in a scratch folder, then `openssl dgst -sha384 -binary node_modules/<pkg>/<path> | openssl base64 -A`.
- Keep it lean: a 600 KB library for one helper function makes a phone wait on mobile data. Use plain JS when it's a few lines.
- No Tailwind Play CDN (`cdn.tailwindcss.com`, a prototyping tool that's slow and unsupported for real sites) and no runtime JSX compiling (Babel standalone). An AI Studio / CodePen export built that way gets rewritten in plain HTML/CSS/JS, or with `htm` instead of JSX if React is really wanted.

## Phone defaults

- **Touch:** `touch-action: none` on canvases / drag areas, `-webkit-tap-highlight-color: transparent`, `user-select: none` on controls, buttons at least 44 px.
- **Back gesture:** in games, `history.pushState` on start and pause on `popstate`.
- **Screen on:** for games, timers and read-aloud, request `navigator.wakeLock.request('screen')` while active (in try/catch) and again on `visibilitychange`.
- **Sound effects:** Web Audio API, `AudioContext` created or resumed on the first tap; mute toggle remembered.
- **Vibration:** `navigator.vibrate?.(15)`, with an off switch.
- **Games:** move by elapsed time (`dt`), capped after the tab was hidden.
- **Mobile data:** load big media only on demand, and show sizes for anything over a few MB.

## Share button

Every app on Paolo's Arcade must have a **Share** button built in, and the static check fails without one.

- **Apps with an end screen** (games, quizzes, anything with a score or result): the button sits on that screen and shares a recap picture plus the app link.
- **Apps without one** (tools, readers, players): a small "Share ↗" button in the header or menu shares the app's name and link; if there's a natural thing to show off (a station playing, an article read, a picture made), include it in the text or as a picture.
- **The homepage card** gets its share button automatically from the arcade's `GAMES` list.

Build the recap picture when the end screen opens: draw it on a `<canvas>` (~1080 px wide, app colours and fonts, title, score, key details, app address at the bottom) and keep `canvas.toBlob(...)` as a promise, since building it inside the click can make the phone refuse the share sheet. Load web fonts first (`document.fonts.load(...)`). Images drawn from other sites taint the canvas unless they're loaded with `crossOrigin = 'anonymous'` from a source that sends CORS headers, so `toBlob` then fails: leave them out of the recap or load them that way.

**Phones get the system share sheet; computers get the app's own share panel, never the system window.** The Windows and macOS share windows take only the picture, lose the text and link, and often can't pass it to a chat. So when `matchMedia('(hover: hover) and (pointer: fine)')` matches, open a panel with a preview and the buttons Copy picture, Copy text + link, Download picture and More… (which opens the system window). It is also the fallback wherever `navigator.share` is missing or fails. Style it with the app's own colours and button classes, and write its wording in the app's language. When updating an older app that lacks the panel, add it then.

The code is ready to adapt: `resources/share.js` (`share()` and `sharePanel()`, with `GAME_URL` and `onComputer`) goes into `app.js`, and `resources/share.css` into the page's styles.

Put the link inside `text` too (WhatsApp drops `url` when a picture is attached). Test three cases in Playwright: on a phone (`is_mobile=True, has_touch=True`, `navigator.share`/`canShare` stubbed) the PNG and link reach the share sheet and no panel opens; on a computer (1280 px, share stubbed too) the panel opens, the system sheet stays shut, and Copy picture, Copy text + link and Download all work (grant `clipboard-read` and `clipboard-write`, use `http://localhost`); with `navigator.share` missing, the panel opens.

## Icons

The arcade has one icon style, **Candy Tile**, with a generator in the repo: `icons/make_icons.py`, rules in `icons/STYLE-GUIDE.md`. Read the style guide first, then:

1. Write a glyph function `g_<app>(k, a)` in `icons/make_icons.py` following the guide: one bold idea, inside the safe circle (radius 200), white or dark ink chosen by the generator, glass fills via `T()`, cut-outs in the tile colour `a`, no `<text>`.
2. Add `('<slug>', '<homepage card colour>', g_<app>)` to `APPS`, using the same colour as the app's `color` in the homepage `GAMES` list.
3. Run `python scripts/build_icons.py <repo folder> <slug>`. It calls the generator, and draws with Chrome when `rsvg-convert` isn't installed (the usual case on Windows). It writes the five icon files into `<repo>/<slug>/`, plus `icons/<slug>.svg` for the homepage card and a refreshed `icons/style-guide.png`. For an app that is only in `test/`, move the five icon files to `test/<slug>/` afterwards.
4. Look at `icon-512.png` and the 48 px picture it prints the path of, next to a couple of existing icons, before moving on.

## Verify

Run both from this skill's folder. Don't hand over an app that fails either one.

1. **`python scripts/check_app.py <app folder>`** reads the files: placeholders, http:// addresses, unpinned libraries, secret keys, absolute paths, Netlify leftovers, manifest and icons, the service worker, storage prefixes, GoatCounter, the Share button, the offline message and the speech basics. It must print `PASS: static check`. When updating an old app, compare with a run on the untouched version and don't introduce new failures. Its `outside hosts used` note is the list of sources to name in the README and to Paolo.
2. **`python scripts/online_test.py <app folder> [scratch folder] [mocks.json]`** serves the app the way GitHub Pages will, loads it at phone size with speech stubbed (spoken lines land in `window.__spoken`) and GoatCounter blocked (test runs never count as visits), checks that it loads without errors, doesn't go fullscreen by itself and leaves another app's cache alone, then cuts the network and checks that the page still shows something, says it's offline and throws no uncaught errors. Look at `online.png` and `offline.png` in the scratch folder afterwards (the system temp folder by default).

Run it live first. If a CDN or API can't be reached from here (a sandbox or company network), write a `mocks.json`: install the pinned library with `npm i <pkg>@<version>` and map its CDN address to `node_modules/<pkg>/`, and save a small realistic sample answer for each API. Paths in it are relative to the `mocks.json` file.

```json
{ "https://cdn.jsdelivr.net/npm/three@0.187.0/**": "node_modules/three/",
  "https://en.wikipedia.org/api/rest_v1/page/summary/**": "wiki.json" }
```

Mocks only prove the app handles that shape of answer, so tell Paolo which sources were mocked and still need a first real try.

Then click through the main flow with Playwright or the built-in browser (play a round, press read-aloud, press Share with `navigator.share` stubbed). Block `gc.zgo.at` and `*.goatcounter.com` when testing a live address, so it isn't counted as a visit. Real voices, real streams and installed fullscreen mode need a try on the phone.

## Publish

One folder per app, with a showcase `index.html` at the repo root listing them.

**When to ask Paolo.** Small changes to an app that's already live: push straight away, without asking (his standing preference). A new app, or a big change to a live one: let him try it first and wait for his go. A push to `main` is live for everyone within a minute or so.

1. **Trying it first:** offer to put it in the test folder. That address is public too, just not linked from the homepage, so do it only once he agrees: copy the folder to `test/{{APP_SLUG}}/`, commit, push, and give him `https://paul1909.github.io/test/{{APP_SLUG}}/` to open on his phone. No homepage card. For a look on the computer without putting anything online, run `python -m http.server 8000` in the repo root and use `http://localhost:8000/{{APP_SLUG}}/` on the computer.
2. **Going live:** put the folder at `{{APP_SLUG}}/` in the repo root, replacing the old copy, and remove the `test/` copy. Keep the empty `.nojekyll` file in the repo root.
3. **Homepage card, for a new app:** the comment above `const GAMES = [` in the root `index.html` explains every field. Add a block at the top of the list: `title`, `emoji` (only a fallback), `desc`, `desc_it`, `url: "./{{APP_SLUG}}/"`, `added` (today, YYYY-MM-DD), `cat` (`"game"`, `"tool"` or `"misc"`: misc is for toys, experiments, pranks and retro things; pick the closest, and ask Paolo if it could go either way), `tags`, `color`. The homepage is in English and Italian, so `desc_it` is required, and `title_it` too if the name changes. A brand-new tag also needs a line in `TAG_IT`. Say in the description or a tag if the app needs internet. Name-that-song games don't get their own card: they go inside the Jukebox (read `jukebox/README.md`). The card's share button, like button and icon appear by themselves. Leave the homepage's own GoatCounter tag in place.
4. **Commit and push:** commit with a short message ("Add Atomic Chess", "Dots and Lines v4: new colours"), then `git pull --rebase`, then push to `main`. If the push is refused because of sign-in, stop and ask Paolo to sign in to GitHub on this computer; never ask him to paste a password or token into the chat.
5. **Check it's live:** wait about a minute, open the address, and make sure the new version shows. Then give him the address.

Install steps to give Paolo (also in the app's README, along with the outside sources it uses):

- Android: open the address in Chrome → ⋮ → **Add to home screen** → **Install**. It opens fullscreen from the icon.
- iPhone: Safari → Share → **Add to Home Screen**.
- It needs internet for its content; without signal it shows a message (and the last loaded content where it keeps one).

**Updating later:** change the files, bump `VERSION` in `sw.js`, and when a library version changes, update the URL in the import map (the new URL is cached fresh). When an icon changes, rerun `scripts/build_icons.py <repo folder> <slug>`. The phone picks up the new version the next time the app opens online (a second open may be needed).