# Paolo's Jukebox

All the name-that-tune games in one place, inside Paolo's Arcade:
https://paul1909.github.io/jukebox/

| Code | Game | Folder |
|---|---|---|
| A1 | Name That Tune: Queen Edition | `queen/` |
| A2 | Name That Tune: Backstreet Boys Edition | `backstreet-boys/` |
| A3 | Name That Tune: Aerosmith Edition | `aerosmith/` |
| A4 | Name That Tune: Genesis Edition | `genesis/` |
| B1 | Indovina la canzone: Lucio Battisti | `lucio-battisti/` |

The games moved here from the repo root in Dec 2026. Their old addresses
(`/queen-name-that-tune/` etc.) keep a tiny redirect page plus a service worker that
removes the old offline copy, so shared links and installed icons still land on the game.
Best scores carry over (same browser storage keys).

## Files (this folder)
- `index.html`: the jukebox page and its styles
- `app.js`: the record list (`RECORDS`), best scores, visit counts, share button, stats events
- `sw.js`: offline cache for this page only (each game has its own)
- `manifest.webmanifest` + icons: installable, fullscreen. Icon made with `icons/make_icons.py jukebox`

## Adding a record
1. Copy a game folder to `jukebox/<artist>/` and change its `songs.js`, texts, colours,
   the `APP` names in `app.js` and `sw.js`, and the `jukebox-<artist>-` event prefix in `track()`.
2. Add a glyph + `('jukebox/<artist>', '<colour>', g_<artist>)` to `icons/make_icons.py` and run it.
3. Add a block to `RECORDS` in `app.js`, add `./<artist>/icon-192.png` to `sw.js` and bump its `VERSION`.
4. Add it to the `inside` list of the Jukebox card in the arcade's `index.html` (views, likes, growth log).

## GoatCounter stats (paolosarcade.goatcounter.com)
Page visits are counted as usual (`/jukebox/`, `/jukebox/queen/`, ...). On top of that, these
events are sent (type `jukebox-` in the dashboard's filter box to see only them):

| Event path | When |
|---|---|
| `jukebox-hub-pick-<game>` | a record is tapped on the jukebox page |
| `jukebox-hub-share` | the jukebox page is shared |
| `jukebox-<game>-start-<level>` | a game starts (easy / medium / hard) |
| `jukebox-<game>-finish-<level>` | a game is played to the end |
| `jukebox-<game>-score-<n>of10` | how many songs were right at the end |
| `jukebox-<game>-quit` | someone leaves halfway |
| `jukebox-<game>-play-again` | "Play again" on the results screen |
| `jukebox-<game>-share` | a score is shared |
| `jukebox-<game>-apple-music` | a song link to Apple Music is opened |
| `jukebox-<game>-clip-failed`, `-error-apple-unreachable`, `-error-few-previews` | song previews not loading (time to check `songs.js`) |
| `jukebox-…-launch-installed`, `-installed` | opened from / added to a home screen |

Every game is counted (not only the first per visitor). Shared links end in `#shared`,
so visits from them show up under Referrers as **shared-link**.
