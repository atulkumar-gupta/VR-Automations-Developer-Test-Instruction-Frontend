import React, { useState } from 'react';
import api from '../api';

export default function CoinRow({ coin }) {
  const [history, setHistory] = useState(null);
  const [open, setOpen] = useState(false);

  async function loadHistory() {
    if (!history) {
      const data = await api.getHistory(coin.coinId);
      setHistory(data);
    }
    setOpen(o => !o);
  }

  return (
    <>
      <tr>
        <td><button className="link-like" onClick={loadHistory}>{coin.name}</button></td>
        <td>{coin.symbol.toUpperCase()}</td>
        <td>${(coin.price ?? 0).toLocaleString(undefined, { maximumFractionDigits: 6 })}</td>
        <td>${(coin.marketCap ?? 0).toLocaleString()}</td>
        <td className={coin.priceChange24h >= 0 ? 'positive' : 'negative'}>
          {(coin.priceChange24h ?? 0).toFixed(2)}%
        </td>
        <td>{coin.lastUpdated ? new Date(coin.lastUpdated).toLocaleString() : '-'}</td>
      </tr>
      {open && (
        <tr className="history-row">
          <td colSpan="6">
            <strong>History for {coin.name} (last {history ? history.length : '—'} points):</strong>
            {history ? (
              <ul>
                {history.map(h => (
                  <li key={h._id}>
                    {new Date(h.timestamp).toLocaleString()} — ${h.price.toLocaleString(undefined, { maximumFractionDigits: 6 })}
                  </li>
                ))}
              </ul>
            ) : <p>Loading history…</p>}
          </td>
        </tr>
      )}
    </>
  );
}
