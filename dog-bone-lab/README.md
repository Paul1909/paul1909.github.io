# Dog Bone Lab

Tensile test simulator for Paolo's Arcade. Pick one of 54 materials, from packaging foam to graphene, pull an ASTM E8 sheet dog bone (12.5 × 3 mm, gauge length 50 mm) and watch it yield, neck and break while the stress–strain curve draws. Rankings by strength, strength per weight, yield, stiffness, toughness and elongation. A Learn tab explains the test.

- `data.js`: the materials (typical room-temperature values for one grade each)
- `model.js`: stress–strain curves (continuous yield, Lüders yield point, brittle with Weibull scatter, polymer cold drawing, rubber) and the strain along the specimen (neck, Lüders band, travelling polymer neck)
- `render.js`: the testing machine and the chart
- `app.js`: the interface, sound, sharing

## From the internet
- Google Fonts (Barlow Condensed, JetBrains Mono), cached after the first visit; system fonts are used without them.
- GoatCounter visitor counter.

Everything else runs on the phone, so the lab works offline too.

## Install
- Android: open the address in Chrome → ⋮ → **Add to home screen** → **Install**.
- iPhone: Safari → Share → **Add to Home Screen**.

## Updating
Change the files and bump `VERSION` in `sw.js`. Icon: `python3 icons/make_icons.py dog-bone-lab` from the repo root.
