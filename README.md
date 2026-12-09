# 🕹️ Paolo's Arcade

**Play now: https://paul1909.github.io/**

A growing collection of little games, tools and fun experiments I build for friends, mostly vibe-coded with AI. Everything runs in the browser, works great on a phone, and most apps can be installed to the home screen and played offline.

*🇮🇹 Una raccolta in continua crescita di piccoli giochi, strumenti ed esperimenti divertenti che creo per gli amici, quasi tutti "vibe-coded" con l'IA. Tutto gira nel browser, funziona benissimo sul telefono e la maggior parte delle app si può installare sulla schermata Home e usare offline. La homepage è disponibile anche in italiano.*

## The homepage

- **English / Italiano** – switch language at the top right; it follows your phone's language the first time and remembers your choice (or use `?lang=it` / `?lang=en` in the link)
- **Search** – find any app by name, description or tag, in either language (press `/` on a computer to jump to the search box)
- **Sort** – Latest, Most liked, Most clicked or A–Z
- **Like and share** buttons on every card, a growth log of when each app joined, and light/dark plus round/sharp looks

## What's inside

| Games | Tools and learning |
|---|---|
| Chonky Snake · Squishtris · Number Suika × Fruit 2048 | Diana's Nonogram Studio · Iron Log (gym log) |
| Whisker Rush · Rally Havoc · Call of BESS | Stock Trader Screensaver · Where is all the money? |
| Atomic Chess · Dots and Lines · FingerTwist | Polyglot Dictionary · Wire Atlas · Wire Regions |
| Neon Pong Duo · Neon Ice Hockey · Personality Monsters | Mandelbrot Explorer · Apollo AGC · Piano Chords |
| Paolo's Jukebox (Name That Tune: Queen, Backstreet Boys, Aerosmith, Lucio Battisti) | Bridge School · D2R Leveling Guide · Word Scramble Fun |
| Swatch · ACCURATE horoscope | The Say-Nothing Generator · Matrix Message |

## How it's built

- Plain HTML, CSS and JavaScript, hosted on GitHub Pages; no build step
- One folder per app (e.g. `./chonky-snake/`), each with its own `index.html`
- App icons in `icons/` in the "Candy Tile" style (see `icons/STYLE-GUIDE.md`, generated with `icons/make_icons.py`)
- Visits, likes and shares counted with [GoatCounter](https://www.goatcounter.com/) (no cookies)

## Adding a new app

1. Put the app in its own folder and include the GoatCounter tag and a share button
2. Make its icon as `icons/<folder>.svg`
3. In `index.html`, copy one block at the top of the `GAMES` list and fill in the details, including `desc_it` for the Italian description (and `title_it` if the name changes in Italian)
4. Commit and push; it shows up on the homepage with a NEW badge for two weeks

---

Made for fun by Paolo · non-commercial
