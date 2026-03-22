'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Image from 'next/image';
import Link from 'next/link';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const supabase = createClient();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message);
    } else {
      router.push('/templates');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#030712] p-4 font-sans">
      {/* Background Orbs */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-[#4dbdb8]/10 dark:bg-[#4dbdb8]/10 blur-[120px] dark:blur-[150px] pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-[#153d62]/10 dark:bg-[#153d62]/20 blur-[120px] dark:blur-[150px] pointer-events-none" />

      <div className="max-w-md w-full bg-white dark:bg-white/[0.02] backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-slate-200 dark:border-white/10 relative z-10">
        <div className="p-8 sm:p-12">
          <div className="flex justify-center mb-8">
            <Image src="/elevate.png" alt="Elevate Logo" width={100} height={100} className=" shadow-lg shadow-[#4dbdb8]/20" />
          </div>
          <h2 className="text-3xl font-black tracking-tight text-center text-slate-900 dark:text-white mb-2">
            Welcome Back
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-center mb-10 text-sm">
            Sign in to access your CV architectures
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                Email Address
              </label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-slate-50 dark:bg-white/[0.03] border-slate-200 dark:border-white/10 focus:border-[#4dbdb8] focus:ring-[#4dbdb8] rounded-xl h-12"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                Password
              </label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-slate-50 dark:bg-white/[0.03] border-slate-200 dark:border-white/10 focus:border-[#4dbdb8] focus:ring-[#4dbdb8] rounded-xl h-12"
                placeholder="••••••••"
              />
            </div>

            {error && (
              <div className="p-4 bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 text-sm rounded-xl border border-red-200 dark:border-red-500/20 font-medium text-center">
                {error}
              </div>
            )}

            <div className="pt-4">
              <Button 
                type="submit" 
                className="w-full bg-[#4dbdb8] hover:bg-[#153d62] text-white h-12 rounded-xl text-base font-bold shadow-lg shadow-[#4dbdb8]/20 transition-all hover:scale-[1.02] active:scale-95 cursor-pointer"
                disabled={loading}
              >
                {loading ? 'Processing...' : 'Sign In'}
              </Button>
            </div>
          </form>

          <div className="mt-8 pt-6 border-t border-slate-100 dark:border-white/10 text-center flex flex-col gap-4">
            <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
              Don't have an account?{' '}
              <Link href="/signup" className="text-[#4dbdb8] hover:text-[#153d62] font-bold transition-colors">
                Sign Up
              </Link>
            </p>
            <Link href="/" className="text-sm font-medium text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300 transition-colors">
              &larr; Return to Dashboard
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
