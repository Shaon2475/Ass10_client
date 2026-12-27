'use client';
import Link from 'next/link';
import { useState } from 'react';
import { authClient } from '@/lib/auth-client';
import { useCart } from '@/lib/cart';
export default function Navbar() {
  const { data } = authClient.useSession(), u = data?.user, cart = useCart(), [open, setOpen] = useState(false);
  const L = (h, t) => <Link href={h} onClick={() => setOpen(false)} className="hover:text-teal-600">{t}</Link>;
  return (
    <header className="sticky top-0 z-40 border-b bg-white/95 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between px-4 py-3 text-sm">
        <Link href="/" className="text-xl font-extrabold text-teal-600">◈ PixelMart</Link>
        <button aria-label="Menu" className="btn btn-ghost btn-sm md:hidden" onClick={() => setOpen(!open)}>{open ? '✕' : '☰'}</button>
        <div className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-3 pt-3 md:flex md:w-auto md:flex-row md:items-center md:gap-5 md:pt-0`}>
          {L('/', 'Home')}{L('/explore', 'Explore Products')}{(u?.role || 'buyer') === 'buyer' && L('/become-a-seller', 'Become a Seller')}{L('/compare', 'Compare')}{L('/cart', `Cart (${cart.items.length})`)}
          {u ? (<>{L(`/dashboard/${u.role || 'buyer'}`, 'Dashboard')}{L('/profile', 'Profile')}<button className="btn btn-primary btn-sm" onClick={() => authClient.signOut().then(() => (location.href = '/'))}>Logout</button></>)
            : (<>{L('/login', 'Login')}<Link className="btn btn-primary btn-sm" href="/register" onClick={() => setOpen(false)}>Register</Link></>)}
        </div>
      </nav>
    </header>
  );
}
