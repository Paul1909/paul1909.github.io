# Imaginaree — The Stolen Dawn (test edition)
An original 3D adventure inspired by Sofia and Patricia's character drawings and handwritten design document. Choose Lampy, Angel or Flyer, recover three sun fragments from jungle guardians, pilot the spaceship, unlock the Golden Castle and face Key. Treasure chests and hidden Easter eggs are optional.
 
## Play
- Landscape phone: left thumb moves or steers; right buttons attack/skill/jump/use. Hold Attack. In space, steer toward alien craft and fire lasers; five torpedoes are available.
- Computer: WASD/arrows, J attack, K special, Space jump, E interact, Escape pause.
- Easy, Normal and Hard; checkpoint progress is scoped to this app. On the title screen Continue restores the latest checkpoint. No online gameplay, account or server needed.
- Android: open in Chrome, menu → Add to home screen → Install. iPhone: Safari → Share → Add to Home Screen. Open online once to cache the app. The test copy lives at /test/imaginaree/ and isn't on the homepage.

## Files
- app.js: app flow, PWA, touch/keyboard, checkpoints, menu/HUD/share.
- models.js: original 3D characters, meshes and animation.
- world.js: authored jungle and castle with seeded decorative geometry.
- adventure.js: ground combat, objectives, items and boss logic.
- flight.js: first-person flight and enemy waves.
- audio.js: layered procedural effects, sound controls and original generated soundtrack playback.
- audio/explore.ogg, audio/action.ogg: original instrumental tracks generated for this game.
- three.min.js: bundled Three.js r187, MIT, reused from the existing Arcade infrastructure.
- manifest.webmanifest, sw.js, Candy Tile icons: offline install.

## Development
The experience is designed for a short complete adventure; actual duration depends on difficulty and exploration. This is a test build; balancing, physical Android GPU performance and playtime remain subject to hands-on testing. Source files are plain ES modules, no build step. Increment VERSION in sw.js after every change. Keep the test copy out of the homepage until approved.
