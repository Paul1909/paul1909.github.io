# Gotthard Queue

Queues at the Gotthard road tunnel since January 2020, with the live queue. English only.

- `data.js`: bundled history and the A2 line. `app.js`: chart, ranking, map, live data, sharing.
- `model.js`: the sample year behind the Calendar page. `calendar.js`: Calendar and one-day pages. Links: `#calendar`, `#calendar/2027-03-26`.
- The app updates itself: on every open it reads finished days from `observed.php` and today from `history.php` and `gotthard.php`, and refreshes every minute while it is open. No key needed.
- `observed.php` keeps 365 days, so refresh `data.js` at least once a year.

## Online sources
- Live and hourly data since July 2026: `gotthard.jubr.app` ([Julian Brügger](https://github.com/julianbruegger/gotthard-traffic)), from ASTRA traffic messages on opentransportdata.swiss
- Daily peaks 12 July to 22 September 2026: [Gottardo Live](https://bacchin.app/stampa/gotthard), same official messages
- 2020 to July 2026: TCS queue reports compiled in the same repository, plus TCS reviews and press reports (links in `data.js`). Not every day was reported: missing days are shown as "no report", never as clear.
- Waits without a published figure are estimated at 10 minutes per km
- Map tiles: swisstopo (`wmts.geo.admin.ch`). Road line: OpenStreetMap contributors (ODbL), via OSRM
- Leaflet 1.9.4 (jsDelivr), Istok Web (Google Fonts)

## Install
- Android: open in Chrome, ⋮, **Add to home screen**, **Install**. iPhone: Safari, Share, **Add to Home Screen**.
- Without a connection the bundled history still opens; the live queue and map need internet.

## Update
Change the files, bump `VERSION` in `sw.js`, push. Icon: `python3 icons/make_icons.py gotthard-queue`.
