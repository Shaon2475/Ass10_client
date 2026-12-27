'use client';
import { useState } from 'react';
import { toast } from 'sonner';
import { api, useApi, Loading } from '@/lib/api';
import { authClient } from '@/lib/auth-client';
export default function Seller() {
  const { data: s, isPending } = authClient.useSession(); const app = useApi(s ? '/seller/application' : null); const [f, setF] = useState({});
  const on = (k) => (e) => setF({ ...f, [k]: e.target.value });
  if (isPending) return <Loading />;
  if (!s) { location.href = '/login?next=/become-a-seller'; return null; }
  if (s.user.role !== 'buyer') { location.replace(`/dashboard/${s.user.role}`); return <Loading />; } // sellers and admins go to their dashboard
  const submit = async (e) => { e.preventDefault(); try { await api('/seller/apply', { method: 'POST', body: f }); toast.success('Application submitted'); app.reload(); } catch (x) { toast.error(x.message); } };
  return (<div className="mx-auto my-12 max-w-xl px-4"><h1 className="h2">Become a Seller</h1>
    {app.data && <p className="mb-4 rounded-lg bg-teal-50 p-3">Application status: <b className="uppercase">{app.data.status}</b></p>}
    {app.data?.status !== 'pending' && <form onSubmit={submit} className="space-y-3 rounded-xl border bg-white p-6"><input className="inp" required placeholder="Store name" onChange={on('storeName')} /><textarea className="inp" required placeholder="Store description" onChange={on('storeDescription')} /><input className="inp" required placeholder="Contact email / phone" onChange={on('contact')} /><input className="inp" placeholder="Portfolio website (optional)" onChange={on('website')} /><button className="btn btn-primary">Submit application</button></form>}</div>);
}
