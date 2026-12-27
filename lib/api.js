'use client';
import { useEffect, useState } from 'react';
import { authClient } from './auth-client';
let cache = { token: null, exp: 0 };
async function token() {
  if (cache.token && Date.now() < cache.exp) return cache.token;
  try { const { data } = await authClient.token(); cache = { token: data?.token || null, exp: Date.now() + 10 * 60 * 1000 }; } catch { cache = { token: null, exp: 0 }; }
  return cache.token;
}
// Sends the Better Auth JWT; on 401 refreshes the token once, then sends the user to login ("session expired")
export async function api(path, o = {}, retry = true) {
  const t = await token();
  const r = await fetch(`/api/server${path}`, { ...o, headers: { 'content-type': 'application/json', ...(t && { authorization: `Bearer ${t}` }) }, body: o.body ? JSON.stringify(o.body) : undefined });
  const d = await r.json().catch(() => ({}));
  if (r.status === 401 && retry) { cache = { token: null, exp: 0 }; return api(path, o, false); }
  if (r.status === 401) { location.href = `/login?expired=1&next=${encodeURIComponent(location.pathname + location.search)}`; throw new Error('Session expired'); }
  if (r.status === 403 && d.message === 'Account blocked') location.href = '/blocked';
  if (!r.ok) throw new Error(d.message || 'Something went wrong');
  return d;
}
export function useApi(path) {
  const [data, setData] = useState(null), [error, setError] = useState(null), [n, setN] = useState(0);
  useEffect(() => { if (!path) return; setData(null); setError(null); api(path).then(setData).catch(setError); }, [path, n]);
  return { data, error, loading: !!path && !data && !error, reload: () => setN((x) => x + 1) };
}
export const Loading = () => <div className="flex justify-center p-16"><span className="loading loading-spinner loading-lg text-primary" /></div>;
export const Err = ({ e }) => <div className="alert alert-error mx-auto my-6 max-w-xl"><span>{e?.message || 'Failed to load'}</span></div>;
