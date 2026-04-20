const INTERVALS = ['1m', '5m', '15m', '1h']

export default function IntervalSelector({ selected, onChange }) {
  return (
    <div style={{ display: 'flex', gap: 8 }}>
      {INTERVALS.map(interval => (
        <button
          key={interval}
          onClick={() => onChange(interval)}
          style={{
            padding: '4px 12px',
            background: selected === interval ? '#2962ff' : '#1e1e1e',
            color: '#fff',
            border: 'none',
            borderRadius: 4,
            cursor: 'pointer',
            fontWeight: selected === interval ? 700 : 400,
          }}
        >
          {interval}
        </button>
      ))}
    </div>
  )
}