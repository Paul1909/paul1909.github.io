# L'albero di Patricia (Patricia's Tree)

The app's text is in Italian.

Patricia's pen drawing, in 3D. Drag to walk around it, pinch or scroll to zoom, tap anyone to see them up close. The pencil button shows her original.

- `art/`: her drawing (`drawing.webp`), a cut-out of each character (`cast.webp`), her signature
- `cast.js`: the characters (shape, pen lines, movement, place in the tree)
- `tree.js`: trunk, branches, crown, swing, wheat, paper floor
- `sdf.js`: the drawing kit (soft shapes, pen lines, marker and ink shading)
- `app.js`: camera, taps, sharing, offline
- `three.min.js`: three.js r188 (MIT), only the parts used here

A link can open one character directly, e.g. `#bear`, `#deer`, `#girl`.

Install: Android Chrome → ⋮ → Add to home screen → Install. iPhone Safari → Share → Add to Home Screen. Open it once online; then it works offline.

Update: change the files, raise `VERSION` in `sw.js`, push.
