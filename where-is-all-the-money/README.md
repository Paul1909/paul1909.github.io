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

## The "You" tab

You type your country, net worth and yearly income; the app shows where you stand. Nothing typed there leaves the phone (it's kept in this device's storage so you don't retype it; "Clear" wipes it). Sharing shares only percentages, never amounts.

- Net worth: UBS Global Wealth Databook 2023 (end-2022), per-country median, mean and share of adults under $10k / $10k–100k / $100k–1M / over $1M, for 164 countries. Worldwide rank = all those countries combined, weighted by adults.
- Income: annual gross pay of full-time employees. Europe: Eurostat Structure of Earnings Survey 2022 (10th percentile, median, 90th percentile), grown to 2025 with Eurostat's labour cost index (wages and salaries); Switzerland with the FSO Swiss wage index (+1.7%, +1.8%, +1.8%). US: BLS usual weekly earnings, Q3 2026 (deciles and quartiles × 52).
- Between published points the app interpolates on a log-amount / normal-score scale, so ranks are exact at the published points and estimates in between (and above the top 10%).

Rebuild `you-data.js` with `build_you.py`.

## Updating

Edit the figures in `money.js`. To rebuild `countries.js` and `world.js`, rerun the build scripts (`build_data.py`, `build_map.js`) with fresh CSVs from datahub.io/core/gdp and datahub.io/core/population. Bump `VERSION` in `sw.js` after any change.

## Install

- Android: open the address in Chrome → ⋮ → **Add to home screen** → **Install**.
- iPhone: Safari → Share → **Add to Home Screen**.
