import { useEffect, useRef } from 'react'

// Streams real-time kline updates for a symbol+interval
export function useWebSocket(symbol, interval, onCandle) {
  const wsRef = useRef(null);
  const onCandleRef = useRef(onCandle);
  onCandleRef.current = onCandle;

  useEffect(() => {
    const url = `wss://stream.binance.com:9443/ws/${symbol.toLowerCase()}@kline_${interval}`;
    wsRef.current = new WebSocket(url); // using Native Websocket

    wsRef.current.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      onCandleRef.current({
        time: msg.k.t / 1000,
        open: parseFloat(msg.k.o),
        high: parseFloat(msg.k.h),
        low: parseFloat(msg.k.l),
        close: parseFloat(msg.k.c),
        isClosed: msg.k.x,
      });
    }

    wsRef.current.onerror = (e) => console.error('Websocket error', e);

    return () => {
      wsRef.current.close();
      wsRef.current = null;
    }
  }, [symbol, interval])
}