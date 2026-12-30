# Quick QR

Make and read QR codes, plus the story of the QR code and how one is built. Works offline.

- `qr.js` encoder (own code), `render.js` shapes, SVG, PNG and PDF, `read.js` reader and content parser, `story.js` Story tab, `app.js` interface
- `jsqr.js` is [jsQR](https://github.com/cozmo/jsQR) 1.4.0 (Apache-2.0), minified. Android Chrome uses the phone's own detector first.
- `logos.js` holds the ready-made logos from [Phosphor Icons](https://phosphoricons.com) (MIT)
- `zen-*.woff2` is Zen Kaku Gothic New (SIL Open Font License)

## Install
- Android: open the address in Chrome, ⋮, **Add to home screen**, **Install**.
- iPhone: Safari, Share, **Add to Home Screen**.
- Open it once while online. After that it works offline.

## Update
Change the files, bump `VERSION` in `sw.js`, push. Icon: `python3 icons/make_icons.py quick-qr` from the repo root.
