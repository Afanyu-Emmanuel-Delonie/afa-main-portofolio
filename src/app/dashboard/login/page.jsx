'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowLeft, ArrowRight, Eye, EyeOff, LockKeyhole, ShieldCheck } from 'lucide-react';

export default function DashboardLoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    setMessage('Dashboard sign-in is ready for authentication setup.');
  }

  return (
    <main className="relative min-h-dvh overflow-hidden bg-[#101012] text-white selection:bg-[#F59E0B]/30">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-[#F59E0B]/[0.07] blur-[120px]" />
        <div className="absolute -bottom-60 right-[-8rem] h-[36rem] w-[36rem] rounded-full bg-orange-500/[0.05] blur-[140px]" />
        <div className="absolute inset-0 opacity-[0.13] [background-image:linear-gradient(rgba(255,255,255,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.055)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      </div>

      <div className="relative mx-auto grid min-h-dvh w-full max-w-[1440px] items-center gap-12 px-5 py-8 sm:px-8 lg:grid-cols-[1fr_0.9fr] lg:gap-20 lg:px-16 lg:py-12">
        <section className="hidden lg:flex lg:flex-col lg:justify-between lg:self-stretch">
          <Link href="/" className="group inline-flex w-fit items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#F59E0B]/30 bg-[#F59E0B]/10 font-heading text-sm font-bold tracking-tight text-[#F59E0B]">AE</span>
            <span className="text-sm font-semibold tracking-wide text-zinc-200">AFANYU EMMANUEL</span>
          </Link>

          <div className="max-w-xl pb-12">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-3.5 py-2 text-xs font-medium text-zinc-300">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B] shadow-[0_0_12px_#F59E0B]" />
              PRIVATE ADMIN WORKSPACE
            </div>
            <h1 className="font-heading text-5xl font-semibold leading-[1.08] tracking-[-0.045em] text-white xl:text-6xl">
              Your work,<br />
              <span className="bg-gradient-to-r from-[#FBBF24] to-[#F59E0B] bg-clip-text text-transparent">in one place.</span>
            </h1>
            <p className="mt-6 max-w-md text-base leading-7 text-zinc-400">
              Sign in to manage projects, client enquiries, and the details behind the portfolio.
            </p>

            <div className="mt-12 grid max-w-md grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4">
                <LockKeyhole className="mb-7 h-4 w-4 text-[#F59E0B]" />
                <p className="text-sm font-medium text-zinc-200">Private by design</p>
                <p className="mt-1 text-xs leading-5 text-zinc-500">Access reserved for the site owner.</p>
              </div>
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4">
                <ShieldCheck className="mb-7 h-4 w-4 text-[#F59E0B]" />
                <p className="text-sm font-medium text-zinc-200">Secure workspace</p>
                <p className="mt-1 text-xs leading-5 text-zinc-500">Your admin tools, kept separate.</p>
              </div>
            </div>
          </div>

          <p className="text-xs text-zinc-600">© {new Date().getFullYear()} Afanyu Emmanuel</p>
        </section>

        <section className="mx-auto w-full max-w-[440px]">
          <Link href="/" className="mb-10 inline-flex items-center gap-2 text-sm text-zinc-500 transition-colors hover:text-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] lg:hidden">
            <ArrowLeft className="h-4 w-4" /> Back to portfolio
          </Link>

          <div className="rounded-[28px] border border-white/[0.09] bg-[#19191C]/90 p-6 shadow-[0_24px_100px_rgba(0,0,0,0.4)] backdrop-blur-xl sm:p-9">
            <div className="mb-8 flex items-center justify-between">
              <div className="flex items-center gap-3 lg:hidden">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F59E0B]/30 bg-[#F59E0B]/10 font-heading text-sm font-bold text-[#F59E0B]">AE</span>
                <span className="text-xs font-semibold tracking-wide text-zinc-300">AFANYU EMMANUEL</span>
              </div>
              <span className="ml-auto rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-[10px] font-semibold tracking-[0.16em] text-zinc-500">ADMIN ACCESS</span>
            </div>

            <div className="mb-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#F59E0B]">Welcome back</p>
              <h2 className="font-heading text-3xl font-semibold tracking-tight text-white">Sign in to your dashboard</h2>
              <p className="mt-2 text-sm leading-6 text-zinc-500">Enter your account details to continue.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="email" className="mb-2 block text-xs font-medium text-zinc-300">Email address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="username"
                  required
                  placeholder="you@example.com"
                  className="h-12 w-full rounded-xl border border-white/[0.09] bg-[#111113] px-4 text-sm text-white outline-none transition placeholder:text-zinc-700 hover:border-white/15 focus:border-[#F59E0B]/60 focus:ring-4 focus:ring-[#F59E0B]/[0.08]"
                />
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label htmlFor="password" className="text-xs font-medium text-zinc-300">Password</label>
                  <a href="mailto:aemmanueldelonie@gmail.com?subject=Dashboard%20password%20help" className="text-xs text-[#F5B942] transition-colors hover:text-[#FFD477] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]">Forgot password?</a>
                </div>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    placeholder="Enter your password"
                    className="h-12 w-full rounded-xl border border-white/[0.09] bg-[#111113] px-4 pr-12 text-sm text-white outline-none transition placeholder:text-zinc-700 hover:border-white/15 focus:border-[#F59E0B]/60 focus:ring-4 focus:ring-[#F59E0B]/[0.08]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((visible) => !visible)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-zinc-600 transition-colors hover:text-zinc-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F59E0B]"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <label className="flex w-fit cursor-pointer items-center gap-2.5 text-xs text-zinc-500">
                <input type="checkbox" name="remember" className="h-4 w-4 accent-[#F59E0B]" />
                Keep me signed in
              </label>

              <button type="submit" className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#F59E0B] px-5 text-sm font-semibold text-[#17120A] shadow-[0_8px_28px_rgba(245,158,11,0.16)] transition hover:bg-[#FBBF24] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#F59E0B]/30">
                Sign in
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
              <p role="status" aria-live="polite" className="min-h-5 text-center text-xs text-zinc-500">{message}</p>
            </form>

            <div className="mt-2 border-t border-white/[0.07] pt-5 text-center">
              <Link href="/" className="text-xs text-zinc-600 transition-colors hover:text-zinc-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]">Return to the portfolio</Link>
            </div>
          </div>

          <p className="mt-6 text-center text-[11px] leading-5 text-zinc-700">
            This area is intended for the site owner.<br className="sm:hidden" /> Access is monitored and protected.
          </p>
        </section>
      </div>
    </main>
  );
}
