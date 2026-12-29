'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { signIn, getSession } from 'next-auth/react';
import { Mail, Lock, Eye, EyeOff, AlertCircle, Loader2 } from 'lucide-react';
import { api } from '@/app/lib/api';

export default function LoginClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  // Only same-site paths — never bounce to another origin after login.
  const rawCallback = searchParams.get('callbackUrl') || '';
  const callbackUrl = rawCallback.startsWith('/') && !rawCallback.startsWith('//') ? rawCallback : '';
  const sessionExpired = searchParams.get('expired') === '1';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [resendMessage, setResendMessage] = useState('');

  const needsVerification = /verify your email/i.test(error);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setResendMessage('');
    setIsLoading(true);

    const result = await signIn('credentials', {
      email,
      password,
      redirect: false,
    });

    if (result?.error) {
      setError(result.error || 'Invalid email or password');
      setIsLoading(false);
      return;
    }

    if (result?.ok) {
      if (callbackUrl) {
        router.push(callbackUrl);
      } else {
        const session = await getSession();
        router.push(session?.user?.role === 'admin' ? '/admin' : '/');
      }
    }

    setIsLoading(false);
  };

  const handleResendVerification = async () => {
    setIsResending(true);
    setResendMessage('');
    try {
      const res: any = await api.public.auth.resendVerification(email);
      setResendMessage(res?.message || 'If an account exists for that email, a new link has been sent.');
    } catch (err: any) {
      setResendMessage(err?.message || 'Could not resend the verification email. Please try again.');
    } finally {
      setIsResending(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-fitness-dark via-fitness-secondary to-fitness-dark flex items-center justify-center px-4 py-10 md:py-14">
      {/* Background Pattern */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -right-16 -top-16 h-64 w-64 rotate-45 bg-fitness-primary/10"></div>
        <div className="absolute -bottom-16 -left-16 h-80 w-80 rotate-45 bg-fitness-primary/5"></div>
      </div>

      <div className="relative w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-3">
            <div className="w-24 h-24 bg-[#161616] border border-white/10 flex items-center justify-center p-3">
              <Image src="/images/logo.svg" alt="Marksila 254" width={160} height={130} className="w-full h-auto brightness-0 invert" />
            </div>
            <div className="text-left">
              <span className="text-2xl font-bold text-white">Marksila<span className="text-fitness-primary">254</span></span>
              <p className="text-sm text-gray-400 -mt-1">Fitness Instructor</p>
            </div>
          </Link>
        </div>

        {/* Login Form */}
        <div className="bg-[#161616] border border-white/10 p-8">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-extrabold uppercase italic text-white mb-2">Welcome Back</h1>
            <p className="text-gray-400">Sign in to access your account</p>
          </div>

          {sessionExpired && !error && (
            <div role="status" className="mb-6 p-4 bg-amber-500/10 border border-amber-500/30 text-sm text-amber-400">
              Your session has expired. Please sign in again to continue.
            </div>
          )}

          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30">
              <div className="flex items-center gap-3">
                <AlertCircle size={20} className="text-red-400 shrink-0" />
                <p className="text-sm text-red-400">{error}</p>
              </div>
              {needsVerification && !resendMessage && (
                <button
                  type="button"
                  onClick={handleResendVerification}
                  disabled={isResending}
                  className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-fitness-primary hover:underline disabled:opacity-60"
                >
                  {isResending ? (
                    <>
                      <Loader2 size={14} className="animate-spin" />
                      Sending…
                    </>
                  ) : (
                    'Resend verification email'
                  )}
                </button>
              )}
              {resendMessage && <p className="mt-3 text-sm text-gray-300">{resendMessage}</p>}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
              <div className="relative">
                <Mail size={20} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="form-input !pl-12 !pr-4"
                  placeholder="admin@marksila254.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Password</label>
              <div className="relative">
                <Lock size={20} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="form-input !pl-12 !pr-12"
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-300"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 border-gray-500 bg-[#0E0E0E] text-fitness-primary focus:ring-fitness-primary" />
                <span className="text-sm text-gray-400">Remember me</span>
              </label>
              <Link href="/forgot-password" className="text-sm text-fitness-primary hover:underline">
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full btn-primary py-4 flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Signing in...
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-400">
              Don't have an account?{' '}
              <Link
                href={callbackUrl ? `/register?callbackUrl=${encodeURIComponent(callbackUrl)}` : '/register'}
                className="text-fitness-primary font-medium hover:underline"
              >
                Create one
              </Link>
            </p>
          </div>

        </div>

        {/* Back to Home */}
        <div className="text-center mt-6">
          <Link href="/" className="text-sm text-gray-400 hover:text-white transition-colors">
            ← Back to Website
          </Link>
        </div>
      </div>
    </div>
  );
}

