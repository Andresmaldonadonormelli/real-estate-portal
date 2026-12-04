'use client';

import { usePathname } from 'next/navigation';
import AuthGate from '@/components/auth/AuthGate';
import MainLayout from '@/components/layout/MainLayout';

/** Portal chrome and auth wrap every route except the public UI Lab. */
export default function AppProviders({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname === '/ui-lab' || pathname.startsWith('/ui-lab/')) return <>{children}</>;
  return <AuthGate><MainLayout>{children}</MainLayout></AuthGate>;
}
