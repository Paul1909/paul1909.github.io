# Diana's Nonogram Studio

Play, draw, solve and print nonograms (picture logic puzzles, also called Picross or Griddlers) of any size up to 200 × 200. Part of Paolo's Arcade. Works offline once opened.

- **Random puzzle**: pick a size and difficulty; every puzzle has exactly one answer (Easy and Medium are solvable line by line, Hard may need trial and error). Grids over ~60 may occasionally have more than one answer; any picture that fits the clues wins.
- **Draw your own**: paint a picture (or turn a photo into one), live clues, **Test** checks it has one answer and marks ambiguous cells in orange, then play, save, print or send it.
- **Solve from clues**: type the row and column numbers of any nonogram (from a magazine, a book…) and get the picture, with a warning if there's more than one answer or a typo.
- **My puzzles**: everything you played, drew or solved, with progress, plus a starter pack of 7 small pictures.
- **Print / PDF**: any puzzle as a PDF (A4 or US Letter, wide puzzles go landscape) with an optional solution page; **Print a puzzle book** makes up to 30 new puzzles with the answers at the end. Download, share or print directly.
- **Share**: Share ↗ on the home screen sends the app link; after solving, Share sends a recap picture; **Challenge a friend** sends a link that opens the same puzzle plus a picture of the empty grid.

Playing: tap to fill, switch to ✕ to mark empty cells, drag along a line (the corner shows the length), two fingers to zoom and move. Mouse: right-click crosses, wheel zooms, Ctrl+Z / Ctrl+Y undo/redo, X swaps tool.

## Files

| File | What it is |
|---|---|
| `index.html` | markup + styles |
| `app.js` | the app: screens, the board (canvas), library, sharing, printing |
| `solver.js` | clues, line solver, full solver (logic + guessing), puzzle generator |
| `worker.js` | runs the solver/generator in the background so the page never freezes |
| `pdf.js` | page layout and a small hand-written PDF writer (no library); also SVG for printing |
| `sw.js` | offline cache |
| `manifest.webmanifest` | install + fullscreen |
| icons | made by `icons/make_icons.py` |

Saved puzzles live in this browser's storage under the `nonogram-studio:` prefix. Shared links carry the puzzle in the address (`#p=WxH.<bits>.<title>`).

## Install

- Android: open the address in Chrome → ⋮ → **Add to home screen** → **Install**. It opens fullscreen from the icon.
- iPhone: Safari → Share → **Add to Home Screen**.
- Open it once while online. After that it works offline.

## Updating

Change the files, bump `VERSION` in `sw.js`, push. When the icon changes, rerun `python3 icons/make_icons.py nonogram-studio` from the repo root.
