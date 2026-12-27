'use client';
import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { useCompare } from '@/lib/compare';
const rows = [['Price', (p) => `$${p.discountPrice ?? p.price}`], ['Category', (p) => p.category], ['File type', (p) => p.fileType], ['File size', (p) => p.fileSize], ['Rating', (p) => `★ ${p.avgRating} (${p.reviewCount})`], ['Seller', (p) => p.sellerName]];
export default function Compare() {
  const { ids, remove } = useCompare(), [ps, setPs] = useState([]);
  useEffect(() => { Promise.all(ids.map((i) => api(`/products/${i}`).catch(() => null))).then((r) => setPs(r.filter(Boolean))); }, [ids.join()]);
  return (<div className="mx-auto max-w-5xl px-4 py-10"><h1 className="h2">Compare Products</h1>
    {ps.length === 0 ? <p className="text-slate-500">Add up to 3 products from their detail pages.</p> :
      <div className="overflow-x-auto rounded-xl border bg-white"><table className="w-full text-left text-sm"><thead><tr><th className="p-3" />{ps.map((p) => <th key={p._id} className="p-3"><img src={p.thumbnail} className="mb-2 h-24 w-full rounded object-cover" alt="" />{p.name}<button className="block text-xs text-red-600" onClick={() => remove(p._id)}>Remove</button></th>)}</tr></thead>
        <tbody>{rows.map(([l, f]) => <tr key={l} className="border-t"><td className="p-3 font-semibold">{l}</td>{ps.map((p) => <td key={p._id} className="p-3">{f(p)}</td>)}</tr>)}</tbody></table></div>}</div>);
}
