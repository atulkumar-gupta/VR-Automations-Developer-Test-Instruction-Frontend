import React, { useEffect, useState, useMemo } from 'react';
import api from '../api';
import CoinRow from './CoinRow';

const AUTO_REFRESH_MS = 30 * 60 * 1000; // 30 minutes

export default function Dashboard() {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState('');
  const [sortField, setSortField] = useState('marketCap');
  const [sortDir, setSortDir] = useState('desc');

  async function load() {
    setLoading(true);
    try {
      const data = await api.getCoins();
      setCoins(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    const id = setInterval(load, AUTO_REFRESH_MS);
    return () => clearInterval(id);
  }, []);

  async function saveSnapshot() {
    try {
      await api.postHistory();
      alert('Snapshot saved to history');
    } catch (err) {
      alert('Failed to save snapshot');
      console.error(err);
    }
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let arr = coins.slice();
    if (q) {
      arr = arr.filter(c => c.name.toLowerCase().includes(q) || c.symbol.toLowerCase().includes(q));
    }
    arr.sort((a, b) => {
      const aVal = a[sortField] ?? 0;
      const bVal = b[sortField] ?? 0;
      if (typeof aVal === 'string') {
        return sortDir === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
      }
      return sortDir === 'asc' ? aVal - bVal : bVal - aVal;
    });
    return arr;
  }, [coins, query, sortField, sortDir]);

  function toggleSort(field) {
    if (sortField === field) {
      setSortDir(dir => dir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDir('desc');
    }
  }

  return (
    <div className="dashboard">
      <div className="controls">
        <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search by name or symbol..." />
        <button onClick={load} disabled={loading}>Refresh</button>
        <button onClick={saveSnapshot}>Save Snapshot (history)</button>
      </div>

      <table className="coins-table">
        <thead>
          <tr>
            <th onClick={() => toggleSort('name')}>Name</th>
            <th onClick={() => toggleSort('symbol')}>Symbol</th>
            <th onClick={() => toggleSort('price')}>Price (USD)</th>
            <th onClick={() => toggleSort('marketCap')}>Market Cap</th>
            <th onClick={() => toggleSort('priceChange24h')}>24h %</th>
            <th onClick={() => toggleSort('lastUpdated')}>Last Updated</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(c => <CoinRow key={c.coinId} coin={c} />)}
        </tbody>
      </table>
      {loading && <p>Loading...</p>}
      {!loading && filtered.length === 0 && <p>No coins found.</p>}
      <p className="hint">Auto-refresh every 30 minutes. Last refresh at: {new Date().toLocaleString()}</p>
    </div>
  );
}
