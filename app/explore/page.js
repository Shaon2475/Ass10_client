'use client';
import { Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useApi, Loading } from '@/lib/api';
import SearchBar from '@/components/SearchBar';
import ProductCard from '@/components/ProductCard';
function Explore() {
  const sp = useSearchParams(), router = useRouter();
  const set = (k, v) => { const p = new URLSearchParams(sp); v ? p.set(k, v) : p.delete(k); if (k !== 'page') p.delete('page'); router.replace(`/explore?${p}`); };
  const { data } = useApi(`/products?${sp}`), cats = useApi('/products/categories?used=1');
  const F = (k, ph, type = 'text') => <input className="inp" type={type} placeholder={ph} defaultValue={sp.get(k) || ''} onBlur={(e) => set(k, e.target.value)} />;
  return (
    <div className="mx-auto max-w-7xl px-4 py-10"><h1 className="h2">Explore Products</h1>
      <SearchBar key={sp.get('q')} initial={sp.get('q') || ''} onSearch={(q) => set('q', q)} />
      <div className="my-6 grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <select className="inp" value={sp.get('category') || ''} onChange={(e) => set('category', e.target.value)}><option value="">All categories</option>{cats.data?.map((c) => <option key={c}>{c}</option>)}</select>
        {F('minPrice', 'Min $', 'number')}{F('maxPrice', 'Max $', 'number')}
        <select className="inp" value={sp.get('rating') || ''} onChange={(e) => set('rating', e.target.value)}><option value="">Any rating</option>{[4, 3, 2].map((r) => <option key={r} value={r}>{r}★ &amp; up</option>)}</select>
        {F('fileType', 'File type (zip, psd…)')}
        <select className="inp" value={sp.get('sort') || 'new'} onChange={(e) => set('sort', e.target.value)}><option value="new">Recently Added</option><option value="popular">Best Selling</option><option value="price-asc">Price: Low to High</option><option value="price-desc">Price: High to Low</option></select></div>
      {!data ? <Loading /> : data.items.length === 0 ? <p className="py-20 text-center text-slate-500">No products match your search.</p> : (<>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{data.items.map((p) => <ProductCard key={p._id} p={p} />)}</div>
        <div className="mt-8 flex items-center justify-center gap-3"><button className="btn btn-primary" disabled={data.page <= 1} onClick={() => set('page', data.page - 1)}>Prev</button><span>Page {data.page} of {data.totalPages} ({data.total} results)</span><button className="btn btn-primary" disabled={data.page >= data.totalPages} onClick={() => set('page', data.page + 1)}>Next</button></div></>)}
    </div>);
}
export default function Page() { return <Suspense fallback={<Loading />}><Explore /></Suspense>; }
