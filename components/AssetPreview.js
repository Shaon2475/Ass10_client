'use client';
import { motion } from 'framer-motion';
const Tile = ({ title, i, children }) => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} whileHover={{ y: -6, rotate: -1 }} className="rounded-2xl bg-white/95 p-3 text-slate-700 shadow-xl">
    <div className="h-24 overflow-hidden rounded-lg bg-slate-100 p-2">{children}</div><p className="mt-2 text-xs font-bold">{title}</p>
  </motion.div>);
const Bar = ({ c = 'bg-slate-300', w = 'w-full' }) => <div className={`mb-1 h-2 rounded ${c} ${w}`} />;
export default function AssetPreview() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      <Tile title="Website Templates" i={0}><div className="mb-1 flex gap-1"><i className="h-1.5 w-1.5 rounded-full bg-red-400" /><i className="h-1.5 w-1.5 rounded-full bg-amber-400" /><i className="h-1.5 w-1.5 rounded-full bg-emerald-400" /></div><div className="h-9 rounded bg-gradient-to-r from-teal-400 to-emerald-300" /><div className="mt-1 grid grid-cols-3 gap-1"><div className="h-6 rounded bg-slate-300" /><div className="h-6 rounded bg-slate-300" /><div className="h-6 rounded bg-slate-300" /></div></Tile>
      <Tile title="UI Kits" i={1}><div className="grid grid-cols-2 gap-1"><div className="h-6 rounded-full bg-teal-500" /><div className="h-6 rounded border-2 border-teal-500" /><div className="flex h-6 items-center rounded-full bg-slate-300 px-1"><i className="h-4 w-4 rounded-full bg-white" /></div><div className="h-6 rounded bg-amber-300" /><div className="col-span-2 h-6 rounded bg-white" /></div></Tile>
      <Tile title="Source Code" i={2}><div className="h-full rounded bg-slate-800 p-2"><Bar c="bg-emerald-400" w="w-1/2" /><Bar c="bg-sky-400" w="w-3/4" /><Bar c="bg-amber-300" w="w-2/3" /><Bar c="bg-slate-500" w="w-1/3" /></div></Tile>
      <Tile title="Illustrations" i={3}><svg viewBox="0 0 100 60" className="h-full w-full"><circle cx="30" cy="30" r="22" fill="#14b8a6" /><circle cx="62" cy="24" r="16" fill="#f59e0b" /><rect x="52" y="34" width="38" height="20" rx="6" fill="#10b981" opacity=".85" /></svg></Tile>
      <Tile title="E-books" i={4}><div className="mx-auto flex h-full w-16 flex-col justify-between rounded bg-gradient-to-br from-teal-600 to-emerald-500 p-2"><Bar c="bg-white/80" w="w-3/4" /><Bar c="bg-white/50" w="w-1/2" /></div></Tile>
      <Tile title="Presentations" i={5}><div className="h-full rounded bg-white p-2"><Bar c="bg-teal-500" w="w-1/2" /><div className="mt-2 flex items-end gap-1"><i className="h-4 w-3 bg-teal-300" /><i className="h-7 w-3 bg-teal-400" /><i className="h-10 w-3 bg-teal-500" /><i className="h-6 w-3 bg-emerald-400" /></div></div></Tile>
    </div>);
}
