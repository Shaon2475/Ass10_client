'use client';
import { useParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';
import { api, useApi, Loading, Err } from '@/lib/api';
import { authClient } from '@/lib/auth-client';
import { useCart } from '@/lib/cart';
import { useCompare } from '@/lib/compare';
export default function Details() {
  const { id } = useParams(), router = useRouter(), { data: s } = authClient.useSession();
  const { data: p, error } = useApi(`/products/${id}`), rv = useApi(`/reviews?productId=${id}`);
  const [rating, setRating] = useState(5), [comment, setComment] = useState(''), cart = useCart(), cmp = useCompare();
  if (error) return <Err e={error} />; if (!p) return <Loading />;
  const buy = () => router.push(s ? `/checkout?product=${id}` : `/login?next=${encodeURIComponent('/checkout?product=' + id)}`);
  const review = async (e) => { e.preventDefault(); try { await api('/reviews', { method: 'POST', body: { productId: id, rating, comment } }); toast.success('Review added'); rv.reload(); setComment(''); } catch (x) { toast.error(x.message); } };
  const final = p.discountPrice ?? p.price;
  return (
    <div className="mx-auto max-w-6xl px-4 py-10"><div className="grid gap-8 md:grid-cols-2">
      <div><img src={p.thumbnail} className="aspect-[4/3] w-full rounded-xl object-cover" alt="" /><div className="mt-3 grid grid-cols-4 gap-2">{p.previews?.map((u) => <img key={u} src={u} className="aspect-square rounded object-cover" alt="" />)}</div></div>
      <div><span className="text-sm text-teal-600">{p.category}</span><h1 className="text-3xl font-bold">{p.name}</h1><p className="my-2 text-slate-500">{p.shortDescription}</p>
        <p className="text-sm">by {p.sellerVerified && <span title="Verified seller" className="text-teal-600">✔ </span>}<a className="text-teal-600" href={`/sellers/${p.sellerId}`}>{p.sellerName}</a> · ★ {p.avgRating} ({p.reviewCount})</p>
        <p className="my-4 text-3xl font-bold">${final} {p.discountPrice && <s className="text-base font-normal text-slate-400">${p.price}</s>}</p>
        <div className="mb-4 rounded-lg border bg-white p-4 text-sm"><p>Subtotal: ${p.price}</p><p>Discount: ${(p.price - final).toFixed(2)}</p><p className="font-bold">Final: ${final}</p></div>
        <div className="flex gap-2">{(s?.user?.role || 'buyer') === 'buyer' && <><button className="btn btn-primary" onClick={buy}>Buy Now</button><button className="btn btn-primary !bg-slate-700" onClick={() => { if (!s) return router.push(`/login?next=/products/${id}`); cart.add(p); toast.success("Added to cart"); }}>Add to Cart</button><button className="btn btn-primary !bg-pink-600" onClick={() => api(`/wishlist/${id}`, { method: "POST" }).then(() => toast.success("Saved to wishlist")).catch((e) => toast.error(e.message))}>♡ Wishlist</button></>}<button className="btn btn-primary !bg-emerald-600" onClick={() => (cmp.add(id) ? toast.success("Added to compare") : toast.error("You can compare up to 3 products"))}>Compare</button></div>
        <p className="mt-4 text-sm text-slate-500">{p.fileType} · {p.fileSize} · updated {new Date(p.updatedAt).toLocaleDateString()}</p>
        <div className="mt-2 flex flex-wrap gap-2">{p.tags?.map((t) => <span key={t} className="rounded-full bg-slate-200 px-3 py-1 text-xs">{t}</span>)}</div></div></div>
      <p className="mt-8 leading-7">{p.description}</p>
      <h2 className="h2 mt-10">Verified Reviews</h2>
      {s?.user?.role === 'buyer' && <form onSubmit={review} className="mb-6 flex flex-wrap gap-2"><select className="inp !w-24" value={rating} onChange={(e) => setRating(+e.target.value)}>{[5, 4, 3, 2, 1].map((n) => <option key={n}>{n}</option>)}</select><input className="inp flex-1" required value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Write a review (purchasers only)" /><button className="btn btn-primary">Submit</button></form>}
      <div className="space-y-3">{rv.data?.map((r) => <div key={r._id} className="rounded-lg border bg-white p-4 text-sm"><b>{r.reviewerName}</b> · {'★'.repeat(r.rating)}<p>{r.comment}</p></div>)}{rv.data?.length === 0 && <p className="text-slate-500">No reviews yet.</p>}</div>
    </div>);
}
