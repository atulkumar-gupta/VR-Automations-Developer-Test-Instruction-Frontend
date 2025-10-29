import React from 'react';
import Dashboard from './components/Dashboard';

export default function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>VR Automations — Crypto Tracker</h1>
      </header>
      <main>
        <Dashboard />
      </main>
    </div>
  );
}
