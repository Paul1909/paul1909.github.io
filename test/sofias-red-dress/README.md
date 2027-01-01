# Il vestito rosso di Sofia (Sofia's Red Dress)

The app's text is in Italian.

Sofia's drawing of a girl in a red dress, in 3D. Drag to walk around her, pinch or scroll to zoom, tap her to make her twirl, tap a shape to see it up close. The pencil button shows the original.

- `art/`: the drawing (`drawing.webp`) and a cut-out of the girl and each shape (`cast.webp`)
- `girl.js`: the girl, her dress and how she moves
- `shapes.js`: the eleven coloured shapes, traced from the drawing
- `floor.js`: the paper floor with its shadows
- `sdf.js`: the drawing kit (soft shapes, pen lines, marker shading), shared with Patricia's Tree
- `app.js`: camera, taps, sharing, offline
- `three.min.js`: three.js r188 (MIT), only the parts used here

A link can open one thing directly, e.g. `#girl`, `#blue`, `#red`.

Install: Android Chrome → ⋮ → Add to home screen → Install. iPhone Safari → Share → Add to Home Screen. Open it once online; then it works offline.

Update: change the files, raise `VERSION` in `sw.js`, push.
