import AuthGate from '@/components/auth/AuthGate';
import MainLayout from '@/components/layout/MainLayout';

/** Authenticated product shell. UI Lab lives outside this group and stays public. */
export default function PortalLayout({ children }: { children: React.ReactNode }) {
  return <AuthGate><MainLayout>{children}</MainLayout></AuthGate>;
}
