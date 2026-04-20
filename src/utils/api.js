// Fetch historical kline data
export async function fetchKlines(symbol, interval, limit = 500) {
  const url = `https://api.binance.com/api/v3/klines?symbol=${symbol}&interval=${interval}&limit=${limit}`;
  const res = await fetch(url);

  if (!res.ok) throw new Error(`Binance API error: ${res.status}`);
  
  const data = await res.json();
  return data.map(k => ({
    time: k[0] / 1000, // open time in seconds for lightweight charts
    open: Number(k[1]),
    high: Number(k[2]),
    low: Number(k[3]),
    close: Number(k[4]),
  }));
}

