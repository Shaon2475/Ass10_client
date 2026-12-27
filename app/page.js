'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { api, useApi, Loading } from '@/lib/api';
import SearchBar from '@/components/SearchBar';
import ProductCard from '@/components/ProductCard';
import AssetPreview from '@/components/AssetPreview';
import { authClient } from '@/lib/auth-client';
const fade = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.5 } };
const Row = ({ title, path }) => { const { data } = useApi(path); return (
  <motion.section {...fade} className="mx-auto max-w-7xl px-4 py-12"><h2 className="h2">{title}</h2>
    {!data ? <Loading /> : <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{data.map((p) => <ProductCard key={p._id} p={p} />)}</div>}</motion.section>); };
function AI() {
  const [q, setQ] = useState(''), [res, setRes] = useState(null), [busy, setBusy] = useState(false), [err, setErr] = useState('');
  const ask = async (e) => { e.preventDefault(); setBusy(true); setErr(''); try { setRes(await api('/ai/recommend', { method: 'POST', body: { query: q } })); } catch (x) { setErr(x.message); } setBusy(false); };
  return (<motion.section {...fade} className="mx-auto max-w-3xl px-4 py-12"><h2 className="h2">✨ AI Product Finder</h2>
    <form onSubmit={ask} className="flex gap-2"><input className="inp" value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. a dark SaaS dashboard UI kit under $30" /><button className="btn btn-primary" disabled={busy}>{busy ? 'Thinking…' : 'Recommend'}</button></form>
    {err && <p className="mt-3 text-red-600">{err}</p>}
    {res && <div className="mt-4"><p className="mb-3 text-slate-600">{res.summary}</p><div className="grid gap-4 sm:grid-cols-2">{res.products.map((p) => <ProductCard key={p._id} p={p} />)}</div></div>}</motion.section>);
}
export
