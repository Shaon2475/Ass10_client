'use client';
import { useState } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import { api } from '@/lib/api';
import { authClient } from '@/lib/auth-client';
import ImageInput from '@/components/ImageInput';
export default function ProfileForm({ u }) {
  const [f, setF] = useState({ name: u.name, image: u.image || '', phone: u.phone || '', bio: u.bio || '' }), on = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const save = async (e) => {
    e.preventDefault();
    try { await authClient.updateUser({ name: f.name, image: f.image }); await api('/seller/profile', { method: 'PATCH', body: f }); toast.success('Profile updated'); } catch (x) { toast.error(x.message); }
  };
  return (<form onSubmit={save} className="grid max-w-xl gap-3 rounded-xl border bg-white p-6">
    <div className="flex items-center gap-3"><img src={f.image || 'https://placehold.co/64'} className="h-16 w-16 rounded-full object-cover" alt="" /><div><p className="text-sm text-slate-500">{u.email}</p><span className="badge badge-outline capitalize">{u.role}</span> {u.role === 'seller' && <Link className="text-sm text-teal-600" href={`/sellers/${u.id}`}>View public profile</Link>}</div></div>
    <input className="inp" required value={f.name} placeholder="Name" onChange={on('name')} /><ImageInput value={f.image} placeholder="Profile image URL or upload" onChange={(v) => setF((s) => ({ ...s, image: v }))} />
    <input className="inp" value={f.phone} placeholder="Phone" onChange={on('phone')} /><textarea className="inp" rows={3} value={f.bio} placeholder="Bio" onChange={on('bio')} /><button className="btn btn-primary">Save changes</button><p className="text-xs text-slate-500">Role and account status can only be changed by an administrator.</p></form>);
}
