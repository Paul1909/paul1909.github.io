# The Antikythera Mechanism

A seven-chapter, interactive cutaway of an ancient Greek calculator. The model notes explain the simplified mechanics and link to the research. Drag to rotate, pinch or scroll to zoom. Play advances 3 days per second at 1×. Use 100× to follow the long cycles.

Android — Chrome → ⋮ → Add to home screen → Install. Launch the icon for fullscreen.
iPhone — Safari → Share → Add to Home Screen.
Open once online to cache the app for offline use.

Serve this directory over localhost or HTTPS. app.js handles the tour, model.js the Three.js scene. See LICENSE.txt for Three.js. Update FILES and bump VERSION in sw.js after changes.

## Photographs and inscriptions

Each story chapter opens an offline photograph. Photo credits, links to originals and licenses, and references for selected English readings are in the gallery. Plate 1 is by Therese Clutario (CC BY 2.0). Plates 2–7 are by Logg Tandy (CC BY 4.0 except plate 7, CC BY-SA 4.0). Web copies are resized or compressed under the corresponding licenses. The bilingual dial is interpretive. Restored ancient texts and expanded abbreviations are explained separately.

How it works opens from the story or by tapping a dial. Each lesson has its own clock. Show on model transfers the selected time back to the reconstruction. The small dials are schematic. No real eclipse dates are predicted. Sources include the Antikythera Mechanism Research Project, the Max Planck Institute for the History of Science (https://antikythera.mpiwg-berlin.mpg.de/node/17.html) and NASA (https://eclipse.gsfc.nasa.gov/SEsaros/SEsaros.html).

## Reconstruction, v5

Back → Games, Exeligmos or Callippic opens a dial close-up. Tap the enlarged face for the lesson. Select All dials to return. Model notes lets you compare the proposed planetary system and Callippic dial with a reduced display, or switch between the two calendar divisions. For inspection, the long pointer is hidden in a close-up. The input timeline spans 76 model years, starting at a hypothetical conjunction. The timeline reset also resets the unrelated planetary and eclipse cycles.

The published ratios are implemented in cycles.js and model.js. One model year is 235/19 mean synodic months. Games completes one counterclockwise turn per four years. The proposed Callippic hand turns once per 76 years. Exeligmos turns once per 669 months. The 2008 classification of 18 glyph cells and the 2014 Eclipse Year Model are distinguished by colour. The latter gives 51 marked cells with 38 lunar and 28 solar predictions. Eclipse hours and local visibility are outside this model.

The 3D instrument is a kinematic visualization. Schematic shafts, pitch radii, mounting points, wheel spacing, plate text, case and fixtures are unsuitable for fabrication. A constant approximate eccentricity models the pin-and-slot effect. Planet angles use the periods proposed in 2021, ideal circular epicycles and illustrative radii and phases. No specific historical epoch is assumed. The surviving fragments cannot settle all details.

### Main references

- Freeth et al. 2006, Supplementary Notes, pp. 19–23 (gear ratios and first anomaly), https://doi.org/10.1038/nature05357
- Freeth et al. 2008, Supplementary Notes, sections 3–4 (calendar and eclipse cells), https://doi.org/10.1038/nature07130
- Freeth 2014, Fig. 6 (Eclipse Year Model), https://doi.org/10.1371/journal.pone.0103275
- Anastasiou et al. 2016, The Back Dial and Back Plate Inscriptions, https://www.antikythera-mechanism.gr/bibliography/749
- Freeth et al. 2021, Figs. 3 and 7 (proposed gear counts and cosmos display), https://doi.org/10.1038/s41598-021-84310-w
- Woan & Bayley 2024, An improved calendar ring hole-count, https://eprints.gla.ac.uk/329337/

## Evidence switch (v6)

The switch next to Front, Gears and Back recolours components by evidence. Tap a legend item to dim the other groups, or tap geometry for an explanation. The switch starts off and preserves the current time, camera and model choices. The classification is per component. It does not attempt to map surviving metal onto the reconstructed surfaces.

- Found means a component survives at least in part. This includes the surviving front scale arcs, back scales, Games and Exeligmos faces, the lunar pin and slot, and wheels identified in fragment studies.
- Inferred includes restored pointers, frame, supports and missing wheels such as m3, n1 and n3.
- Proposed covers the particular ring and drive arrangements for the planets, the node hand, crank form and Callippic display. A reference to a planet or time period in an inscription does not establish how it was displayed.

See the sources above, especially the 2006 gear table, the 2008 Games dial revision and the 2021 proposed front display. Details are in evidence.js and model.js.
