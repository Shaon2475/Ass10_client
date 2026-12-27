'use client';
import { useState } from 'react';
import { toast } from 'sonner';
export default function MultiImage({ value = [], onChange, max = 6 }) {
  const [busy, setBusy] = useState(false), [url, setUrl] = useState('');
  const up = async (files) => {
    setBusy(true); const out = [];
    for (const file of files) {
      if (file.size > 5e6) { toast.error(`${file.name} is over 5MB`); continue; }
      const fd = new FormData(); fd.append('image', file);
      try { const d = await (await fetch(`https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_KEY}`, { method: 'POST', body: fd })).json(); if (!d.success) throw 0; out.push(d.data.url); } catch { toast.error(`Upload failed: ${file.name}`); }
    }
    onChange([...value, ...out].slice(0, max)); setBusy(false);
  };
  return (<div className="space-y-2"><p className="text-sm">Preview images ({value.length}/{max})</p>
    <div className="flex flex-wrap gap-2">{value.map((u) => <div key={u} className="relative"><img src={u} className="h-16 w-16 rounded object-cover" alt="" /><button type="button" className="absolute -right-1 -top-1 rounded-full bg-red-600 px-1.5 text-xs text-white" onClick={() => onChange(value.filter((x) => x !== u))}>×</button></div>)}</div>
    <div className="flex gap-2"><input className="inp" placeholder="Paste image URL" value={url} onChange={(e) => setUrl(e.target.value)} /><button type="button" className="btn btn-sm btn-outline" onClick={() => { if (url) { onChange([...value, url].slice(0, max)); setUrl(''); } }}>Add</button>
      <label className="btn btn-sm btn-primary cursor-pointer">{busy ? '…' : 'Upload'}<input type="file" multiple accept="image/*" hidden onChange={(e) => up([...e.target.files])} /></label></div></div>);
}
