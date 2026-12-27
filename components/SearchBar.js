'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
export default function SearchBar({ initial = '', onSearch }) {
  const r = useRouter(); const [q, setQ] = useState(initial);
  const go = (e) => { e.preventDefault(); onSearch ? onSearch(q) : r.push(`/explore?q=${encodeURIComponent(q)}`); };
  return <form onSubmit={go} className="flex gap-2"><input className="inp" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search templates, UI kits, creators…" /><button className="btn btn-primary">Search</button></form>;
}
