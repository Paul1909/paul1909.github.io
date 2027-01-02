# Monster Truck Soundscape

Open the game over HTTPS or localhost. Tap Start Engine and allow the microphone. Audio is analysed locally, never stored or transmitted. Pause releases the mic. The optional arcade visit counter uses the page address.

Wreck as many targets as possible in three minutes. Your score appears at the top. Small popups reveal the points after each hit. Broken parts stay in play and never score twice. Every target destroyed by a weapon explodes. Barrels also explode on contact with the truck, scattering curved metal panels and both lids. Musical targets include speakers, guitars, basses, keyboards, drum kits, handpans and bongos.

Drag sideways to turn, up to speed up and down to brake or reverse. Release to cruise straight. The 20-metre neon track has open edges. Sound raises the terrain. Tap the speaker to mute game sounds.

Drive through floating badges for 15 seconds of Giant, Mini, Turbo or Slow. A new pickup of the same category replaces the previous effect. A weapon lasts 30 seconds of active play. Tap or hold FIRE while steering with your other thumb. Rockets travel straight with a smoke trail and strike an area. Twin blue pulses fly straight from the two barrels and pierce targets along their path. The spread gun fires three electric orbs. Homing ×5 fires five purple mini-rockets every three seconds while FIRE is held. Each locks onto a different target ahead within 40 metres. Spare rockets fly straight. Weapon hits shatter a mega wall across its full width. Mini bounces off walls, drum kits and keyboards, but weapons still work. The results picture and share card use wreckage from your run. Pause freezes the timers.

Android — Chrome → ⋮ → Add to home screen → Install. Launch the icon for fullscreen.
iPhone — Safari → Share → Add to Home Screen. Launch from the icon.
Open once online to cache the game for offline play.

The page loads app.js and the arcade's local Three.js r187 module. The manifest and icons control installation. Update FILES and bump VERSION in sw.js when changing the app. Serve from a subfolder with Python's http.server for local testing.

## Three.js MIT License

Copyright (c) 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

## Physics

physics.js bundles cannon-es 0.20.0 for offline rigid-body collisions.

/*
 * Copyright (c) 2015 cannon.js Authors
 *
 * Permission is hereby granted, free of charge, to any person
 * obtaining a copy of this software and associated documentation
 * files (the "Software"), to deal in the Software without
 * restriction, including without limitation the rights to use, copy,
 * modify, merge, publish, distribute, sublicense, and/or sell copies
 * of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
 * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
 * LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
 * OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
 * WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
 */
