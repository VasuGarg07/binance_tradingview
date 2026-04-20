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
- [Binance Public API](https://binance-docs.github.io/apidocs/spot/en/)

## Features

- Candlestick chart with historical data
- Live candle updates via WebSocket
- Watchlist with real-time LTP
- Intervals: 1m, 5m, 15m, 1h
- Add/remove symbols, duplicate prevention

## Sources & References

- [Binance REST API docs](https://binance-docs.github.io/apidocs/spot/en/#kline-candlestick-data)
- [Binance WebSocket streams](https://binance-docs.github.io/apidocs/spot/en/#websocket-market-streams)
- [lightweight-charts v5 docs](https://tradingview.github.io/lightweight-charts/docs)
- [lightweight-charts v4 → v5 migration guide](https://tradingview.github.io/lightweight-charts/docs/migrations/from-v4-to-v5)
- [React hooks docs](https://react.dev/reference/react)