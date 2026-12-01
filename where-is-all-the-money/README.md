# Where is all the money?

A phone app for Paolo's Arcade that maps where the world's money is: one big total, who owns it, the richest people, companies and countries, government and global debt, a world map and a compare-anything tool.

## What it uses from the internet

| Source | What for | Key? |
|---|---|---|
| `api.gold-api.com/price/XAU` | live gold price (value of all gold ever mined) | none |
| `api.coingecko.com/api/v3/global` | live total crypto market value | none |
| `api.frankfurter.dev/v1/latest` | ECB exchange rates for EUR / CHF / GBP / JPY | none |
| Google Fonts (Fraunces, JetBrains Mono) | fonts, with system-font fallbacks | none |
| GoatCounter | arcade visitor count | none |

Everything else is built in (`money.js`, `countries.js`, `world.js`), so the app opens and works without signal; only the live prices wait for a connection.

## Data snapshot (1 Dec 2026)

- Countries: World Bank GDP and population 2025 (via DataHub), Taiwan from DGBAS; government debt % of GDP from the IMF WEO (April 2026, 2025 values).
- Wealth and who owns it: UBS Global Wealth Report 2026. Billionaires: Forbes Real-Time, 30 Nov 2026. Companies: CompaniesMarketCap, end of Nov 2026.
- Debt: IIF Global Debt Monitor. Real estate: Savills. Gold stock: World Gold Council. Bonds: SIFMA.
- Map: Natural Earth via world-atlas 2.0.2 (public domain). Flags: flag-icons 7.6.0 (MIT), bundled in `flags/`.

## Updating

Edit the figures in `money.js`. To rebuild `countries.js` and `world.js`, rerun the build scripts (`build_data.py`, `build_map.js`) with fresh CSVs from datahub.io/core/gdp and datahub.io/core/population. Bump `VERSION` in `sw.js` after any change.

## Install

- Android: open the address in Chrome → ⋮ → **Add to home screen** → **Install**.
- iPhone: Safari → Share → **Add to Home Screen**.
