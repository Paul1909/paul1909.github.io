# Kawaii Maker

Make cute animals, people and objects, Mii-style: 64 animals (30 cat and dog breeds), people, 63 objects, hair, outfits, 18 poses, places, group scenes, colouring pages and sounds. Works offline. Everything is drawn in code, so there are no picture or sound files.

| File | What it holds |
|---|---|
| `art-face.js` | drawing helpers, eyes, eyebrows, noses, mouths, cheeks, beards, glasses |
| `art-animals.js` | ears, horns, snouts, patterns, tails, the animal and breed lists |
| `art-wear.js` | hair, hats, clothes, shoes, things to hold |
| `art-objects.js` | the objects |
| `art-rig.js` | poses, body proportions, `K.svg(character)` |
| `art-places.js` | backgrounds |
| `sound.js` | voices and effects (Web Audio) |
| `app.js` | home, editor, photo helper, scenes, sharing |

- To add an object: copy one `ob(...)` line in `art-objects.js`. To add an animal: copy one `A(...)` line in `art-animals.js`. Both then show up in the app by themselves.
- Characters and scenes are saved on the device only (`localStorage`, keys `kawaii-maker:*`). Photos opened in the editor are never saved or sent.
- After any change, raise `VERSION` in `sw.js`.

Install: Android: open in Chrome, ⋮, **Add to home screen**, **Install**. iPhone: Safari, Share, **Add to Home Screen**. Open it once online, then it works offline.
