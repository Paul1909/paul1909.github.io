# Iron–Carbon Explorer

An interactive, zoomable iron–carbon (Fe–Fe₃C) phase diagram for Paolo's Arcade. English only. Works offline once installed.

- **Diagram**: tap any spot for the phases, lever-rule amounts, constituents and a drawn micrograph; tap letters and lines for their meaning; pinch / wheel / double-tap to zoom; presets for the steel corner, eutectoid, peritectic, ferrite corner and cast irons; optional structure labels, graphite (stable) lines and atomic % axis. **▶ Cool** runs an alloy from the melt to room temperature with thermal arrests, a live micrograph and a cooling curve.
- **Steels**: slow-cooled structure vs carbon (slider), steel and cast-iron families, 26 real alloy grades (structural, case-hardening, Q&T, spring/bearing, nitriding, tool, stainless, Hadfield, grey/ductile/white cast irons) with composition, typical EN properties, heat treatment, uses and micrographs, constituents, iron allotropes and lattices, alloying elements (γ-loop).
- **Cooling**: TTT curves of eutectoid steel with cooling curves I–IV, Vs / Vi and a simulator (additivity rule) for the resulting structure and hardness.
- **Treat**: annealing, normalising, quenching, tempering, induction hardening, carburising, nitriding, each shown as a band on the diagram.
- **Quiz**: three levels, multiple choice plus "tap on the diagram" questions, with a shareable recap picture.

## Files

| File | What |
|---|---|
| `index.html` | layout and styles |
| `data.js` | diagram geometry, texts, TTT data, quiz |
| `model.js` | region lookup, lever rule, constituents, microstructure model, TTT simulation |
| `micro.js` | procedural optical micrographs (warped grains, pearlite colonies, martensite plates, graphite, carbides) and lattice drawings |
| `diagram.js` | the zoomable SVG diagram |
| `app.js` | pages, cooling simulator, quiz, sharing, service-worker registration |
| `sw.js` | offline cache (bump `VERSION` on every change) |

## Install on a phone

- Android: open the address in Chrome → ⋮ → **Add to home screen** → **Install**. It opens fullscreen from the icon.
- iPhone: Safari → Share → **Add to Home Screen**.
- Open it once while online. After that it works offline.

## Updating

Change the files, bump `VERSION` in `sw.js`, push. Icons come from `icons/make_icons.py iron-carbon`.
