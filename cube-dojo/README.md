# Cube Dojo

A 3×3×3 cube in 3D. **Play** it, **Solve** your real one, **Learn** the moves and what sequences do when you repeat them. Works offline.

| File | What it is |
|---|---|
| `index.html` | Page and styles |
| `app.js` | Screens and buttons |
| `view3d.js` | 3D cube, camera, arrows, touch (three.js) |
| `cube.js` | Cube maths: moves, order of a sequence, what it changes, validity check |
| `solver.js` | Two-phase solver, runs in a worker |
| `scan.js` | Reads a real cube with the camera |
| `method.js` | The beginner's method: 8 steps that solve any cube, and what to do next at each one |
| `lessons.js` | Names of the steps and the list of sequences: add one line to add one |
| `share.js` | Share button and pictures |
| `three.min.js` | three.js r188, only the parts used |
| `rubik.woff2` | Rubik font (OFL) |

**Install:** Android: Chrome → ⋮ → Add to home screen → Install. iPhone: Safari → Share → Add to Home Screen. Open it once online; after that it works offline.

**Update:** change files, raise `VERSION` in `sw.js`, push.

Keyboard: `r l u d f b m e s x y z`, Shift for the reverse, Ctrl+Z to undo.
