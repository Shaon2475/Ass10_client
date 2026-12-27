'use client';
import { useState } from 'react';
import { useApi, Loading, Err } from '@/lib/api';
import { toast } from 'sonner';
export default function DataTable({ endpoint, cols, actions = [], filters = [] }) {
  const [q, setQ] = useState({});
  const set = (k, v) => setQ({ ...q, [k]: v, ...(k !== 'page' && { page: '' }) });
  const qs = new URLSearchParams(Object.entries(q).filter(([, v]) => v)).toString();
  const { data, error, reload } = useApi(endpoint + (qs ? (endpoint.includes('?') ? '&' : '?') + qs : ''));
  const bar = filters.length > 0 && <div className="mb-4 flex flex-wrap gap-2">{filters.map((f) => f.options
    ? <select key={f.k} className="inp !w-48" onChange={(e) => set(f.k, e.target.value)}><option value="">{f.ph}</option>{f.options.map((o) => <option key={o.v ?? o} value={o.v ?? o}>{o.l ?? o}</option>)}</select>
    : <input key={f.k} className="inp !w-64" placeholder={f.ph} onKeyDown={(e) => e.key === 'Enter' && set(f.k, e.target.value)} onBlur={(e) => e.target.value !== (q[f.k] || '') && set(f.k, e.target.value)} />)}</div>;
  if (error) return <>{bar}<Err e={error} /></>; if (!data) return <>{bar}<Loading /></>;
  const isPaged = !Array.isArray(data) && Array.isArray(data.items), rows = isPaged ? data.items : data;
  if (!isPaged && !Array.isArray(data)) return <div className="grid gap-4 sm:grid-cols-3">{Object.entries(data).map(([k, v]) => <div key={k} className="rounded-xl border bg-white p-5"><p className="text-xs uppercase text-slate-500">{k}</p><p className="text-2xl font-bold">{typeof v === 'number' ? +v.toFixed(2) : String(v)}</p></div>)}</div>;
  const run = (a, r) => async () => { try { await a.run(r); toast.success('Done'); reload(); } catch (e) { if (e.message) toast.error(e.message); } };
  return (<>{bar}<div className="overflow-x-auto rounded-xl border bg-white"><table className="table w-full text-left text-sm"><thead className="bg-slate-100"><tr>{cols.map(([h]) => <th key={h} className="p-3">{h}</th>)}{actions.length > 0 && <th className="p-3">Actions</th>}</tr></thead>
    <tbody>{rows.map((r) => <tr key={r._id} className="border-t">{cols.map(([h, f]) => <td key={h} className="p-3">{['Status', 'Payment', 'Role'].includes(h) ? <span className="badge badge-outline">{String(f(r) ?? '')}</span> : String(f(r) ?? '')}</td>)}{actions.length > 0 && <td className="flex flex-wrap gap-1 p-3">{actions.map((a) => <button key={a.label} className="rounded bg-slate-100 px-2 py-1 text-xs hover:bg-teal-100" onClick={run(a, r)}>{a.label}</button>)}</td>}</tr>)}</tbody></table>
    {rows.length === 0 && <p className="p-6 text-center text-slate-500">No data found.</p>}</div>
    {isPaged && data.totalPages > 1 && <div className="mt-4 flex items-center justify-center gap-3 text-sm"><button className="btn btn-primary btn-sm" disabled={data.page <= 1} onClick={() => set('page', data.page - 1)}>Prev</button><span>Page {data.page} of {data.totalPages} ({data.total})</span><button className="btn btn-primary btn-sm" disabled={data.page >= data.totalPages} onClick={() => set('page', data.page + 1)}>Next</button></div>}</>);
}
