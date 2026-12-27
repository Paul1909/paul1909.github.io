# Patches (Toppe in Italian)

The folder, cache and saved data keep the original name `toppe`, so links, installs and saved games go on working.

Tile-laying game in English (default) and Italian for 1-4 players on one device, with optional computer players. Sew felt patches onto a blanket: each row shares a colour or a drawing. Works offline.

- `index.html`: the whole game (markup, styles, rules, computer players, drawing, sharing), in one file so an update can never mix versions
- `app.js`: only registers the service worker
- `chango.woff2`, `nunito.woff2`: fonts (SIL Open Font License)
- `sw.js`: offline cache. Raise `VERSION` after any change.

The game in progress is saved on the device (`localStorage`, key `toppe:partita`; language in `toppe:lang`). All texts are in `L` at the top of the script.

Install: Android: open in Chrome, ⋮, **Add to home screen**, **Install**. iPhone: Safari, Share, **Add to Home Screen**. Open it once online, then it works offline.
