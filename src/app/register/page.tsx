'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Sprout, User, Mail, Lock, Phone, ArrowRight } from 'lucide-react';

export default function RegisterPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName, email, phone, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Failed to create customer account');
        setLoading(false);
        return;
      }

      router.push('/products');
      router.refresh();
    } catch {
      setError('An error occurred during registration.');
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
            <h1 className="font-display font-bold text-2xl text-farm-950">Create Customer Account</h1>
            <p className="text-xs text-farm-600">Buy fresh organic produce directly from Indian local farmers</p>
          </div>

          {error && (
            <div className="bg-red-50 text-red-700 text-xs p-3.5 rounded-xl border border-red-200 font-medium text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-farm-900 uppercase tracking-wider">Full Name</label>
              <div className="relative mt-1">
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Ananya Rao"
                  className="w-full bg-farm-50 text-farm-900 placeholder-farm-400 pl-10 pr-4 py-2.5 rounded-xl border border-farm-200 text-sm focus:outline-none focus:ring-2 focus:ring-farm-600"
                  required
                />
                <User className="w-4 h-4 text-farm-400 absolute left-3.5 top-3.5" />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-farm-900 uppercase tracking-wider">Email Address</label>
              <div className="relative mt-1">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ananya@example.com"
                  className="w-full bg-farm-50 text-farm-900 placeholder-farm-400 pl-10 pr-4 py-2.5 rounded-xl border border-farm-200 text-sm focus:outline-none focus:ring-2 focus:ring-farm-600"
                  required
                />
                <Mail className="w-4 h-4 text-farm-400 absolute left-3.5 top-3.5" />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-farm-900 uppercase tracking-wider">Phone Number</label>
              <div className="relative mt-1">
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 9876543210"
                  className="w-full bg-farm-50 text-farm-900 placeholder-farm-400 pl-10 pr-4 py-2.5 rounded-xl border border-farm-200 text-sm focus:outline-none focus:ring-2 focus:ring-farm-600"
                />
                <Phone className="w-4 h-4 text-farm-400 absolute left-3.5 top-3.5" />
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
              {loading ? 'Registering...' : 'Create Account'} <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="pt-4 border-t border-farm-100 text-center text-xs text-farm-600">
            Already registered? <Link href="/login" className="font-bold text-farm-800 hover:underline">Sign In</Link>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
