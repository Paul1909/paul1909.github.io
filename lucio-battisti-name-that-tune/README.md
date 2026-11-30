# Indovina la canzone: Lucio Battisti

Ascolta 15 secondi di una canzone di Lucio Battisti e scegli il titolo giusto fra 4 prima che scada il tempo.
10 round a partita, fino a 200 punti a round (50 per la risposta giusta + 10 per ogni secondo rimasto).
Variante del Name That Tune Queen / Backstreet Boys (`../queen-name-that-tune/`), stesso motore, interfaccia in italiano e skin anni '70.

Livelli: Facile (i grandi successi), Medio (singoli meno noti e brani degli album), Difficile (chicche e gli album "bianchi" con Panella).

## What it uses from the internet
- iTunes Search API (JSONP, no key), Italian store, to find the 30-second Apple Music previews.
- The previews stream from Apple while you play; nothing is downloaded into this repo. Each answer links to the song on Apple Music.
- GoatCounter visitor counter.
The app opens offline, but the clips need an internet connection.

## Files
- `index.html`: screens and styles
- `app.js`: game logic, Apple preview lookup, timer, scoring, share picture
- `songs.js`: the song pools for Facile / Medio / Difficile (titles Apple doesn't have are skipped)
- `sw.js`: offline cache for the app files
- `manifest.webmanifest` + icons: installable, fullscreen

## Install on a phone
- Android: open the address in Chrome → ⋮ → **Add to home screen** → **Install**.
- iPhone: Safari → Share → **Add to Home Screen**.

## Updating
Change the files, bump `VERSION` in `sw.js`, push.
