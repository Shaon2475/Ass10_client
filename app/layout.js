import './globals.css';
import { Toaster } from 'sonner';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
export const metadata = { title: 'PixelMart – Digital Product Marketplace' };
export default function Root({ children }) {
  return <html lang="en" data-theme="pixelmart"><body className="bg-slate-50 text-slate-800"><Navbar /><main className="min-h-[70vh]">{children}</main><Footer /><Toaster richColors /></body></html>;
}
