'use client';
import { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import { api, useApi, Loading } from '@/lib/api';
import { authClient } from '@/lib/auth-client';
import { useCart } from '@/lib/cart';
function Checkout() {
  const pid = useSearchParams().get('product'), router = useRouter(), cart = useCart(), { data: s, isPending } = authClient.useSession();
  const one = useApi(pid ? `/products/${pid}` : null), [code, setCode] = useState(''), [cp, setCp] = useState(null), [busy, setBusy] = useState(false);
  if (isPending) return <Loading />;
  if (!s) { router.replace(`/login?next=${encodeURIComponent('/checkout' + (pid ? `?product=${pid}` : ''))}`); return null; }
  if (s.user.role !== 'buyer') return <p className="p-16 text-center">Only Buyer accounts can purchase products.</p>;
  const items = pid ? (one.data ? [{ _id: one.data._id, name: one.data.name, thumbnail: one.data.thumbnail, price: one.data.price, final: one.data.discountPrice ?? one.data.price }] : null) : cart.items;
  if (!items) return <Loading />;
  const sub = items.reduce((a, i) => a + i.price, 0), fin = items.reduce((a, i) => a + i.final, 0), ids = items.map((i) => i._id);
  const apply = async () => { try { setCp(await api('/orders/coupon', { method: 'POST', body: { code, productIds: ids } })); toast.success('Coupon applied'); } catch (e) { setCp(null); toast.error(e.message); } };
  const pay = async () => { setBusy(true); try { const r = await api('/orders/checkout', { method: 'POST', body: { productIds: ids, couponCode: cp?.code } }); if (!pid) cart.clear(); location.href = r.url; } catch (e) { toast.error(e.message); setBusy(false); } };
  if (!items.length) return <p className="p-16 text-center">Nothing to check out.</p>;
  const disc = cp?.discount || 0;
  return (<div className="mx-auto max-w-3xl px-4 py-10"><h1 className="h2">Checkout</h1>
    <div className="space-y-3">{items.map((i) => <div key={i._id} className="flex items-center gap-4 rounded-xl border bg-white p-3"><img src={i.thumbnail} className="h-16 w-20 rounded object-cover" alt="" /><span className="flex-1 font-semibold">{i.name}</span><span>${i.final}</span></div>)}</div>
    <div className="mt-6 rounded-xl border bg-white p-5 text-sm"><h2 className="mb-3 text-lg font-bold">Order summary</h2>
      <div className="mb-3 flex gap-2"><input className="inp" placeholder="Coupon code" onChange={(e) => setCode(e.target.value)} /><button className="btn btn-sm btn-outline" onClick={apply}>Apply</button></div>
      <p>Subtotal: ${sub.toFixed(2)}</p><p>Applicable discount: -${(sub - fin + disc).toFixed(2)}</p>{cp && <p className="text-emerald-600">Coupon {cp.code} applied</p>}
      <p className="mt-1 text-lg font-bold">Final amount: ${(fin - disc).toFixed(2)}</p><button className="btn btn-primary mt-4" disabled={busy} onClick={pay}>{busy ? 'Redirecting to Stripe…' : 'Pay securely with Stripe'}</button></div></div>);
}
export default function Page() { return <Suspense fallback={<Loading />}><Checkout /></Suspense>; }
