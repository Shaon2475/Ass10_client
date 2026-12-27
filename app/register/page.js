'use client';
import { useState } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import { authClient } from '@/lib/auth-client';
import ImageInput from '@/components/ImageInput';
export default function Register() {
  const [f, setF] = useState({ name: '', email: '', image: '', password: '' }); const on = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    if (!/[A-Z]/.test(f.password) || !/[a-z]/.test(f.password) || f.password.length < 6) return toast.error('Password needs an uppercase, a lowercase letter and 6+ characters');
    const { error } = await authClient.signUp.email(f);
    error ? toast.error(error.message) : (toast.success('Registration successful!'), (location.href = '/dashboard'));
  };
  return (<div className="mx-auto my-16 max-w-md rounded-xl border bg-white p-8"><h1 className="h2">Register</h1>
    <form onSubmit={submit} className="space-y-3"><input className="inp" required placeholder="Name" onChange={on('name')} /><input className="inp" type="email" required placeholder="Email" onChange={on('email')} /><ImageInput placeholder="Profile photo URL or upload (imgbb)" onChange={(u) => setF((s) => ({ ...s, image: u }))} /><input className="inp" type="password" required placeholder="Password" onChange={on('password')} /><button className="btn btn-primary w-full">Create account</button></form>
    <p className="mt-4 text-sm">Already registered? <Link className="text-teal-600" href="/login">Login</Link></p></div>);
}
