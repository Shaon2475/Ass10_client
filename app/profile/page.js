'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { authClient } from '@/lib/auth-client';
import { Loading } from '@/lib/api';
import ProfileForm from '@/components/ProfileForm';
export default function Profile() {
  const { data, isPending } = authClient.useSession(), r = useRouter();
  useEffect(() => { if (!isPending && !data) r.replace('/login?next=/profile'); }, [data, isPending]);
  if (!data) return <Loading />;
  return <div className="mx-auto max-w-xl px-4 py-10"><h1 className="h2">My Profile</h1><ProfileForm u={data.user} /></div>;
}
