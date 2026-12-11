# Conway's Game of Life

Part of Paolo's Arcade: https://paul1909.github.io/game-of-life/

Drag famous shapes (gliders, spaceships, oscillators, guns, methuselahs) from the tray onto the board,
combine as many as you like, then press play. Speed slider from ½ to 240 generations a second,
an illustrated rules page, an animated lexicon of 30 shapes, and a Share button that sends a picture
plus a link carrying your board (`#rle=...`), so friends open exactly what you built.

## Files

| File | What it is |
|---|---|
| `index.html` | markup, styles, rules + lexicon pages |
| `app.js` | the simulation, board, drag and drop, share, settings |
| `patterns.js` | the lexicon: every shape with its description (cells as `O` / `.` rows) |
| `sw.js` | offline cache |
| `manifest.webmanifest` | install + fullscreen |
| `icon*.png`, `icon.svg`, `apple-touch-icon.png` | made by `icons/make_icons.py game-of-life` |

## Install on a phone

- Android: open the address in Chrome → ⋮ → **Add to home screen** → **Install**. It opens fullscreen from the icon.
- iPhone: Safari → Share → **Add to Home Screen**.
- Open it once while online. After that it works offline.

## Updating

Change the files, bump `VERSION` in `sw.js`, push. To add a shape, add an entry to `patterns.js`
(id, name, cat, tag, info, rows). For a new icon, rerun `python3 icons/make_icons.py game-of-life`.
