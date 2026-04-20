import { useEffect, useRef } from 'react'

export function useTicker(symbols, onTick) {
  const wsRef = useRef(null);
  const onTickRef = useRef(onTick);
  onTickRef.current = onTick;

  useEffect(() => {
    if (symbols.length === 0) return;

    const streams = symbols.map(s => `${s.toLowerCase()}@miniTicker`).join('/');
    const url = `wss://stream.binance.com:9443/stream?streams=${streams}`;
    wsRef.current = new WebSocket(url);

    wsRef.current.onmessage = (event) => {
      const msg = JSON.parse(event.data)
      if (msg.data) {
        onTickRef.current({
          symbol: msg.data.s,
          price: Number(msg.data.c),
        });
      }
    }

    wsRef.current.onerror = (e) => {
        console.error('Ticker WS error', e);
    }

    return () => {
      wsRef.current.close();
      wsRef.current = null;
    }
  }, [symbols.join(',')])
}