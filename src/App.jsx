import { useState, useCallback } from 'react'
import Chart from './components/Chart'
import Watchlist from './components/Watchlist'
import IntervalSelector from './components/IntervalSelector'
import { useTicker } from './hooks/useTicker'
import './App.css'

const DEFAULT_SYMBOLS = ['BTCUSDT', 'ETHUSDT', 'BNBUSDT', 'SOLUSDT']

export default function App() {
  const [watchlist, setWatchlist] = useState(DEFAULT_SYMBOLS);
  const [activeSymbol, setActiveSymbol] = useState('BTCUSDT');
  const [interval, setInterval] = useState('1m');
  const [prices, setPrices] = useState({});

  const handleTick = useCallback(({ symbol, price }) => {
    setPrices(prev => ({ ...prev, [symbol]: price }));
  }, [])

  useTicker(watchlist, handleTick);

  function addSymbol(sym) {
    setWatchlist(prev => [...prev, sym]);
  }

  function removeSymbol(sym) {
    setWatchlist(prev => prev.filter(s => s !== sym));
    if (activeSymbol === sym) {
      setActiveSymbol(watchlist[0]);
    }
  }


  return (
    <div style={{ height: '100vh', background: '#0f0f0f', color: '#fff' }}>
      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 16,
        padding: '10px 16px', borderBottom: '1px solid #1e1e1e',
        background: '#0f0f0f'
      }}>
        <span style={{ fontWeight: 600, fontSize: 18 }}>Binance Trading View</span>
        <span style={{ fontSize: 16, color: '#e2bc31' }}>{activeSymbol}</span>
        {prices[activeSymbol] && (
          <span style={{ color: '#26a69a', fontWeight: 700 }}>
            ${prices[activeSymbol].toLocaleString()}
          </span>
        )}
        <div style={{ marginLeft: 'auto' }}>
          <IntervalSelector selected={interval} onChange={setInterval} />
        </div>
      </div>

      {/* Body */}
      <div style={{ display: 'flex', height: 'calc(100vh - 45px)' }}>
        <div style={{ flex: 1, overflow: 'hidden', padding: 12 }}>
          <Chart symbol={activeSymbol} interval={interval} />
        </div>
        <Watchlist
          watchlist={watchlist}
          prices={prices}
          activeSymbol={activeSymbol}
          onSelect={setActiveSymbol}
          onAdd={addSymbol}
          onRemove={removeSymbol}
        />
      </div>
    </div>
  )
}