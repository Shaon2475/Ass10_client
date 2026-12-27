'use client';
import Link from 'next/link';
import { useCart } from '@/lib/cart';
export default function Cart() {
  const c = useCart(), sub = c.items.reduce((a, i) => a + i.price, 0), fin = c.items.reduce((a, i) => a + i.final, 0);
  return (<div className="mx-auto max-w-3xl px-4 py-10"><h1 className="h2">Your Cart</h1>
    {c.items.length === 0 ? <p className="text-slate-500">Your cart is empty. <Link className="text-teal-600" href="/explore">Explore products</Link></p> : <>
      <div className="space-y-3">{c.items.map((i) => <div key={i._id} className="flex items-center gap-4 rounded-xl border bg-white p-3"><img src={i.thumbnail} className="h-16 w-20 rounded object-cover" alt="" /><span className="flex-1 font-semibold">{i.name}</span><span>${i.final}</span><button className="text-sm text-red-600" onClick={() => c.remove(i._id)}>Remove</button></div>)}</div>
      <div className="mt-6 rounded-xl border bg-white p-5 text-sm"><p>Subtotal: ${sub.toFixed(2)}</p><p>Discount: -${(sub - fin).toFixed(2)}</p><p className="text-lg font-bold">Total: ${fin.toFixed(2)}</p><Link href="/checkout" className="btn btn-primary mt-4">Proceed to Checkout</Link></div></>}</div>);
}
