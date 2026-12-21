# Dragon's Mine

An offline push-your-luck card game for 1–4 players (solo, pass-and-play, or vs. bots) on phone, tablet, or desktop.

## How to Play
- **The Board**: 9 mine rooms in a row. The **Dragon** starts at Room 1 (left), all **Miners** start in the middle at Room 5, and the **Exit** is at Room 9 (right).
- **On Your Turn**, choose one of two piles:
  1. **Mine Deck (Gold & Dragon)**: Draw as many cards as you dare! Each **Gold Nugget** (+1, +2, or +3) adds to your haul and lets you keep drawing or **Stop & End Turn** safely. If you draw a **Dragon** card, the dragon moves 1 room closer and your turn ends immediately.
  2. **Exit Deck (1 card max)**: Draw 1 exit strategy card — **+1 Step**, **+2 Steps**, **Swap Places** with another miner, or **All Miners +1 Step** — then your turn ends.
- **Escape or Burn**: Reach Room 9 to escape with all your gold. If the dragon reaches your room, you're burned and lose your gold! Highest escaped gold wins.

## Files
- `index.html` — Layout, styles, dialogs, and GoatCounter tag
- `app.js` — Game engine, AI bots, Web Audio sound effects, Canvas recap generator, Share panel, and service worker registration
- `sw.js` — Scoped offline cache (`dragons-mine-v1`)
- `manifest.webmanifest` — Installable fullscreen PWA manifest
- `icon.svg`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png` — Candy Tile arcade icons

## Install on a Phone
- **Android**: Open the address in Chrome → ⋮ → **Add to home screen** → **Install**. It opens fullscreen from the icon.
- **iPhone**: Open in Safari → Share → **Add to Home Screen**.
- Open it once while online; after that it works completely offline.

## Updating
Edit the files, bump `VERSION` in `sw.js`, and push to `main`.
