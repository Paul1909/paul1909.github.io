# Atlas of Plastic

An illustrated atlas of 50 polymers for Paolo's Arcade: history, uses, full and trade names, engineering data, processing and chemical resistance, and how to recycle each one. Built from Paolo's university course notes ("Materiali polimerici", Cap. 1, and the polymer summary tables), with typical literature values for materials the notes only list.

## Views
- **Atlas**: all materials as specimen tiles (clear / translucent / opaque like the material), by family, year, A–Z or resin code. Search and a daily specimen.
- **Material card**: Wikipedia photos, names and trade names, year and inventor, "did you know", history, uses, recycling (resin code, ISO marking, what to do, what it becomes), engineering data with position bars, processing, chemical resistance, pros/cons, repeat unit. Share button builds a picture card.
- **Timeline**: materials and milestones from 1839 to today.
- **Compare**: Ashby-style bubble chart of any two properties, with presets and a ranking.
- **Recycle**: resin codes 1–7, thermoplastics vs thermosets, ISO 1043 marking, recycling routes, sources.

## What it uses from the internet
- **Wikipedia Action API** (`en.wikipedia.org/w/api.php`, keyless, CORS via `origin=*`): the list of images on each material's article, with author and licence. The trimmed result is kept 7 days in `localStorage` (`atlas-of-plastic:pics:<id>`). Photos load from `upload.wikimedia.org` and are credited under each picture. Portraits of people are filtered out.
- **Google Fonts**: Fraunces, IBM Plex Sans, IBM Plex Mono (system fonts as fallback).
- **GoatCounter** visitor counter.

Everything else (all text and data) is in `data.js` and works offline once installed; only the photos need a connection.

## Corrections versus the course notes
The data table shows course values for PP, PE-LD, PE-HD, PVC, PS, ABS, PMMA, PTFE, PF, PA 6, PA 66, PC, PET and EP, except where a value was clearly a typo or a filled grade: HDPE melting point 160 → 130 °C, LDPE 120 → 110 °C, PA 66 density 1.38 → 1.14, epoxy modulus 13 → 3 GPa (unfilled). PTFE is described as a non-melt-processable thermoplastic rather than a thermoset. Notes on the cards say so where relevant (PVC Tg, PC expansion).

## Install
- Android: open the address in Chrome → ⋮ → **Add to home screen** → **Install**. It opens fullscreen from the icon.
- iPhone: Safari → Share → **Add to Home Screen**.

## Updating
Change the files, bump `VERSION` in `sw.js`. Data lives in `data.js` (one object per material). Icon: `icons/make_icons.py atlas-of-plastic` (glyph `g_plastic`).
