# SPL Meter

Sound level meter for phone and desktop. Plain HTML, CSS and JavaScript, no build step, works offline. Nothing is recorded or uploaded.

| File | What it is |
|---|---|
| `index.html` | Page and styles |
| `app.js` | Gauge, graphs, spectrogram, statistics, calibration, CSV, sharing |
| `worklet.js` | Measurement core on the audio thread: A/C/Z filters, Fast/Slow, 31 one-third octave filters |
| `sw.js` | Offline cache |
| `b612-*.woff2` | B612 font (SIL Open Font License 1.1, The B612 Project Authors) |

**What it measures.** Level with A, C or Z weighting and Fast or Slow response; Leq, max, min, C-weighted peak, L10 and L90. All weightings are measured at once, so switching never loses data. The meter starts on A and Fast; both are changed in Settings.

**Accuracy.** The filters follow the IEC 61672 A and C curves within 0.3 dB from 31.5 Hz to 16 kHz, but a phone microphone is not a certified instrument. The starting level assumes the sensitivity Android recommends to phone makers (90 dB SPL at 1 kHz = RMS 2500, 16 bit). For real accuracy, use Settings > Reference meter > Match next to a calibrated meter. The calibration is kept per microphone.

The calibration can be forgotten again in Settings (with Undo).

**Explanations.** Hold any item to see what it is (`TIPS` in `app.js`). The ? page explains sound pressure level and decibels. English only.

**Install.** Android: open the address in Chrome > ⋮ > Add to home screen > Install. iPhone: Safari > Share > Add to Home Screen. Open it once online; after that it works offline.

**Update.** Change the files, bump `VERSION` in `sw.js`, push.
