# Name That Tune: Genesis Edition

Part of Paolo's Jukebox (`../`). Hear a 15-second clip of a Genesis song and pick the right title
from 4 options before the timer runs out. 10 rounds per game, up to 200 points a round
(50 for the right answer + 10 for every second left). Light skin with stage-light beams, same engine as
the Aerosmith edition (`../aerosmith/`), plus a share panel for computers.

Eras: With Gabriel (1967–75), After Gabriel (1976–97), All songs. Each has its own three levels and best scores.

Levels: Easy (the radio hits), Medium (singles and album favourites), Hard (deep cuts from 1968 to 1997).

Song previews are streamed from Apple Music through the iTunes Search API while you play
(nothing is downloaded into this repo). Each answer links to the song on Apple Music.
The app itself opens offline, but the clips need an internet connection.

## Files
- `index.html`: screens and styles
- `app.js`: game logic, Apple preview lookup, timer, scoring, share picture, GoatCounter events (`jukebox-genesis-…`)
- `songs.js`: the song pools per era and level (titles Apple doesn't have are skipped)
- `sw.js`: offline cache for the app files
- `manifest.webmanifest` + icons (made with `icons/make_icons.py jukebox/genesis`): installable, fullscreen

## Install on a phone
- Android: open the address in Chrome → ⋮ → **Add to home screen** → **Install**.
- iPhone: Safari → Share → **Add to Home Screen**.

## Updating
Change the files, bump `VERSION` in `sw.js`, push.
