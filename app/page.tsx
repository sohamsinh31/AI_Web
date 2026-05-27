"use client"
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getAuthUser, isAdminUser } from '@/app/Utils/auth';

export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    const user = getAuthUser();
    router.replace(user ? (isAdminUser(user) ? '/admin/panel' : '/chat') : '/login');
  }, [router]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-sm text-slate-200">
      Checking your session...
    </div>
  );
}
