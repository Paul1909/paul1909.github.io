# Stock Trader Screensaver

Travelling on a busy train, with people sneaking glances at your screen? Leave this running and let them believe you're beating the market while they're stuck with their index funds.

A full trading terminal (fictional broker "Orvane Prime") with a $50M play-money account: ticking watchlist, candlestick chart, order book, time & sales, positions, executions and a FIX log. You can trade yourself (B / S keys or the big buttons), or leave **Autopilot** on and the desk algo trades every half minute or so. Each new day starts with a head start on the day's P&L (switch off in Settings). The Share button sends a picture of today's P&L.

## What it uses from the internet

All public Binance market data, no API key:

| Data | Source |
|---|---|
| BTC, ETH, SOL, EUR/USD (EUR/USDT) | Binance spot WebSocket `data-stream.binance.vision` (fallback `stream.binance.com`), history from `data-api.binance.vision` |
| US stocks (NVDA, MSFT, AAPL, TSLA, AMZN, META, GOOGL, TSM, ASML), ETFs (SPY, QQQ), gold, silver, Brent, WTI | Binance USD-M "TradFi" perpetual contracts that track those assets, WebSocket `fstream.binance.com/market` + `/public`, history from `fapi.binance.com` |

The perpetuals trade around the clock, so prices keep moving when Wall Street is closed (the badge next to each name shows the real exchange's session). A contract Binance doesn't list is hidden automatically, and a price far outside the expected range disables that line. Binance doesn't serve users in some countries (e.g. the US): there, and offline, the terminal keeps running on a simulated market around the last real prices and shows a banner when there's no connection.

No libraries, no fonts, nothing stored except the play-money book in `localStorage` (keys prefixed `stock-trader-screensaver:`).

## Install

- Laptop: open the address in Chrome or Edge and press F11 for fullscreen, or use the install icon in the address bar.
- Android: Chrome → ⋮ → **Add to home screen** → **Install**.
- iPhone: Safari → Share → **Add to Home Screen**.

## Updating

Change the files, bump `VERSION` in `sw.js`. To add an instrument, add a line to `SYMS` in `app.js` with the Binance symbol, a plausible price range `rg` and a fallback `seed` price.
