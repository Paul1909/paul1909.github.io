# Library of Seastar

A shelf with seven stories, comics and drawings, each one in its own folder:
`katy-nel-mondo-del-pericolo/`, `drago-di-lucerna/`, `macchina-della-felicita/`, `pizza-disastro/`, `acqua-magica/`, `patricias-tree/`, `sofias-red-dress/`.
All but `katy-nel-mondo-del-pericolo/`, `drago-di-lucerna/` and `acqua-magica/` moved here from `test/` in Jan 2027; the old addresses forward here.

- `index.html`, `app.js`: the shelf (`BOOKS` is the list), sharing, fullscreen
- `covers/`: a crop of each original drawing, plus the table it was photographed on as shelf wood
- `share.png`: link preview and share picture
- `sw.js`: offline cache for this page only (each story has its own)
- `fonts/`: Patrick Hand SC (OFL)

Titles follow the arcade homepage's language (English or Italian).

Install: Android Chrome → ⋮ → Add to home screen → Install. iPhone Safari → Share → Add to Home Screen.
Open the page and each story once online; then they work offline.

Add a book: see the note at the top of `app.js`, then add it to the card's `inside` list in the arcade's `index.html`.
