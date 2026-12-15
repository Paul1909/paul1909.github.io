# Line Pressure

(First version: "Full Steam"; the folder keeps that name.)

A real internet speed test on vintage tyre gauges with flip-card counters, for Paolo's Arcade: download, upload and ping.

## How it measures

GitHub Pages only delivers the page. The test traffic runs straight between the phone and the nearest server of [Measurement Lab (M-Lab)](https://www.measurementlab.net/), using its ndt7 test: about 10 seconds of download, then about 10 seconds of upload, over one encrypted WebSocket.

- **Download**: average over the run, counted by the phone.
- **Upload**: average over the run, counted by the server.
- **Ping**: lowest TCP round trip the server saw. "Ping while downloading" is the median round trip during the download.
- The red inner scale on the big gauge shows the same speed in megabytes per second (8 megabits = 1 megabyte).
- The needles and flip cards show the average so far. The paper strip shows the speed at each moment.

It uses a single connection, so on very fast lines (about 1 Gbps and up) it can read lower than tests that open many connections at once. A browser or a weak phone can also be the limit there.

## What it uses from the internet

| Host | What for |
|---|---|
| `locate.measurementlab.net` | finds the nearest test server; no key |
| `*.measurement-lab.org` | the test servers |
| `gc.zgo.at`, `paolosarcade.goatcounter.com` | visitor count |

M-Lab's rules: at most 40 tests a day per connection, consent before testing, a privacy notice, and open-source code (see `LICENSE.txt`). **M-Lab publishes every result, including the IP address.** The app asks for agreement before the first test ("Your data").

## Files

| File | What |
|---|---|
| `speed.js` | finds a server, runs the test, reads the numbers |
| `ndt7-download-worker.js`, `ndt7-upload-worker.js` | M-Lab's own code, unmodified, from `@m-lab/ndt7` 0.1.5 (Apache 2.0) |
| `gauges.js` | draws gauges, flip cards, hoses, panel and the chart strip |
| `app.js`, `style.css`, `index.html` | layout, logbook, data notice, sharing |
| `fonts/` | Barlow and Courier Prime (OFL), subset |
| `sw.js` | caches the app itself, never the test (bump `VERSION` on every change) |

## Install on a phone

- Android: open the address in Chrome → ⋮ → **Add to home screen** → **Install**. It opens fullscreen from the icon.
- iPhone: Safari → Share → **Add to Home Screen**.
- It needs internet to test. Without signal it opens and says so.
