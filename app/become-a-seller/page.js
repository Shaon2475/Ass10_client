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
  const submit = async (e) => { e.preventDefault(); try { await api('/seller/apply', { method: 'POST', body: f }); toast.success('Application submitted'); app.reload(); } catch (x) { toast.error(x.message); } };
  return (<div className="mx-auto my-12 max-w-xl px-4"><h1 className="h2">Become a Seller</h1>
    {s.user.role !== 'buyer' && <p className="mb-4 rounded-xl border bg-white p-6">Only buyer accounts can apply. You are logged in as <b>{s.user.role}</b>.</p>}
    {app.data && <p className="mb-4 rounded-lg bg-teal-50 p-3">Application
