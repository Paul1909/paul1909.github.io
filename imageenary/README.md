# Imageenary

An open-world 3D adventure made from paper drawings. Choose Lampy, Angel or Flyer, cross the jungle, fly the spaceship past the purple aliens, open the doors of the golden castle and beat Key.

Everything is built in code from the design document and the four drawings. The drawings themselves appear in the hero menu, the story and the recap picture.

Created by Sofia and Patricia.

## Controls
- Phone (sideways): left thumb walks or steers, right thumb attacks, uses the special power and jumps.
- Computer: WASD or arrows, mouse aims, left click or J attacks, right click / Shift / K special, Space jumps, P or Esc pauses.
- **Guide arrow** (hero screen or pause menu): turn it off to explore with no arrow and no goals on the map.

## Files
- `index.html`: screens, HUD and styles
- `app.js`: menus, input, map, saving, recap picture, sharing
- `game.js`: heroes, animals, rats, key trees, doors, Key
- `space.js`: the flight
- `world.js`: jungle, village and castle
- `models.js`: characters; `toon.js`: ink outlines and shading; `fx.js`: effects; `audio.js`: sounds and music (made in the browser)
- `art/`: cut-outs of the drawings; `fonts/`: Londrina Solid and Patrick Hand SC (OFL); `three.min.js`: three.js r187
- `sw.js`, `manifest.webmanifest`, icons: offline install

Balance is at the top of `game.js` (`HEROES`, `DIFF`, `FOE`); waves are at the top of `space.js`.

## Install
- Android: open the address in Chrome → ⋮ → **Add to home screen** → **Install**.
- iPhone: Safari → Share → **Add to Home Screen**.
- Open it once while online. After that it works offline.

## Update
Change the files, raise the number in `VERSION` in `sw.js`, push.
