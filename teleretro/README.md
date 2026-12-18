# TeleRetro

An original 80s-style teletext for Paolo's Arcade: a 40×25 teletext screen that fills the display, plus a chunky remote control (keypad, P+/P−, sub-pages, coloured fastext keys, HOLD, REVEAL, SIZE, MUTE).
Pages are numbered and tappable. Deep links work: `.../teleretro/#308` opens Liguria.

## Pages
100 index · 101 on this day · 102 born today · 103 observances · 199 guide and sources
200 markets · 201 euro rates · 202–205 EUR/CHF, USD, GBP, JPY charts
300 weather Italy · 301–320 regions (308 Liguria) · 330 Europe
400 earthquakes in Italy · 500 sun and moon · 600 clock · 601 calendar · 700 quiz · 800 test page

## What it uses from the internet (all keyless, CORS-enabled)
- Open-Meteo (`api.open-meteo.com`), weather, sunrise and sunset, CC BY 4.0 (credited on each page)
- Frankfurter (`api.frankfurter.dev`), ECB reference rates
- INGV (`webservices.ingv.it`), earthquakes; fallback USGS (`earthquake.usgs.gov`)
- Italian Wikipedia (`it.wikipedia.org` API), the day's page, CC BY-SA (credited)
- GoatCounter visitor counter

The VT323 font is bundled in `fonts/` (SIL Open Font License, see `fonts/OFL.txt`). No API keys anywhere.
Without signal the app shows a red banner and keeps the last loaded data; pages never seen before show "NESSUN SEGNALE" with a retry key.
Not affiliated with any broadcaster.

## Install
- Android: open the address in Chrome → ⋮ → **Add to home screen** → **Install**. Opens fullscreen.
- iPhone: Safari → Share → **Add to Home Screen**.

## Updating
Change the files, bump `VERSION` in `sw.js`, rerun `python3 icons/make_icons.py teleretro` if the icon changes.
