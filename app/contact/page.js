'use client';
import { useState } from 'react';
import { toast } from 'sonner';
import { api } from '@/lib/api';
export default function Contact() {
  const [f, setF] = useState({}), on = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = async (e) => { e.preventDefault(); try { await api('/contact', { method: 'POST', body: f }); toast.success('Message sent! We will get back to you.'); e.target.reset(); } catch (x) { toast.error(x.message); } };
  return <div className="mx-auto max-w-xl px-4 py-12"><h1 className="h2">Contact Us</h1><p className="mb-4 text-slate-600">support@pixelmart.dev · +880 1700-000000</p>
    <form onSubmit={submit} className="space-y-3 rounded-xl border bg-white p-6"><input className="inp" required placeholder="Your name" onChange={on('name')} /><input className="inp" type="email" required placeholder="Email" onChange={on('email')} /><textarea className="inp" rows={5} required placeholder="Message (min 10 characters)" onChange={on('message')} /><button className="btn btn-primary">Send message</button></form></div>;
}
