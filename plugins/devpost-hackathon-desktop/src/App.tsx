import { useMemo, useState } from 'react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import sampleCsv from './data/sample-productboard-export.csv?raw';
import { parseCsvFile, parseCsvText } from './lib/csv';
import { detectFieldMapping, missingRequiredFields } from './lib/fieldMapping';
import { capacityFit, defaultSettings, scoreFeatures } from './lib/scoring';
import type { FieldMapping, PrioritizedFeature, RawProductboardRow } from './types/prioritization';

function asCompleteMapping(mapping: Partial<FieldMapping>): FieldMapping | null {
  return missingRequiredFields(mapping).length === 0 ? mapping as FieldMapping : null;
}

function money(value: number) {
  return `$${Math.round(value).toLocaleString()}`;
}

function copySummary(features: PrioritizedFeature[], capacityBudget: number) {
  const fitted = capacityFit(features, capacityBudget).filter((feature) => feature.fitsCapacity);
  return [
    'PriorityLens recommendation',
    `Capacity budget: ${capacityBudget} points`,
    '',
    ...fitted.map((feature) => `${feature.rank}. ${feature.name} - score ${feature.priorityScore}, ${feature.effortPoints} pts, ${feature.customerRequestCount} requests`),
  ].join('\n');
}

export default function App() {
  const [rows, setRows] = useState<RawProductboardRow[]>([]);
  const [error, setError] = useState('');
  const [selectedId, setSelectedId] = useState<string>('');
  const [capacityBudget, setCapacityBudget] = useState(defaultSettings.capacityBudget);
  const [statusFilter, setStatusFilter] = useState('All');

  const mapping = useMemo(() => detectFieldMapping(rows), [rows]);
  const completeMapping = useMemo(() => asCompleteMapping(mapping), [mapping]);
  const missing = useMemo(() => missingRequiredFields(mapping), [mapping]);
  const scored = useMemo(() => completeMapping ? scoreFeatures(rows, completeMapping, { ...defaultSettings, capacityBudget }) : [], [rows, completeMapping, capacityBudget]);
  const statuses = useMemo(() => ['All', ...Array.from(new Set(scored.map((feature) => feature.status).filter(Boolean))) as string[]], [scored]);
  const filtered = useMemo(() => statusFilter === 'All' ? scored : scored.filter((feature) => feature.status === statusFilter), [scored, statusFilter]);
  const selected = filtered.find((feature) => feature.id === selectedId) ?? filtered[0];
  const fitted = capacityFit(filtered, capacityBudget);
  const included = fitted.filter((feature) => feature.fitsCapacity);
  const totalRequests = filtered.reduce((sum, feature) => sum + feature.customerRequestCount, 0);
  const totalEffort = included.reduce((sum, feature) => sum + feature.effortPoints, 0);

  async function loadSample() {
    setError('');
    const parsed = await parseCsvText(sampleCsv);
    setRows(parsed);
    setSelectedId('');
  }

  async function onFile(file: File | undefined) {
    if (!file) return;
    if (!file.name.toLowerCase().endsWith('.csv')) {
      setError('Upload a CSV export from Productboard.');
      return;
    }
    try {
      setError('');
      const parsed = await parseCsvFile(file);
      setRows(parsed);
      setSelectedId('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not parse that CSV.');
    }
  }

  return (
    <main className="app-shell">
      <section className="hero">
        <div>
          <p className="eyebrow">Internal product planning</p>
          <h1>PriorityLens</h1>
          <p className="lede">Import a Productboard export, rank feature work by demand and value, and see what realistically fits into your next engineering cycle.</p>
        </div>
        <div className="hero-actions">
          <label className="upload-button">
            Upload CSV
            <input type="file" accept=".csv,text/csv" onChange={(event) => onFile(event.target.files?.[0])} />
          </label>
          <button type="button" onClick={loadSample}>Use sample data</button>
        </div>
      </section>

      {error && <div className="alert">{error}</div>}

      {!rows.length ? (
        <section className="empty-state">
          <h2>Start with a Productboard export</h2>
          <p>Use a CSV export with feature names, request count, organization value, RICE fields, and effort size. Sample data is included so the demo always works.</p>
        </section>
      ) : (
        <>
          <section className="mapping-panel">
            <div>
              <h2>Import summary</h2>
              <p>{rows.length} features imported. {completeMapping ? 'Required fields were detected.' : 'Some fields need mapping before scoring.'}</p>
            </div>
            {missing.length ? <p className="warning">Missing: {missing.join(', ')}</p> : <p className="success">Ready to rank</p>}
          </section>

          <section className="toolbar">
            <label>
              Status
              <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
                {statuses.map((status) => <option key={status}>{status}</option>)}
              </select>
            </label>
            <label>
              Capacity budget
              <input type="number" min="1" max="80" value={capacityBudget} onChange={(event) => setCapacityBudget(Number(event.target.value))} />
            </label>
            <button type="button" onClick={() => navigator.clipboard?.writeText(copySummary(filtered, capacityBudget))}>Copy planning summary</button>
          </section>

          <section className="stats-grid">
            <article><span>{filtered.length}</span><p>Ranked features</p></article>
            <article><span>{totalRequests}</span><p>Customer requests</p></article>
            <article><span>{totalEffort}/{capacityBudget}</span><p>Recommended capacity</p></article>
            <article><span>{included.length}</span><p>Features that fit</p></article>
          </section>

          <section className="dashboard-grid">
            <div className="panel table-panel">
              <h2>Ranked features</h2>
              <table>
                <thead>
                  <tr><th>Rank</th><th>Feature</th><th>Requests</th><th>Org value</th><th>RICE</th><th>Effort</th><th>Score</th></tr>
                </thead>
                <tbody>
                  {filtered.map((feature) => (
                    <tr key={feature.id} className={selected?.id === feature.id ? 'selected' : ''} onClick={() => setSelectedId(feature.id)}>
                      <td>#{feature.rank}</td>
                      <td><strong>{feature.name}</strong><small>{feature.status}</small></td>
                      <td>{feature.customerRequestCount}</td>
                      <td>{money(feature.organizationValue)}</td>
                      <td>{feature.riceScore.toFixed(1)}</td>
                      <td>{feature.effortSize}</td>
                      <td>{feature.priorityScore}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <aside className="panel detail-panel">
              <h2>Why this ranks here</h2>
              {selected ? (
                <>
                  <h3>{selected.name}</h3>
                  <p>{selected.description}</p>
                  <ul>{selected.reasoning.map((reason) => <li key={reason}>{reason}</li>)}</ul>
                </>
              ) : <p>No feature selected.</p>}
            </aside>
          </section>

          <section className="dashboard-grid lower-grid">
            <div className="panel">
              <h2>Capacity fit</h2>
              <ol className="capacity-list">
                {fitted.slice(0, 6).map((feature) => (
                  <li key={feature.id} className={feature.fitsCapacity ? 'fits' : 'misses'}>
                    <span>{feature.name}</span>
                    <strong>{feature.fitsCapacity ? 'Fits' : 'Tradeoff'} · {feature.effortPoints} pts</strong>
                  </li>
                ))}
              </ol>
            </div>
            <div className="panel chart-panel">
              <h2>Priority vs effort</h2>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={filtered.slice(0, 6)}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" hide />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="priorityScore" fill="#2563eb" name="Priority" />
                  <Bar dataKey="effortPoints" fill="#f59e0b" name="Effort" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>
        </>
      )}
    </main>
  );
}
