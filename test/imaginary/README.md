# Imaginary

A first playable adventure for Paolo's Arcade. Pick Lampy, Angel or Flyer, wake in the ruined village, cross the jungle, fly the spaceship, and face Key in the castle.

This is the try-it copy at `test/imaginary/`. It is not on the homepage.

## How to play
- **Phone:** drag the left stick to move. Tap **Hit** to attack, **Skill** for your hero's special, and **Jump** near a river or a key tree. In the spaceship, **Hit** fires lasers and **Bomb** launches one of 5 torpedoes.
- **Computer:** WASD or arrows move, Space or J attacks, K uses the skill, L jumps, kicks a tree, or fires a torpedo. Esc or P pauses.

## Heroes
- **Lampy (M):** shoots lightning with splash burn. A cloud can absorb one hit, then needs 5 seconds to recharge.
- **Angel (M):** shoots crowns. Tuck the wings to form a shield.
- **Flyer (F):** tails hit like spikes up close. From farther away, blow wind. No shield.

## Story path
Village ruins → jungle (gorillas, cheetahs, rivers) → spaceship (purple aliens, enemy ships) → castle (soldiers, key trees, rat bodyguards, Key).

## Files
- `index.html` — screens, HUD, styles, GoatCounter
- `app.js` — game, sound, share
- `art/` — approved character pictures (Lampy, Angel, Flyer, angry gold Key)
- `sw.js`, `manifest.webmanifest`, icons — offline install

## Install
- Android: open the address in Chrome → ⋮ → **Add to home screen** → **Install**. It opens fullscreen.
- iPhone: Safari → Share → **Add to Home Screen**.
- Open it once while online. After that it works offline.

## Updating
Change the files, bump `VERSION` in `sw.js`. For the icon, edit `g_imaginary` in `icons/make_icons.py` and run `python3 icons/make_icons.py imaginary`.
