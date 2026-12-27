'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
export default function ProductCard({ p }) {
  return (
    <motion.div whileHover={{ y: -4 }} className="card h-full overflow-hidden border bg-base-100 shadow-sm">
      <figure><img src={p.thumbnail} alt={p.name} className="aspect-[4/3] w-full object-cover" /></figure>
      <div className="card-body gap-1 p-4">
        <span className="badge badge-primary badge-outline badge-sm">{p.category}</span>
        <h3 className="line-clamp-1 font-semibold">{p.name}</h3>
        <p className="text-xs text-slate-500">by {p.sellerName} {p.sellerVerified && <span className="text-teal-600">✔</span>} · ★ {p.avgRating || 0}</p>
        <div className="card-actions mt-auto items-center justify-between pt-3">
          <span className="font-bold">${p.discountPrice ?? p.price} {p.discountPrice && <s className="text-xs font-normal text-slate-400">${p.price}</s>}</span>
          <Link href={`/products/${p._id}`} className="btn btn-primary btn-sm">View Details</Link>
        </div>
      </div>
    </motion.div>
  );
}
