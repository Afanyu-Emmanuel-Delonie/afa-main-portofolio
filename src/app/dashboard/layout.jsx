import { redirect } from 'next/navigation';
import { createClient, isSupabaseConfigured } from '../../lib/supabase/server.js';

export const metadata = {
  title: 'Dashboard | Afanyu Emmanuel',
  robots: { index: false, follow: false },
};

export default function DashboardLayout({ children }) {
  return <DashboardAccess>{children}</DashboardAccess>;
}

async function DashboardAccess({ children }) {
  if (!isSupabaseConfigured) {
    return (
      <main className="min-h-dvh bg-[#18181B] px-6 py-20 text-center text-zinc-300">
        Configure the Supabase environment variables and database schema to enable the dashboard.
      </main>
    );
  }

  const supabase = await createClient();
  const { data: claims, error: claimsError } = await supabase.auth.getClaims();
  if (claimsError || !claims?.claims?.sub) redirect('/login');

  const { data: isAdmin, error: adminError } = await supabase.rpc('is_dashboard_admin');
  if (adminError || !isAdmin) redirect('/login?error=unauthorized');

  return children;
}
