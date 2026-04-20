import { useState } from 'react'

const DEFAULT_SYMBOLS = ['BTCUSDT', 'ETHUSDT', 'BNBUSDT', 'SOLUSDT']

export default function Watchlist({ prices, activeSymbol, onSelect, watchlist, onAdd, onRemove }) {
  const [input, setInput] = useState('');
  const [err, setErr] = useState('');

  function handleAdd() {
    const sym = input.trim().toUpperCase();
    if (!sym) return;
    if (watchlist.includes(sym)) {
      setErr(`${sym} already in watchlist`);
      return;
    }
    setErr('');
    onAdd(sym);
    setInput('');
  }

  return (
    <div style={{
      width: 220, background: '#0f0f0f', borderLeft: '1px solid #1e1e1e',
      display: 'flex', flexDirection: 'column'
    }}>
      <div style={{ padding: '12px', fontWeight: 700, color: '#d1d4dc', borderBottom: '1px solid #1e1e1e' }}>
        Watchlist
      </div>

      <div style={{ flex: 1, overflowY: 'auto' }}>
        {watchlist.map(sym => (
          <div
            key={sym}
            onClick={() => onSelect(sym)}
            style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: '12px', cursor: 'pointer',
              background: sym === activeSymbol ? '#1e1e1e' : 'transparent',
            }}
          >
            <div>
              <div style={{ color: '#fff', fontWeight: 600, fontSize: 13 }}>{sym}</div>
              <div style={{ color: '#26a69a', fontSize: 12, marginTop: 2 }}>
                {prices[sym] ? prices[sym].toFixed(2) : '—'}
              </div>
            </div>
            {!DEFAULT_SYMBOLS.includes(sym) && (
              <button
                onClick={(e) => { e.stopPropagation(); onRemove(sym) }}
                style={{
                  background: 'none', border: 'none', color: '#555',
                  cursor: 'pointer', fontSize: 12
                }}
                title="Remove"
              >x</button>
            )}
          </div>
        ))}
      </div>

      <div style={{ padding: '12px' }}>
        <input
          value={input}
          onChange={e => { setInput(e.target.value); setErr('') }}
          onKeyDown={e => e.key === 'Enter' && handleAdd()}
          placeholder="e.g. XRPUSDT"
          style={{
            width: '100%', background: '#1e1e1e', border: '1px solid #333',
            color: '#fff', padding: '6px 8px', borderRadius: 4,
            fontSize: 12, boxSizing: 'border-box'
          }}
        />
        {err && <div style={{ color: '#ef5350', fontSize: 11, marginTop: 4 }}>{err}</div>}
        <button
          onClick={handleAdd}
          style={{
            marginTop: 6, width: '100%', background: '#2962ff', color: '#fff',
            border: 'none', borderRadius: 4, padding: '6px 0', cursor: 'pointer', fontSize: 12
          }}
        >
          Add Symbol
        </button>
      </div>
    </div>
  )
}