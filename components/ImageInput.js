'use client';
import { useState } from 'react';
import { toast } from 'sonner';
export default function ImageInput({ onChange, placeholder = 'Image URL or upload', value = '' }) {
  const [v, setV] = useState(value), [busy, setBusy] = useState(false);
  const up = async (file) => {
    if (!file) return; if (file.size > 5e6) return toast.error('Max 5MB'); setBusy(true);
    const fd = new FormData(); fd.append('image', file);
    try { const d = await (await fetch(`https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_KEY}`, { method: 'POST', body: fd })).json(); if (!d.success) throw 0; setV(d.data.url); onChange(d.data.url); }
    catch { toast.error('Upload failed'); } setBusy(false);
  };
  return <div className="flex gap-2"><input className="inp" required value={v} placeholder={placeholder} onChange={(e) => { setV(e.target.value); onChange(e.target.value); }} /><label className="btn btn-primary cursor-pointer">{busy ? '…' : 'Upload'}<input type="file" accept="image/*" hidden onChange={(e) => up(e.target.files[0])} /></label></div>;
}
