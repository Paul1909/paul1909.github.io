# Golden Shinkansen

An endless bullet train ride for Paolo's Arcade through a dreamlike Japan: flooded paddies that mirror the sky, golden rice, cherry blossom, cedars, torii in the lakes, tiled towns with a pagoda, tunnels and a great viaduct, from golden hour into the moonlit blue hour. Petals drift by day, paper lanterns rise after dusk. Eight views (director, drone, window seat, trackside, viaduct, tunnel, station, driver), speed up to 320 km/h, a horn, postcards to share.

Mount Fuji is drawn from its real figures (3,776 m, a 0.7 km summit, logarithmic flanks) as seen from 25 km. It is lit by the actual sun position, and the summit keeps the last red light after the land goes dark. The moon is about ten times its real size, but its phase follows from where the sun stands. Both are too far away to move, so each new camera finds them somewhere in view.

The stops are the 17 stations of the Tokaido Shinkansen in their true order (`src/line/world/layout.js`), there and back for ever. The seasons are mixed on purpose.

**Christmas mode** (the tree button, the switch on the first screen, the X key, or a link ending in `?xmas=1`): snow on the land and in the air, frozen lakes, strings of lights on the train, viaducts and streets, decorated trees along the line, and Santa with nine reindeer. The sound adds sleigh bells and the opening of "Jingle Bells" (James Lord Pierpont, 1857, public domain).

The landscape engine started from [The Golden Line](https://github.com/StarKnightt/golden-line) by Prasenjit (StarKnightt), MIT licence (`LICENSE.txt`). That ride needs WebGPU and a desktop graphics card. This one has a new WebGL 2 engine made for phones, and a Shinkansen of our own design instead of the steam engine.

- `app.js`: the ride, bundled and minified
- `worker.js`: builds the landscape in the background
- `LICENSE.txt`: The Golden Line's licence

The readable source and the build script are in `tools/golden-shinkansen/`.

## From the internet
- The font Zen Kaku Gothic New from Google Fonts, cached after the first visit; the phone's own font is used without it.
- GoatCounter visitor counter.

Everything else (including three.js 0.187.0, MIT licence) is in the folder, so the ride works offline after the first visit.

## Install
- Android: open the address in Chrome → ⋮ → **Add to home screen** → **Install**.
- iPhone: Safari → Share → **Add to Home Screen**.

## Updating
Change the source in `tools/golden-shinkansen/`, run `npm install` and `node build.mjs <app folder>` there, and bump `VERSION` in `sw.js`. Icon: `python3 icons/make_icons.py golden-shinkansen` from the repo root.
