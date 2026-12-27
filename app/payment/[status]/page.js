'use client';
import { Suspense, useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { api } from '@/lib/api';
function Pay() {
  const { status } = useParams(), sp = useSearchParams(), sid = sp.get('session_id'), order = sp.get('order'); const [ok, setOk] = useState(status !== 'success');
  useEffect(() => { if (status === 'cancelled' && order) api('/orders/cancel', { method: 'POST', body: { orderId: order } }).catch(() => {}); if (status === 'success' && sid) api('/orders/verify', { method: 'POST', body: { sessionId: sid } }).then(() => setOk(true)).catch(() => (location.href = '/payment/failed')); }, []);
  const m = { success: ['✅ Payment successful', 'Your downloads are ready.'], failed: ['❌ Payment failed', 'Please try again.'], cancelled: ['⚠️ Payment cancelled', 'You were not charged.'] }[status] || [];
  return <div className="p-20 text-center"><h1 className="text-3xl font-bold">{ok ? m[0] : 'Verifying payment…'}</h1><p className="my-3">{m[1]}</p><Link className="btn btn-primary" href="/dashboard/buyer/purchases">My Purchases</Link></div>;
}
export default function Page() { return <Suspense><Pay /></Suspense>; }
