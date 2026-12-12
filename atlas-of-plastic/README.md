# Atlas of Plastic

An illustrated atlas of 50 polymers for Paolo's Arcade: history, uses, full and trade names, engineering data, processing and chemical resistance, and how to recycle each one.

## Views
- **Atlas**: every material as a card with its photo (or a swatch that looks like the material: clear, frosted or solid), by family, year, A–Z or resin code. Search.
- **Material card**: 1–2 photos of the material, names and trade names, year and inventor, "did you know", history, uses, recycling (resin code, ISO marking, what to do, what it becomes), engineering data with position bars, processing, chemical resistance, pros/cons, repeat unit. Share builds a picture card with the photo.
- **Quiz**: 10 questions generated from the atlas data (`quiz.js`) at three levels: Easy (trade names, uses, recycling codes), Medium (history, inventors, families), Hard (engineering data, processing, fire behaviour). Best score per level is kept; the score screen shares a picture card.
- **Timeline**, **Compare** (Ashby-style bubble chart + ranking), **Recycle** (codes 1–7, thermoplastics vs thermosets, ISO marking, recycling routes).

## What it uses from the internet
With all 50 images bundled, the app needs the internet only for the web fonts and GoatCounter. The Commons/Wikipedia photo search below is kept as a fallback for materials not in `LOCAL_PICS` (none at the moment).

- **Wikimedia Commons API** (`commons.wikimedia.org/w/api.php`, keyless, CORS via `origin=*`): a title search per material, falling back to the images on its English Wikipedia article (terms in `PHOTO_TERMS` in `data.js`). The app drops diagrams, structures, people and "all sorts of plastics" pictures, prefers pellets/sheets/samples, and keeps the best 1–2. Result cached 90 days per material in `localStorage` (`atlas-of-plastic:ph2:<id>`). Photos load from `upload.wikimedia.org`, credited under each picture. The service worker keeps them in their own cache (`atlas-of-plastic-photos`, up to 160 images, kept across updates), and after the first open the app quietly fetches every material's thumbnail in the background (skipped in data-saver mode), so the atlas shows its photos offline.
- **Google Fonts**: Barlow, Barlow Condensed, IBM Plex Mono (system fonts as fallback).
- **GoatCounter** visitor counter.

All 50 materials (listed in `LOCAL_PICS`) use AI-generated sample images supplied by Paolo, hosted in `img/` and captioned "AI-generated image, not a photograph"; titles and fake product labels were cropped out. Plastics without a usable photo show a drawn illustration of the material sample (granules, sheet, film, foam, fibre, pipe, rubber, liquid) in its natural colour, from `illus.js` (`LOOK` table), labelled as an illustration. Known good files can be pinned per material in `PHOTO_PIN`.

All text and data are in `data.js` and work offline once installed, together with every photo already loaded.

## Install
- Android: Chrome → ⋮ → **Add to home screen** → **Install**.
- iPhone: Safari → Share → **Add to Home Screen**.

## Updating
Change the files, bump `VERSION` in `sw.js`. To steer a photo, edit the material's terms in `PHOTO_TERMS` (or words to avoid in `PHOTO_AVOID`). Icon: `icons/make_icons.py atlas-of-plastic` (glyph `g_plastic`).
