# Trio Zoo

Spot three cards that go together: for animal, colour, quantity and pattern, all three must be the same or all three different. 81 cards, solo or 2–8 players around one phone. English and Italian, works offline.

- `index.html`: page and styles
- `app.js`: rules, scoring, screens, share picture
- `sw.js`: offline cache. Bump `VERSION` after any change
- `bricolage.woff2`: Bricolage Grotesque (SIL Open Font License 1.1)
- Icons come from `../icons/make_icons.py trio-zoo`

After a trio, the table is refilled to 12: three new cards, minus the ones added with the button.

Scoring: a trio is worth 100, minus 10 for each added card. Added cards are free when there was no trio on the table. Solo adds a speed bonus of 50 that drops by 1 every second, and a Hint button that shows a trio; the next trio is then worth 0.

Install: Android, open in Chrome → ⋮ → Add to home screen → Install. iPhone, Safari → Share → Add to Home Screen. Open it once online; after that it works offline.
