'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { authClient } from '@/lib/auth-client';
import { Loading } from '@/lib/api';
export default function Dash() {
  const { data, isPending } = authClient.useSession(), r = useRouter();
  useEffect(() => { if (!isPending) r.replace(data ? `/dashboard/${data.user.role || 'buyer'}` : '/login'); }, [data, isPending]);
  return <Loading />;
}
