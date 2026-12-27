'use client';
import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import { authClient } from '@/lib/auth-client';
function Login() {
  const sp = useSearchParams(), next = sp.get('next') || '/dashboard'; useEffect(() => { if (sp.get('expired')) toast.error('Your session expired. Please log in again.'); }, []); const router = useRouter(), { data: s } = authClient.useSession(); useEffect(() => { if (s) router.replace(next); }, [s]); const [f, setF] = useState({ email: '', password: '' });
  const submit = async (e) => { e.preventDefault(); const { error } = await authClient.signIn.email(f); error ? toast.error(error.message) : (location.href = next); };
  return (<div className="mx-auto my-16 max-w-md rounded-xl border bg-white p-8"><h1 className="h2">Login</h1>
    <form onSubmit={submit} className="space-y-3"><input className="inp" type="email" required placeholder="Email" onChange={(e) => setF({ ...f, email: e.target.value })} /><input className="inp" type="password" required placeholder="Password" onChange={(e) => setF({ ...f, password: e.target.value })} /><button className="btn btn-primary w-full">Login</button></form>
    <button className="btn btn-primary mt-3 w-full !bg-slate-800" onClick={() => authClient.signIn.social({ provider: 'google', callbackURL: next })}>Continue with Google</button>
    <p className="mt-4 text-sm">No account? <Link className="text-teal-600" href="/register">Register</Link></p></div>);
}
export default function Page() { return <Suspense><Login /></Suspense>; }
