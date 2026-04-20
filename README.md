# Binance TradingView Chart App

Real-time crypto candlestick chart with live watchlist.

## Setup

```bash
git clone https://github.com/VasuGarg07/binance_tradingview.git
cd tradingView
npm install
npm run dev
```

Open http://localhost:5173

## Stack

- React + Vite
- [lightweight-charts v5](https://github.com/tradingview/lightweight-charts)

## Features

- Candlestick chart with historical data
- Live candle updates via WebSocket
- Watchlist with real-time LTP
- Intervals: 1m, 5m, 15m, 1h
- Add/remove symbols, duplicate prevention

## Sources & References

- [Binance REST API docs](https://developers.binance.com/docs/derivatives/usds-margined-futures/market-data/rest-api/Kline-Candlestick-Data)
- [Binance WebSocket streams](https://developers.binance.com/docs/binance-spot-api-docs/web-socket-streams)
- [lightweight-charts v5 docs](https://tradingview.github.io/lightweight-charts/docs)
- [React hooks docs](https://react.dev/reference/react)
