# Frostfire

Fly a bright red starship at up to 1000 km/h through an endless canyon. Pick a track: **Ice**, **River** (fly low over the rapids), **Desert** or **Jungle**; each has four zones that loop (all in daylight: open canyon, bright caves and two more canyons). Blast anything that glows, red mines and falling rocks. The twin laser cannons fire dead straight and drain the laser bar, which refills when you let go. Six homing missiles hang under the wings (3 per side): each locks on and blasts everything around it—including dark rock towers, horizontal bridges, ledges, and wrecks. Dodge the dark rock when out of missiles, brush along the walls (no damage) to charge your boost, and boost to smash straight through small stuff.

The hull does not repair itself. Every 1–1.4 km a see-through **power-up wall** blocks the canyon, split in two: steer left or right at the right moment to fly through the side you want. **+6 MISSILES** refills the rack, **HULL 100%** repairs fully, **LASER OVERDRIVE** fills the laser and gives 6 s of free fire. The two choices on offer depend on what you need. After a hit you have a moment of invulnerability (the ship blinks).

No fog, so you see the whole canyon ahead. The first 2 km are gentle; then the zones loop and get faster and busier.

- Ice: Glacier Gorge → Blue Ice Caves → Sunlit Icefall → Frozen Graveyard
- River: Rapids Gorge → Grotto Falls → Sunset Bend → Golden Rapids
- Desert: Red Mesa → Glowing Caves → Slot Canyon → White Sands
- Jungle: Rainforest Gorge → Emerald Caves → Temple Ruins → Sunny Highlands

Best scores are kept per track.

## Modes and difficulty
- **Infinite**: the canyon never ends; the zones loop and it keeps getting faster and busier.
- **Track**: one 10.4 km lap of the four zones to a checkered finish gate, with a time, a best time and a finish bonus.
- **Easy** (fewer obstacles, lower top speed, softer hits), **Hard** (the original balance), **Insane** (busier, faster, harder hits). Best scores are kept per track, mode and level.

## Controls
- Phone: drag on the left to steer, hold **FIRE**, tap **MISSILE**, tap **BOOST** (when the bar glows).
- Computer: WASD / arrows steer, Space or click fires lasers, E or right-click fires a missile, Shift boosts, P pauses, Enter flies again.
- Options: sound, music, auto-fire, invert up/down, vibration.

## Files
- `index.html` – screens, HUD and styles
- `app.js` – the whole game (three.js scene, canyon generator, lasers, missiles, pickups, explosions, synth SFX, music player, share)
- `models.js` – ship tail plate and wing missiles, flying missile and the three pickups (built from three.js shapes)
- `logo.svg` – the start-page wordmark
- `music-intro.mp3` – intro page music (*Brass and Synthesizers*)
- `music-track.mp3` – in-game track music (*Crown of Circuitry*)
- `three.min.js` – three.js r187 + post-processing (same bundle as Rally Havoc), loaded as a module
- `fonts/` – Orbitron 900 (OFL)
- `sw.js`, `manifest.webmanifest`, icons – offline install

## Install
- Android: open the address in Chrome → ⋮ → **Add to home screen** → **Install**. It opens fullscreen.
- iPhone: Safari → Share → **Add to Home Screen**.
- Open it once while online; after that it works offline.

## Updating
Change the files, bump `VERSION` in `sw.js`, push. For the icon, edit `g_frostfire` in `icons/make_icons.py` and run `python3 icons/make_icons.py frostfire`.
