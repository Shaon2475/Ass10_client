'use client';
import { authClient } from '@/lib/auth-client';
export default function Blocked() {
  return <div className="p-20 text-center"><h1 className="text-3xl font-bold">Account blocked</h1><p className="my-3 text-slate-600">Your account has been blocked by an administrator. You can&apos;t purchase, sell or use the dashboard until it is unblocked.</p><button className="btn btn-primary" onClick={() => authClient.signOut().then(() => (location.href = '/'))}>Logout</button></div>;
}
