import { useEffect, useRef } from 'react'
import { createChart, CandlestickSeries } from 'lightweight-charts'
import { useFetch } from '../hooks/useFetch';
import { useWebSocket } from '../hooks/useWebSocket'
import { fetchKlines } from '../utils/api';

export default function Chart({ symbol, interval }) {
    const containerRef = useRef(null);
    const chartRef = useRef(null);
    const seriesRef = useRef(null);

    const { data: candles, loading, error } = useFetch(
        () => fetchKlines(symbol, interval),
        [symbol, interval]
    );

    useEffect(() => {
        chartRef.current = createChart(containerRef.current, {
            width: containerRef.current.clientWidth,
            height: 480,
            layout: {
                background: { color: '#0f0f0f' },
                textColor: '#d1d4dc',
            },
            grid: {
                vertLines: { color: '#1e1e1e' },
                horzLines: { color: '#1e1e1e' },
            },
            crosshair: { mode: 1 },
            timeScale: { timeVisible: true, secondsVisible: false },
        });

        seriesRef.current = chartRef.current.addSeries(CandlestickSeries, {
            upColor: '#26a69a',
            downColor: '#ef5350',
            borderVisible: false,
            wickUpColor: '#26a69a',
            wickDownColor: '#ef5350',
        });


        const handleResize = () => {
            chartRef.current.applyOptions({ width: containerRef.current.clientWidth });
        }
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
            chartRef.current.remove();
        }
    }, []);

    // Load historical data whenever symbol/interval changes
    useEffect(() => {
        if (!seriesRef.current || !candles || candles.length === 0) return;
        seriesRef.current.setData(candles);
        chartRef.current.timeScale().fitContent();
    }, [candles]);

    // Real-time updates via WebSocket
    useWebSocket(symbol, interval, (candle) => {
        if (!seriesRef.current) return
        seriesRef.current.update({
            time: candle.time,
            open: candle.open,
            high: candle.high,
            low: candle.low,
            close: candle.close,
        });
    });

    return (
        <div style={{ position: 'relative' }}>
            {loading && (
                <div style={{
                    position: 'absolute', inset: 0, display: 'flex',
                    alignItems: 'center', justifyContent: 'center',
                    background: 'rgba(0,0,0,0.5)', zIndex: 10, color: '#fff'
                }}>
                    Loading {symbol} at {interval}…
                </div>
            )}
            {error && (
                <div style={{ color: '#ef5350', padding: 8 }}>Error: {error}</div>
            )}
            <div ref={containerRef} style={{ width: '100%' }} />
        </div>
    )
}