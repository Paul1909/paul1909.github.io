# Frostfire

Fly a bright red starship at up to 1000 km/h through an endless ice canyon. Blast the glowing ice, red mines and falling rocks with twin laser cannons (no auto-aim: aim with the crosshair), dodge the dark ice (pillars, bridges, frozen wrecks), brush along the walls (no damage) to charge your boost, and boost to smash straight through small ice.

No fog, so you see the whole canyon ahead. The first 2 km are gentle; then four zones loop and get faster and busier: Glacier Gorge → Crystal Caves → Aurora Rift → Frozen Graveyard.

## Controls
- Phone: drag on the left to steer, hold **FIRE**, tap **BOOST** (when the bar glows).
- Computer: WASD / arrows steer, Space or click fires, Shift boosts, P pauses.
- Options: sound, music, auto-fire, invert up/down, vibration.

## Files
- `index.html` – screens, HUD and styles
- `app.js` – the whole game (three.js scene, canyon generator, lasers, explosions, synth audio, share)
- `three.min.js` – three.js r187 + post-processing (same bundle as Rally Havoc), loaded as a module
- `fonts/` – Orbitron 900 (OFL)
- `sw.js`, `manifest.webmanifest`, icons – offline install

## Install
- Android: open the address in Chrome → ⋮ → **Add to home screen** → **Install**. It opens fullscreen.
- iPhone: Safari → Share → **Add to Home Screen**.
- Open it once while online; after that it works offline.

## Updating
Change the files, bump `VERSION` in `sw.js`, push. For the icon, edit `g_frostfire` in `icons/make_icons.py` and run `python3 icons/make_icons.py frostfire`.
