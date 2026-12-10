'use client';

import { useState } from 'react';
import { ArrowRight, Eye, EyeOff, LockKeyhole } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { createClient, isSupabaseConfigured } from '../../lib/supabase/client.js';

export default function LoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage('');
    if (!isSupabaseConfigured) {
      setMessage('Add the Supabase URL and publishable key to continue.');
      return;
    }

    const formData = new FormData(event.currentTarget);
    setLoading(true);
    try {
      const { error } = await createClient().auth.signInWithPassword({
        email: String(formData.get('email') || '').trim(),
        password: String(formData.get('password') || ''),
      });
      if (error) throw error;
      router.replace('/dashboard/projects');
      router.refresh();
    } catch (error) {
      setMessage(error.message || 'Could not sign in. Check your connection and try again.');
      setLoading(false);
    }
  }

  return (
    <section className="relative z-10 mx-auto flex min-h-dvh w-full max-w-[1440px] items-center justify-center px-5 py-10 sm:px-8 lg:px-16">
      <div className="h-fit w-full max-w-[440px] rounded-[26px] border border-white/[0.1] bg-[#18181B]/80 p-6 shadow-[0_24px_100px_rgba(0,0,0,0.38)] backdrop-blur-2xl sm:p-9">
          <div className="mb-8 text-center">
          <h1 className="font-heading text-3xl font-semibold tracking-tight text-center text-white">Sign in</h1>
          <p className="mt-2 text-sm text-zinc-400 text-center">Access your workspace.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="login-email" className="mb-2 block text-sm font-medium text-zinc-300">Email address</label>
            <input
              id="login-email"
              name="email"
              type="email"
              autoComplete="username"
              required
              placeholder="you@example.com"
              className="h-12 w-full rounded-xl border border-white/[0.1] bg-black/25 px-4 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-[#F59E0B]/70 focus:ring-4 focus:ring-[#F59E0B]/10"
            />
          </div>

          <div>
            <label htmlFor="login-password" className="mb-2 block text-sm font-medium text-zinc-300">Password</label>
            <div className="relative">
              <input
                id="login-password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                required
                placeholder="Enter your password"
                className="h-12 w-full rounded-xl border border-white/[0.1] bg-black/25 px-4 pr-12 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-[#F59E0B]/70 focus:ring-4 focus:ring-[#F59E0B]/10"
              />
              <button
                type="button"
                onClick={() => setShowPassword((visible) => !visible)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-zinc-500 transition-colors hover:text-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F59E0B]"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div className="pt-1 text-right">
            <a href="mailto:aemmanueldelonie@gmail.com?subject=Dashboard%20password%20help" className="text-sm text-[#F5B942] transition-colors hover:text-[#FFD477] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]">
              Forgot password?
            </a>
          </div>

          <button type="submit" disabled={loading} className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#F59E0B] px-5 text-sm font-semibold text-[#17120A] shadow-[0_8px_28px_rgba(245,158,11,0.16)] transition hover:bg-[#FBBF24] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#F59E0B]/30 disabled:cursor-wait disabled:opacity-70">
            {loading ? 'Signing in…' : 'Sign in'}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>
          <p role="status" aria-live="polite" className="min-h-5 text-center text-xs text-zinc-500">{message}</p>
        </form>
      </div>
    </section>
  );
}
