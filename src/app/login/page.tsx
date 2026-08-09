'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Sprout, Lock, Mail, ArrowRight } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Invalid login credentials');
        setLoading(false);
        return;
      }

      if (data.user.role === 'ADMIN') {
        router.push('/admin/dashboard');
      } else if (data.user.role === 'FARMER') {
        router.push('/farmer/dashboard');
      } else {
        router.push('/products');
      }
      router.refresh();
    } catch {
      setError('An error occurred during sign in.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#faf7f2]">
      <Header />

      <main className="flex-1 flex items-center justify-center py-16 px-4">
        <div className="bg-white p-8 sm:p-10 rounded-3xl border border-farm-100 shadow-farm-md w-full max-w-md space-y-6">
          
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-farm-800 text-harvest-400 mx-auto flex items-center justify-center shadow-md">
              <Sprout className="w-6 h-6" />
            </div>
            <h1 className="font-display font-bold text-2xl text-farm-950">Welcome Back</h1>
            <p className="text-xs text-farm-600">Sign in to your ConnectFarmer account</p>
          </div>

          {error && (
            <div className="bg-red-50 text-red-700 text-xs p-3.5 rounded-xl border border-red-200 font-medium text-center">
              {error}
            </div>
          )}

          {/* Quick Demo Credentials Box for Testing */}
          <div className="bg-farm-50 p-4 rounded-2xl border border-farm-200 text-xs space-y-1 text-farm-800">
            <p className="font-bold text-farm-950">Dev Test Credentials:</p>
            <p>• <strong>Admin:</strong> admin@connectfarmer.com / AdminPassword123!</p>
            <p>• <strong>Farmer:</strong> ravi.organic@connectfarmer.com / Password123!</p>
            <p>• <strong>Customer:</strong> ananya.rao@example.com / Password123!</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-farm-900 uppercase tracking-wider">Email Address</label>
              <div className="relative mt-1">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full bg-farm-50 text-farm-900 placeholder-farm-400 pl-10 pr-4 py-2.5 rounded-xl border border-farm-200 text-sm focus:outline-none focus:ring-2 focus:ring-farm-600"
                  required
                />
                <Mail className="w-4 h-4 text-farm-400 absolute left-3.5 top-3.5" />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-farm-900 uppercase tracking-wider">Password</label>
              <div className="relative mt-1">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-farm-50 text-farm-900 placeholder-farm-400 pl-10 pr-4 py-2.5 rounded-xl border border-farm-200 text-sm focus:outline-none focus:ring-2 focus:ring-farm-600"
                  required
                />
                <Lock className="w-4 h-4 text-farm-400 absolute left-3.5 top-3.5" />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-farm-800 hover:bg-farm-900 text-white font-bold rounded-full text-sm flex items-center justify-center gap-2 shadow-md transition-all"
            >
              {loading ? 'Signing In...' : 'Sign In'} <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="pt-4 border-t border-farm-100 text-center text-xs text-farm-600 space-y-2">
            <p>Don't have a customer account? <Link href="/register" className="font-bold text-farm-800 hover:underline">Register Customer</Link></p>
            <p>Are you a producer? <Link href="/farmer-register" className="font-bold text-harvest-700 hover:underline">Register Farm Account</Link></p>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
