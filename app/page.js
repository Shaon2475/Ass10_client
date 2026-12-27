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
export default function Home() {
  const { data: s } = authClient.useSession(), canBuy = (s?.user?.role || 'buyer') === 'buyer';
  const creators = useApi('/products/creators'), reviews = useApi('/reviews?limit=4');
  return (<>
    <section className="bg-gradient-to-br from-teal-700 to-emerald-600 py-20 text-white"><div className="mx-auto grid max-w-7xl items-center gap-10 px-4 md:grid-cols-2">
      <div><h1 className="text-4xl font-extrabold md:text-5xl">Discover digital assets made by independent creators</h1><p className="my-4 text-teal-100">Templates, UI kits, source code, illustrations, e-books and presentations — instantly downloadable.</p>
        <div className="rounded-xl bg-white p-3 text-slate-800"><SearchBar /></div><Link href="/explore" className="btn btn-primary mt-4 !bg-white !text-teal-700">Explore Products →</Link></div>
      <AssetPreview /></div></section>
    <Row title="Featured Products" path="/products/featured" /><Row title="Trending Now" path="/products/trending" />
    <motion.section {...fade} className="mx-auto max-w-7xl px-4 py-12"><h2 className="h2">Featured Creators</h2><div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
      {creators.data?.map((c) => <Link key={c._id} href={`/explore?seller=${c._id}`} className="rounded-xl border bg-white p-4 text-center"><img src={c.image || 'https://placehold.co/64'} className="mx-auto h-16 w-16 rounded-full object-cover" alt="" /><p className="mt-2 font-semibold">{c.name}</p><p className="text-xs text-slate-500">{c.products} products</p></Link>)}</div></motion.section>
    <motion.section {...fade} className="mx-auto max-w-7xl px-4 py-12"><h2 className="h2">Why Choose PixelMart</h2><div className="grid gap-6 md:grid-cols-4">
      {[['🔒 Secure purchases', 'Stripe-verified payments.'], ['⚡ Instant downloads', 'Files unlock right after payment.'], ['🛠 Creator tools', 'Sell with a full seller dashboard.'], ['🔍 Transparent info', 'File type, size and verified reviews.']].map(([a, b]) => <div key={a} className="rounded-xl border bg-white p-6"><h3 className="font-bold">{a}</h3><p className="mt-1 text-sm text-slate-500">{b}</p></div>)}</div></motion.section>
    <AI />
    <motion.section {...fade} className="mx-auto max-w-7xl px-4 py-12"><h2 className="h2">Customer Reviews</h2><div className="grid gap-4 md:grid-cols-4">
      {reviews.data?.map((r) => <div key={r._id} className="rounded-xl border bg-white p-4 text-sm"><p>{'★'.repeat(r.rating)}</p><p className="my-2">{r.comment}</p><p className="font-semibold">{r.reviewerName}</p><p className="text-xs text-slate-500">on {r.productName}</p></div>)}</div></motion.section>
    <motion.section {...fade} className="mx-auto max-w-7xl px-4 py-12"><h2 className="h2">How It Works</h2><div className="grid gap-4 md:grid-cols-3">{['1. Browse & search', '2. Pay securely', '3. Download instantly'].map((s) => <div key={s} className="rounded-xl border bg-white p-6 font-semibold">{s}</div>)}</div></motion.section>
    {canBuy && <motion.section {...fade} className="mx-auto max-w-5xl px-4"><div className="rounded-2xl bg-teal-600 p-10 text-center text-white"><h2 className="text-2xl font-bold">Have something to sell?</h2><Link href="/become-a-seller" className="btn btn-primary mt-4 !bg-white !text-teal-700">Become a Seller</Link></div></motion.section>}
  </>);
}
