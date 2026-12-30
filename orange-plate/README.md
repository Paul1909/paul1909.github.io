# Orange Plate

Type the two numbers on a truck's orange ADR plate and see what it carries. Works offline.

- `index.html`, `app.js`: the app
- `data.js`: ADR Table A, 2,350 UN numbers (ADR 2023 table from github.com/rkstgr/adr-substances, plus the UNECE changes for 2025 and 2027; English names mostly from 49 CFR 172.101)
- `codes.js`: what the hazard numbers, labels, tunnel and tank codes mean, and the drawings
- `sw.js`: offline cache

**Install:** Android: open in Chrome, ⋮, Add to home screen, Install. iPhone: Safari, Share, Add to Home Screen. Open it once online, then it works offline.

**Update:** change the files, raise `VERSION` in `sw.js`, push. ADR changes every two years (next: 1 January 2029).
