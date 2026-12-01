# Name That Tune: Aerosmith Edition

Part of Paolo's Jukebox (`../`). Hear a 15-second clip of an Aerosmith song and pick the right title
from 4 options before the timer runs out. 10 rounds per game, up to 200 points a round
(50 for the right answer + 10 for every second left). Dark stage skin, same engine as the
Backstreet Boys edition (`../backstreet-boys/`), with the recap-picture share from the Battisti edition.

Levels: Easy (the radio classics), Medium (singles and album favourites), Hard (deep cuts from the 70s to today).

Song previews are streamed from Apple Music through the iTunes Search API while you play
(nothing is downloaded into this repo). Each answer links to the song on Apple Music.
The app itself opens offline, but the clips need an internet connection.

## Files
- `index.html`: screens and styles
- `app.js`: game logic, Apple preview lookup, timer, scoring, share picture, GoatCounter events (`jukebox-aerosmith-…`)
- `songs.js`: the song pools for Easy / Medium / Hard (titles Apple doesn't have are skipped)
- `sw.js`: offline cache for the app files
- `manifest.webmanifest` + icons (made with `icons/make_icons.py jukebox/aerosmith`): installable, fullscreen

## Install on a phone
- Android: open the address in Chrome → ⋮ → **Add to home screen** → **Install**.
- iPhone: Safari → Share → **Add to Home Screen**.

## Updating
Change the files, bump `VERSION` in `sw.js`, push.
