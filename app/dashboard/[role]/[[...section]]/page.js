'use client';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { api, useApi, Loading } from '@/lib/api';
import { authClient } from '@/lib/auth-client';
import DataTable from '@/components/DataTable';
import ImageInput from '@/components/ImageInput';
import MultiImage from '@/components/MultiImage';
import ProfileForm from '@/components/ProfileForm';
const d = (v) => (v ? new Date(v).toLocaleDateString() : '');
const patch = (url, body, method = 'PATCH') => api(url, { method, body });
const NAV = { buyer: ['', 'purchases', 'updates', 'wishlist', 'reviews', 'profile'], seller: ['', 'products', 'products/add', 'sales', 'earnings', 'reviews', 'verification', 'profile'], admin: ['', 'users', 'sellers', 'verifications', 'products', 'coupons', 'categories', 'orders', 'payments', 'earnings', 'reviews'] };
const go = (f) => (r) => { location.href = f(r); throw new Error(''); };
const reason = (q) => { const r = prompt(q); if (!r) throw new Error(''); return r; };
const T = {
  'buyer/purchases': { e: '/orders/mine', c: [['Order', (r) => r._id.slice(-8)], ['Date', (r) => d(r.createdAt)], ['Products', (r) => r.items.map((i) => i.name).join(', ')], ['Total', (r) => '$' + r.total], ['Payment', (r) => r.paymentStatus], ['Status', (r) => r.orderStatus]], a: [{ label: 'Details', run: (r) => { location.href = `/dashboard/buyer/purchases/${r._id}`; throw new Error(''); } }, { label: 'Download', run: async (r) => { for (const i of r.items) window.open((await api(`/orders/download/${i.productId}`)).url); } }] },
  'buyer/updates': { e: '/orders/updates', c: [['Product', (r) => r.product], ['What changed', (r) => r.note], ['Updated', (r) => d(r.updatedAt)]], a: [{ label: 'Download', run: async (r) => window.open((await api(`/orders/download/${r._id}`)).url) }] },
  'buyer/wishlist': { e: '/wishlist', c: [['Product', (r) => r.name], ['Category', (r) => r.category], ['Price', (r) => '$' + (r.discountPrice ?? r.price)]], a: [{ label: 'View', run: go((r) => `/products/${r._id}`) }, { label: 'Remove', run: (r) => patch(`/wishlist/${r._id}`, null, 'DELETE') }] },
  'buyer/reviews': { e: '/reviews/mine', c: [['Product', (r) => r.productName], ['Rating', (r) => r.rating], ['Comment', (r) => r.comment]], a: [{ label: 'Edit', run: (r) => { const comment = prompt('Comment', r.comment), rating = +prompt('Rating 1-5', r.rating); if (!comment || !(rating >= 1 && rating <= 5)) throw new Error(''); return patch(`/reviews/${r._id}`, { comment, rating }, 'PUT'); } }, { label: 'Delete', run: (r) => patch(`/reviews/${r._id}`, null, 'DELETE') }] },
  'seller/products': { e: '/seller/products', c: [['Name', (r) => r.name], ['Category', (r) => r.category], ['Price', (r) => '$' + r.price], ['Sales', (r) => r.totalSales], ['Rating', (r) => r.avgRating], ['Status', (r) => r.status + (r.rejectionReason ? ` (${r.rejectionReason})` : '')], ['Created', (r) => d(r.createdAt)]], a: [{ label: 'View', run: go((r) => `/dashboard/seller/products/view/${r._id}`) }, { label: 'Edit', run: go((r) => `/dashboard/seller/products/edit/${r._id}`) }, { label: 'Archive', run: (r) => patch(`/seller/products/${r._id}`, null, 'DELETE') }] },
  'seller/sales': { e: '/seller/sales', c: [['Order', (r) => String(r.orderId).slice(-8)], ['Product', (r) => r.product], ['Date', (r) => d(r.date)], ['Qty', (r) => r.qty], ['Gross', (r) => r.gross], ['Commission', (r) => r.commission.toFixed(2)], ['Net', (r) => r.net.toFixed(2)]] },
  'seller/earnings': { e: '/seller/earnings' },
  'seller/reviews': { f: [{ k: 'rating', ph: 'Any rating', options: [1, 2, 3, 4, 5] }, { k: 'productId', ph: 'Product ID (Enter)' }], e: '/reviews/seller/mine', c: [['Product', (r) => r.productName], ['Reviewer', (r) => r.reviewerName], ['Rating', (r) => r.rating], ['Comment', (r) => r.comment]] },
  'admin/users': { e: '/admin/users', c: [['Name', (r) => r.name], ['Email', (r) => r.email], ['Role', (r) => r.role], ['Status', (r) => r.status || 'active'], ['Joined', (r) => d(r.createdAt)]],
    a: ['admin', 'seller', 'buyer'].map((role) => ({ label: `→ ${role}`, run: (r) => patch(`/admin/users/${r._id}/role`, { role }) })).concat([{ label: 'Details', run: go((r) => `/dashboard/admin/users/view/${r._id}`) }, { label: 'Block', run: (r) => patch(`/admin/users/${r._id}/status`, { status: 'blocked' }) }, { label: 'Unblock', run: (r) => patch(`/admin/users/${r._id}/status`, { status: 'active' }) }]) },
  'admin/sellers': { e: '/admin/sellers', c: [['Name', (r) => r.name], ['Store', (r) => r.sellerApplication.storeName], ['Contact', (r) => r.sellerApplication.contact], ['Website', (r) => r.sellerApplication.website], ['Description', (r) => r.sellerApplication.storeDescription], ['Status', (r) => r.sellerApplication.status]], a: ['approve', 'reject'].map((action) => ({ label: action, run: (r) => patch(`/admin/sellers/${r._id}`, { action }) })) },
  'admin/products': { e: '/admin/products', c: [['Name', (r) => r.name], ['Seller', (r) => r.sellerName], ['Category', (r) => r.category], ['Price', (r) => '$' + r.price], ['Status', (r) => r.status], ['Submitted', (r) => d(r.createdAt)]],
    a: [{ label: 'View', run: go((r) => `/dashboard/admin/products/view/${r._id}`) }, { label: 'Approve', run: (r) => patch(`/admin/products/${r._id}`, { action: 'approve' }) }, { label: 'Reject', run: (r) => patch(`/admin/products/${r._id}`, { action: 'reject', reason: reason('Rejection reason?') }) },
      { label: 'Archive', run: (r) => patch(`/admin/products/${r._id}`, { action: 'archive' }) }, { label: 'Delete', run: (r) => patch(`/admin/products/${r._id}`, null, 'DELETE') }] },
  'admin/verifications': { e: '/admin/verifications', c: [['Name', (r) => r.name], ['Business', (r) => r.verification.businessName], ['ID', (r) => r.verification.idNumber], ['Website', (r) => r.verification.website], ['Status', (r) => r.verification.status]], a: ['approve', 'reject'].map((action) => ({ label: action, run: (r) => patch(`/admin/verifications/${r._id}`, { action }) })) },
  'admin/orders': { f: [{ k: 'q', ph: 'Order ID or buyer email (Enter)' }, { k: 'status', ph: 'Any status', options: ['processing', 'completed', 'cancelled'] }], e: '/admin/orders', a: [{ label: 'View', run: go((r) => `/dashboard/admin/orders/view/${r._id}`) }], c: [['Order', (r) => r._id.slice(-8)], ['Buyer', (r) => r.buyerEmail], ['Products', (r) => r.items.map((i) => i.name).join(', ')], ['Total', (r) => '$' + r.total], ['Status', (r) => r.orderStatus], ['Date', (r) => d(r.createdAt)]] },
  'admin/payments': { f: [{ k: 'q', ph: 'Transaction ID (Enter)' }, { k: 'status', ph: 'Any status', options: ['paid', 'pending', 'failed', 'cancelled'] }], e: '/admin/payments', a: [{ label: 'Validation details', run: go((r) => `/dashboard/admin/orders/view/${r._id}`) }], c: [['Txn', (r) => r.transactionId || '—'], ['Order', (r) => r._id.slice(-8)], ['Buyer', (r) => r.buyerEmail], ['Gateway', (r) => r.gateway], ['Amount', (r) => '$' + r.total], ['Status', (r) => r.paymentStatus], ['Validated', (r) => d(r.validatedAt)]] },
  'admin/reviews': { e: '/reviews', c: [['Reviewer', (r) => r.reviewerName], ['Product', (r) => r.productName], ['Rating', (r) => r.rating], ['Comment', (r) => r.comment], ['Date', (r) => d(r.createdAt)]], a: [{ label: 'Remove', run: (r) => patch(`/admin/reviews/${r._id}`, { reason: reason('Moderation reason?') }, 'DELETE') }] },
};
const Card = ({ t, v }) => <div className="stat rounded-xl border bg-white"><div className="stat-title">{t}</div><div className="stat-value text-2xl">{typeof v === 'number' ? +v.toFixed(2) : v}</div></div>;
const Chart = ({ title, data, x, y }) => <div className="rounded-xl border bg-white p-4"><h3 className="mb-2 font-semibold">{title}</h3><ResponsiveContainer width="100%" height={240}><BarChart data={data}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey={x} /><YAxis /><Tooltip /><Bar dataKey={y} fill="#0d9488" /></BarChart></ResponsiveContainer></div>;
function Overview({ role }) {
  const { data } = useApi(role === 'admin' ? '/admin/stats' : role === 'seller' ? '/seller/stats' : '/seller/buyer-stats'); if (!data) return <Loading />;
  if (role === 'buyer') return <div className="space-y-6"><div className="grid gap-4 sm:grid-cols-4"><Card t="Purchases" v={data.purchases} /><Card t="Total spent" v={data.spent} /><Card t="Downloads" v={data.items} /><Card t="Reviews" v={data.reviews} /></div><div className="grid gap-4 md:grid-cols-2"><div className="rounded-xl border bg-white p-4"><h3 className="mb-2 font-semibold">Recent purchases</h3>{data.recent.map((o) => <p key={o._id} className="text-sm">{d(o.createdAt)} · {o.items.map((i) => i.name).join(', ')} · ${o.total}</p>)}{!data.recent.length && <p className="text-sm text-slate-500">None yet</p>}</div><div className="rounded-xl border bg-white p-4"><h3 className="mb-2 font-semibold">Recently accessed downloads</h3>{data.recentDownloads.map((x, i) => <p key={i} className="text-sm">{d(x.at)} · {x.name}</p>)}{!data.recentDownloads.length && <p className="text-sm text-slate-500">None yet</p>}</div></div></div>;
  if (role === 'seller') { const c = (s) => data.byStatus.find((x) => x._id === s)?.n || 0; return <div className="space-y-6"><div className="grid gap-4 sm:grid-cols-4"><Card t="Approved" v={c('approved')} /><Card t="Pending" v={c('pending')} /><Card t="Rejected" v={c('rejected')} /><Card t="Avg rating" v={data.avgRating} /><Card t="Total products" v={data.byStatus.reduce((a, x) => a + x.n, 0)} /><Card t="Total sales" v={data.monthly.reduce((a, x) => a + x.sales, 0)} /><Card t="Est. earnings" v={data.monthly.reduce((a, x) => a + x.earnings, 0)} /></div><div className="grid gap-4 lg:grid-cols-3"><Chart title="Monthly earnings" data={data.monthly} x="_id" y="earnings" /><Chart title="Monthly sales" data={data.monthly} x="_id" y="sales" /><Chart title="Best sellers" data={data.topProducts} x="name" y="totalSales" /></div><div className="rounded-xl border bg-white p-4"><h3 className="mb-2 font-semibold">Best-selling products</h3>{data.topProducts.map((p, i) => <p key={p._id} className="text-sm">{i + 1}. {p.name} — {p.totalSales} sales</p>)}{!data.topProducts.length && <p className="text-sm text-slate-500">No sales yet</p>}</div></div>; }
  const r = (k) => data.roles.find((x) => x._id === k)?.n || 0;
  return <div className="space-y-6"><div className="grid gap-4 sm:grid-cols-4"><Card t="Users" v={data.users} /><Card t="Sellers" v={r('seller')} /><Card t="Buyers" v={r('buyer')} /><Card t="Products" v={data.products} /><Card t="Pending approvals" v={data.pending} /><Card t="Orders" v={data.orders} /><Card t="Gross revenue" v={data.revenue} /></div>
    <div className="grid gap-4 md:grid-cols-2"><Chart title="Monthly revenue" data={data.monthly} x="_id" y="revenue" /><Chart title="Monthly sales" data={data.monthly} x="_id" y="sales" /><Chart title="User registrations" data={data.registrations} x="_id" y="n" /><Chart title="Categories" data={data.categories} x="_id" y="n" /></div></div>;
}
function SellerEarnings() {
  const { data } = useApi('/admin/earnings'), sum = (k) => (data || []).reduce((a, r) => a + r[k], 0), m = (v) => '$' + v.toFixed(2);
  return <div className="space-y-6">{data && <div className="grid gap-4 sm:grid-cols-4"><Card t="Items sold" v={sum('sales')} /><Card t="Gross sales ($)" v={sum('gross')} /><Card t="Platform commission ($)" v={sum('commission')} /><Card t="Seller earnings ($)" v={sum('net')} /></div>}
    <DataTable endpoint="/admin/earnings" cols={[['Seller', (r) => r.seller], ['Email', (r) => r.email || '—'], ['Items sold', (r) => r.sales], ['Gross', (r) => m(r.gross)], ['Commission (10%)', (r) => m(r.commission)], ['Seller earns', (r) => m(r.net)], ['Last sale', (r) => d(r.lastSale) || '—']]} /></div>;
}
function CouponAdmin() {
  const [f, setF] = useState({ type: 'percent' }), [n, setN] = useState(0), on = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = async (e) => { e.preventDefault(); try { await api('/admin/coupons', { method: 'POST', body: f }); toast.success('Coupon created'); setN(n + 1); } catch (x) { toast.error(x.message); } };
  return <div className="space-y-6"><form onSubmit={submit} className="grid max-w-2xl gap-3 rounded-xl border bg-white p-6 sm:grid-cols-2"><input className="inp" required placeholder="CODE (e.g. SAVE10)" onChange={on('code')} /><select className="inp" onChange={on('type')}><option value="percent">Percent %</option><option value="fixed">Fixed $</option></select><input className="inp" required type="number" placeholder="Discount value" onChange={on('value')} /><input className="inp" required type="number" placeholder="Usage limit" onChange={on('usageLimit')} /><input className="inp" required type="date" onChange={on('expiresAt')} /><button className="btn btn-primary">Create coupon</button></form>
    <DataTable key={n} endpoint="/admin/coupons" cols={[['Code', (r) => r.code], ['Type', (r) => r.type], ['Value', (r) => r.value], ['Used', (r) => `${r.usedCount}/${r.usageLimit}`], ['Expires', (r) => d(r.expiresAt)]]} actions={[{ label: 'Delete', run: (r) => patch(`/admin/coupons/${r.code}`, null, 'DELETE') }]} /></div>;
}
function VerifyForm() {
  const v = useApi('/seller/verification'), [f, setF] = useState({}), on = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = async (e) => { e.preventDefault(); try { await api('/seller/verification', { method: 'POST', body: f }); toast.success('Submitted for verification'); v.reload(); } catch (x) { toast.error(x.message); } };
  return <div className="max-w-xl space-y-4">{v.data && <p className="rounded-lg bg-teal-50 p-3">Status: <b className="uppercase">{v.data.status}</b> {v.data.status === 'approved' && '✔ Verified badge is active'}</p>}
    <form onSubmit={submit} className="grid gap-3 rounded-xl border bg-white p-6"><input className="inp" required placeholder="Business / legal name" onChange={on('businessName')} /><input className="inp" required placeholder="National ID / trade licence number" onChange={on('idNumber')} /><input className="inp" placeholder="Portfolio website" onChange={on('website')} /><button className="btn btn-primary">Submit for verification</button></form></div>;
}
function UserView({ id }) {
  const { data: u, error } = useApi(`/admin/users/${id}`); if (error) return <p className="text-red-600">{error.message}</p>; if (!u) return <Loading />;
  return <div className="max-w-xl space-y-2 rounded-xl border bg-white p-6 text-sm"><Link href="/dashboard/admin/users" className="text-teal-600">← Back</Link><img src={u.image} className="h-16 w-16 rounded-full" alt="" /><h2 className="text-xl font-bold">{u.name}</h2><p>{u.email} · {u.phone || 'no phone'}</p><p>Role: <b>{u.role}</b> · Status: <b>{u.status || 'active'}</b> · Joined {d(u.createdAt)}</p><p>Orders: {u.orders} · Products: {u.products}</p><p>{u.bio}</p></div>;
}
function Earnings() {
  return <div className="space-y-6"><DataTable endpoint="/seller/earnings" /><h2 className="text-lg font-bold">Earnings history (verified paid orders)</h2><DataTable endpoint="/seller/sales" cols={T['seller/sales'].c} /></div>;
}
function SellerReviews() {
  const p = useApi('/seller/products');
  return <DataTable key={p.data?.length ?? -1} endpoint="/reviews/seller/mine" cols={T['seller/reviews'].c} filters={[{ k: 'rating', ph: 'Any rating', options: [1, 2, 3, 4, 5] }, { k: 'productId', ph: 'All products', options: (p.data || []).map((x) => ({ v: x._id, l: x.name })) }]} />;
}
function Purchases() {
  const u = useApi('/orders/updates'), t = T['buyer/purchases'];
  return <div className="space-y-4">{u.data?.length > 0 && <div className="alert alert-info items-start"><div><b>🔔 {u.data.length} purchased product(s) received an update</b>{u.data.map((x) => <p key={x._id} className="text-sm">{x.product}: {x.note} ({d(x.updatedAt)}) <button className="link" onClick={async () => window.open((await api(`/orders/download/${x._id}`)).url)}>Download latest</button></p>)}</div></div>}
    <DataTable endpoint={t.e} cols={t.c} actions={t.a} /></div>;
}
function MyReviews() {
  const orders = useApi('/orders/mine?limit=50'), [f, setF] = useState({ rating: 5 }), [n, setN] = useState(0), t = T['buyer/reviews'];
  const prods = [...new Map((orders.data?.items || []).filter((o) => o.paymentStatus === 'paid').flatMap((o) => o.items).map((i) => [i.productId, i.name])).entries()];
  const submit = async (e) => { e.preventDefault(); try { await api('/reviews', { method: 'POST', body: { productId: f.productId, rating: +f.rating, comment: f.comment } }); toast.success('Review added'); setN(n + 1); } catch (x) { toast.error(x.message); } };
  return <div className="space-y-6"><form onSubmit={submit} className="flex max-w-3xl flex-wrap gap-2 rounded-xl border bg-white p-4"><select required className="inp !w-56" onChange={(e) => setF({ ...f, productId: e.target.value })}><option value="">Select purchased product</option>{prods.map(([id, name]) => <option key={id} value={id}>{name}</option>)}</select>
    <select className="inp !w-24" onChange={(e) => setF({ ...f, rating: e.target.value })}>{[5, 4, 3, 2, 1].map((x) => <option key={x}>{x}</option>)}</select><input required className="inp flex-1" placeholder="Your review" onChange={(e) => setF({ ...f, comment: e.target.value })} /><button className="btn btn-primary">Add review</button></form>
    <DataTable key={n} endpoint={t.e} cols={t.c} actions={t.a} /></div>;
}
function CategoryAdmin() {
  const [name, setName] = useState(''), [n, setN] = useState(0);
  const add = async (e) => { e.preventDefault(); try { await api('/admin/categories', { method: 'POST', body: { name } }); toast.success('Category added'); setN(n + 1); } catch (x) { toast.error(x.message); } };
  return <div className="space-y-6"><form onSubmit={add} className="flex max-w-md gap-2 rounded-xl border bg-white p-4"><input className="inp" required placeholder="New category name" onChange={(e) => setName(e.target.value)} /><button className="btn btn-primary">Add</button></form>
    <DataTable key={n} endpoint="/admin/categories" cols={[['Category', (r) => r.name], ['Type', (r) => r.type], ['Products', (r) => r.products]]} actions={[{ label: 'Delete', run: (r) => patch(`/admin/categories/${encodeURIComponent(r._id)}`, null, 'DELETE') }]} /></div>;
}
function ProductView({ id, role }) {
  const { data, error } = useApi(role === 'admin' ? '/admin/products' : '/seller/products'); if (error) return <p className="text-red-600">{error.message}</p>; if (!data) return <Loading />;
  const p = data.find((x) => x._id === id); if (!p) return <p>Product not found.</p>;
  return <div className="max-w-2xl space-y-2 rounded-xl border bg-white p-6 text-sm"><Link href={`/dashboard/${role}/products`} className="text-teal-600">← Back</Link><img src={p.thumbnail} className="h-40 rounded" alt="" /><h2 className="text-xl font-bold">{p.name}</h2><p>{p.category} · {p.fileType} · {p.fileSize} · ${p.price}</p><p>Status: <b>{p.status}</b> {p.rejectionReason && `— ${p.rejectionReason}`}</p><p>{p.shortDescription}</p><p>{p.description}</p></div>;
}
function ProductForm({ id }) {
  const list = useApi(id ? '/seller/products' : null); if (id && !list.data) return <Loading />;
  return <PForm id={id} init={id ? list.data.find((p) => p._id === id) || {} : {}} />;
}
function PForm({ id, init }) {
  const l = (s) => (s || '').split(',').map((t) => t.trim()).filter(Boolean);
  const [f, setF] = useState({ ...init, tags: (init.tags || []).join(','), previews: init.previews || [] }), [busy, setBusy] = useState(false), cats = useApi('/products/categories'), on = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const upload = async (file) => {
    if (!file) return; const ext = file.name.split('.').pop().toLowerCase();
    if (!['zip', 'rar', 'pdf', 'psd', 'ai', 'fig', 'sketch', 'xd', 'epub', 'pptx', 'svg', 'png', 'jpg'].includes(ext)) return toast.error(`.${ext} files are not allowed`);
    if (file.size > 50 * 1048576) return toast.error('File must be under 50 MB'); setBusy(true);
    try { const { url, key, fileType } = await api('/files/upload-url', { method: 'POST', body: { name: file.name, size: file.size } }); const r = await fetch(url, { method: 'PUT', body: file }); if (!r.ok) throw new Error('Upload failed');
      setF((s) => ({ ...s, fileKey: key, fileType, fileSize: (file.size / 1048576).toFixed(1) + ' MB' })); toast.success('File uploaded privately'); } catch (x) { toast.error(x.message); } setBusy(false);
  };
  const submit = async (e) => { e.preventDefault(); if (!f.fileKey) return toast.error('Upload the product file first');
    try { await api(id ? `/seller/products/${id}` : '/seller/products', { method: id ? 'PUT' : 'POST', body: { ...f, tags: l(f.tags), previews: f.previews || [] } }); toast.success(id ? 'Updated — sent for re-approval' : 'Submitted for approval'); } catch (x) { toast.error(x.message); } };
  const I = (k, ph, type) => <input className="inp" required={k !== 'discountPrice'} type={type} placeholder={ph} value={f[k] ?? ''} onChange={on(k)} />;
  return <form onSubmit={submit} className="grid max-w-2xl gap-3 rounded-xl border bg-white p-6">{I('name', 'Product name')}<select className="inp" required value={f.category ?? ''} onChange={on('category')}><option value="">Select category</option>{cats.data?.map((c) => <option key={c}>{c}</option>)}</select>{I('shortDescription', 'Short description')}<textarea className="inp" required placeholder="Full description" value={f.description ?? ''} onChange={on('description')} /><ImageInput value={f.thumbnail} placeholder="Thumbnail URL or upload" onChange={(u) => setF((s) => ({ ...s, thumbnail: u }))} /><MultiImage value={f.previews} onChange={(v) => setF((s) => ({ ...s, previews: v }))} />
    <label className="text-sm">Product file (zip, pdf, psd, fig… max 50 MB){f.fileKey && <b className="text-emerald-600"> ✓ {f.fileType} · {f.fileSize}</b>}<input type="file" className="inp mt-1" disabled={busy} onChange={(e) => upload(e.target.files[0])} /></label>{I('price', 'Regular price', 'number')}{I('discountPrice', 'Discount price (optional)', 'number')}<input className="inp" placeholder="Tags (comma separated)" value={f.tags} onChange={on('tags')} />{id && <input className="inp" placeholder="What changed? (shown to buyers who purchased)" value={f.updateNote ?? ''} onChange={on('updateNote')} />}<button className="btn btn-primary" disabled={busy}>{busy ? 'Uploading…' : id ? 'Update product' : 'Submit product'}</button></form>;
}
function OrderDetail({ id, admin }) {
  const { data: o, error } = useApi(admin ? `/admin/orders/${id}` : `/orders/mine/${id}`); if (error) return <p className="text-red-600">{error.message}</p>; if (!o) return <Loading />;
  return <div className="max-w-2xl space-y-3 rounded-xl border bg-white p-6 text-sm"><Link href={admin ? '/dashboard/admin/orders' : '/dashboard/buyer/purchases'} className="text-teal-600">← Back</Link><p><b>Order:</b> {o._id}</p><p><b>Date:</b> {d(o.createdAt)}</p><p><b>Payment:</b> {o.paymentStatus} · <b>Status:</b> {o.orderStatus}</p><p><b>Buyer:</b> {o.buyerEmail}</p><p><b>Transaction:</b> {o.transactionId || '—'} · <b>Gateway:</b> {o.gateway || '—'} · <b>Validated:</b> {d(o.validatedAt) || '—'}</p>{o.couponCode && <p><b>Coupon:</b> {o.couponCode} (-${o.couponDiscount})</p>}
    <ul className="list-disc pl-5">{o.items.map((i) => <li key={i.productId}>{i.name} — ${i.price}</li>)}</ul><p>Subtotal ${o.subtotal} · Discount ${o.discount}</p><p className="text-lg font-bold">Total ${o.total}</p></div>;
}
export default function Dashboard() {
  const { role, section } = useParams(), key = (section || []).join('/'), router = useRouter(), { data, isPending } = authClient.useSession(), [open, setOpen] = useState(false);
  if (isPending) return <Loading />;
  if (!data) { router.replace('/login'); return null; }
  if (data.user.role !== role || !NAV[role]) { router.replace('/unauthorized'); return null; }
  const t = T[`${role}/${key}`];
  return (<div className="flex min-h-[80vh]">
    <aside className={`${open ? 'block' : 'hidden'} w-56 shrink-0 border-r bg-white p-4 md:block`}><div className="mb-4 flex items-center gap-2"><img src={data.user.image} className="h-9 w-9 rounded-full" alt="" /><div className="text-sm"><b>{data.user.name}</b><p className="capitalize text-slate-500">{role}</p></div></div>
      <nav className="flex flex-col gap-1 text-sm">{NAV[role].map((s) => <Link key={s} onClick={() => setOpen(false)} href={`/dashboard/${role}/${s}`} className={`rounded px-3 py-2 capitalize ${s === key ? 'bg-teal-600 text-white' : 'hover:bg-slate-100'}`}>{s || 'Overview'}</Link>)}</nav></aside>
    <section className="w-full min-w-0 flex-1 p-6"><div className="mb-6 flex items-center justify-between"><h1 className="text-2xl font-bold capitalize">{role} · {key || 'overview'}</h1><button className="btn btn-primary btn-sm md:hidden" onClick={() => setOpen(!open)}>Menu</button></div>
      {!key ? <Overview role={role} /> : key === 'coupons' ? <CouponAdmin /> : key === 'verification' ? <VerifyForm /> : key.startsWith('users/view/') ? <UserView id={key.split('/')[2]} /> : key.startsWith('orders/view/') ? <OrderDetail id={key.split('/')[2]} admin /> : key === 'earnings' ? (role === 'admin' ? <SellerEarnings /> : <Earnings />) : key === 'purchases' ? <Purchases /> : key === 'reviews' && role === 'buyer' ? <MyReviews /> : key === 'categories' ? <CategoryAdmin /> : key === 'reviews' && role === 'seller' ? <SellerReviews /> : key === 'products/add' || key.startsWith('products/edit/') ? <ProductForm id={key.split('/')[2]} /> : key.startsWith('products/view/') ? <ProductView id={key.split('/')[2]} role={role} /> : key.startsWith('purchases/') ? <OrderDetail id={key.split('/')[1]} /> : key === 'profile' ? <ProfileForm u={data.user} /> : t ? <DataTable endpoint={t.e} cols={t.c} actions={t.a} filters={t.f} /> : <p>Not found</p>}</section></div>);
}
