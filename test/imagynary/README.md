# Imagynary

A 3D isometric kawaii anime action-adventure game built for Paolo's Arcade. Works 100% offline as an installable fullscreen PWA.

## Characters
- **Lampy (M)**: Shoots lightning bolts with splash burn damage. Floating cloud absorbs 1 hit and recharges over 5 seconds.
- **Angel (M)**: Throws high-damage crowns. Tucks wings inward to form a golden shield.
- **Flyer (F)**: Short-range spiky multi-tail strike and ranged wind gust knockback. Fastest hero, no shield.
- **Key (Villain)**: Ruler of the Golden Castle who throws explosive splash-damage keys.

## Acts
1. **The Jungle**: Wake up in your ruined village, jump across rivers, battle cheetahs and gorillas, and reach the Spaceship.
2. **Spaceship Flight**: Pilot the spaceship through waves of purple aliens using unlimited lasers and 5 splash-damage torpedoes.
3. **The Golden Castle**: Kick Key Trees to knock down golden keys, unlock doors, defeat Class A (red rat, 2 swords), Class B (black rat, black nunchucks), and Class C (3 twin karate rats), then face Key in the throne room!

## Files
- `index.html` — UI markup, responsive styles, and GoatCounter tag
- `audio.js` — Web Audio API synthesized sound effects
- `art.js` — Kawaii anime vector renderer for all characters, enemies, and props
- `game.js` — 3-Act game engine (isometric Acts 1 & 3 + space shooter Act 2)
- `app.js` — Service worker registration, scoped `localStorage`, touch/keyboard input, wake lock, and Share recap card
- `sw.js` — Offline cache (bump `VERSION` whenever files change)
- `manifest.webmanifest` — Installable fullscreen PWA manifest
- `icon.svg`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png` — Candy Tile icons

## Install on Phone
- **Android**: Open the address in Chrome → ⋮ → **Add to home screen** → **Install**. It opens fullscreen from the icon.
- **iPhone**: Safari → Share → **Add to Home Screen**.
- Open it once while online. After that it works offline.
