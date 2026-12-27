'use client';
import { useParams } from 'next/navigation';
import { useApi, Loading, Err } from '@/lib/api';
import ProductCard from '@/components/ProductCard';
export default function SellerProfile() {
  const { id } = useParams(), { data, error } = useApi(`/products/by-seller/${id}`);
  if (error) return <Err e={error} />; if (!data) return <Loading />;
  const s = data.seller;
  return (<div className="mx-auto max-w-7xl px-4 py-10"><div className="mb-8 flex items-center gap-4"><img src={s.image || 'https://placehold.co/80'} className="h-20 w-20 rounded-full object-cover" alt="" /><div><h1 className="text-2xl font-bold">{s.storeName || s.name} {s.verified && <span className="text-sm text-teal-600">✔ Verified</span>}</h1><p className="text-slate-500">{s.bio}</p></div></div>
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{data.products.map((p) => <ProductCard key={p._id} p={p} />)}</div></div>);
}
