import Link from 'next/link';
export default function Footer() {
  return (
    <footer className="mt-20 bg-slate-900 py-12 text-sm text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 md:grid-cols-3">
        <div><h4 className="text-xl font-bold text-white">◈ PixelMart</h4><p className="mt-2">A marketplace where creators sell templates, UI kits, graphics and more.</p></div>
        <div className="flex flex-col gap-1"><Link href="/">Home</Link><Link href="/explore">Explore</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link><Link href="/privacy">Privacy Policy</Link><Link href="/terms">Terms &amp; Conditions</Link></div>
        <div><p>support@pixelmart.dev · +880 1700-000000</p><div className="mt-2 flex gap-3"><a href="https://x.com" aria-label="X" className="hover:text-white"><svg viewBox="0 0 24 24" className="h-5 w-5 fill-current"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg></a><a href="https://facebook.com">Facebook</a><a href="https://github.com">GitHub</a></div></div>
      </div>
      <p className="mt-8 text-center text-slate-500">© {new Date().getFullYear()} PixelMart. All rights reserved.</p>
    </footer>
  );
}
