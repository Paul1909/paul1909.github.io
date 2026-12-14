# CAS 89

A pocket graphing calculator with computer algebra that works like a TI-89: same key layout (2nd, ◆, alpha), the same F1–F6 menus on the Home screen, Y= / WINDOW / GRAPH / TABLE, MODE, CATALOG, VAR-LINK and history. Has its own look and name, and its own maths engine (no TI software inside).

Address: https://paul1909.github.io/cas-89/

## What it can do
- Exact answers by default (√8 → 2·√2), ◆ ENTER for decimals, AUTO / EXACT / APPROX mode
- F2 Algebra: solve, factor, expand, zeros, approx, comDenom, propFrac, nSolve, cSolve…
- F3 Calc: d( derivatives, ∫( integrals (definite and indefinite), limit, Σ, ∏, fMin, fMax, arcLen, taylor, nDeriv, nInt
- STO▸ variables, Define f(x)=…, the | "with" operator, ans(1), lists {1,2,3}, complex numbers
- Graphs of y1…y8 with Zoom, Trace and F5 Math (zero, min, max, intersection, dy/dx, ∫f(x)dx), plus a table
- Share button: on the graph screen it shares a picture of the graph, elsewhere the link

## Files
| File | What it is |
|---|---|
| `index.html` | Layout and styles |
| `app.js` | Keypad, screens, menus, graphing |
| `cas.js` | Parser, evaluator and pretty printer (TI-style syntax) |
| `worker.js` | Runs the maths in the background so ON can break a long calculation |
| `nerdamer.js` | Symbolic maths library (Apache 2.0, see `nerdamer-LICENSE.md`) |
| `sw.js` | Offline cache |
| `manifest.webmanifest`, icons | Home-screen install |

## Install
- Android: open the address in Chrome → ⋮ → **Add to home screen** → **Install**. It opens fullscreen from the icon.
- iPhone: Safari → Share → **Add to Home Screen**.
- Open it once while online. After that it works offline.

## Updating
Change the files, bump `VERSION` in `sw.js`, push. For a new icon, rerun `python3 icons/make_icons.py cas-89`.
