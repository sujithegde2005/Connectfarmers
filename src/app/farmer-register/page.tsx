'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Sprout, User, Mail, Lock, Phone, MapPin, Building, FileText, ArrowRight } from 'lucide-react';

export default function FarmerRegisterPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    farmName: '',
    story: '',
    farmingPractices: '',
    farmingType: 'Organic',
    locationState: 'Karnataka',
    district: '',
    village: '',
    fullAddress: '',
    pincode: '',
    bankAccountNo: '',
    bankIfsc: '',
    bankName: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/farmer-register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Failed to complete farmer registration');
        setLoading(false);
        return;
      }

      router.push('/farmer/dashboard');
      router.refresh();
    } catch {
      setError('An error occurred during farmer registration.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#faf7f2]">
      <Header />

      <main className="flex-1 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-farm-100 shadow-farm-md space-y-8">
          
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-harvest-500 text-farm-950 mx-auto flex items-center justify-center shadow-md font-bold">
              <Sprout className="w-8 h-8" />
            </div>
            <h1 className="font-display font-bold text-3xl text-farm-950">Farmer & Producer Registration</h1>
            <p className="text-xs text-farm-600 max-w-md mx-auto">
              Join ConnectFarmer to showcase your farm, set your own prices, and deliver directly to customers nationwide.
            </p>
          </div>

          {error && (
            <div className="bg-red-50 text-red-700 text-xs p-4 rounded-2xl border border-red-200 font-medium text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Section 1: Account Information */}
            <div className="space-y-4 pt-2">
              <h3 className="font-display font-bold text-base text-farm-950 border-b border-farm-100 pb-2">
                1. Personal Account Details
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-farm-900 uppercase">Full Name</label>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="Ravi Kumar"
                    className="w-full mt-1 bg-farm-50 border border-farm-200 rounded-xl px-4 py-2.5 text-sm text-farm-900 focus:ring-2 focus:ring-farm-600"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-farm-900 uppercase">Email Address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="ravi.farm@example.com"
                    className="w-full mt-1 bg-farm-50 border border-farm-200 rounded-xl px-4 py-2.5 text-sm text-farm-900 focus:ring-2 focus:ring-farm-600"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-farm-900 uppercase">Phone Number</label>
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 9876543210"
                    className="w-full mt-1 bg-farm-50 border border-farm-200 rounded-xl px-4 py-2.5 text-sm text-farm-900 focus:ring-2 focus:ring-farm-600"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-farm-900 uppercase">Password</label>
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    placeholder="••••••••"
                    className="w-full mt-1 bg-farm-50 border border-farm-200 rounded-xl px-4 py-2.5 text-sm text-farm-900 focus:ring-2 focus:ring-farm-600"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Farm Information */}
            <div className="space-y-4 pt-4 border-t border-farm-100">
              <h3 className="font-display font-bold text-base text-farm-950 border-b border-farm-100 pb-2">
                2. Farm & Production Information
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-farm-900 uppercase">Farm / Business Name</label>
                  <input
                    type="text"
                    value={formData.farmName}
                    onChange={(e) => setFormData({ ...formData, farmName: e.target.value })}
                    placeholder="Ravi Organic Farm"
                    className="w-full mt-1 bg-farm-50 border border-farm-200 rounded-xl px-4 py-2.5 text-sm text-farm-900 focus:ring-2 focus:ring-farm-600"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-farm-900 uppercase">State</label>
                  <select
                    value={formData.locationState}
                    onChange={(e) => setFormData({ ...formData, locationState: e.target.value })}
                    className="w-full mt-1 bg-farm-50 border border-farm-200 rounded-xl px-4 py-2.5 text-sm text-farm-900 focus:ring-2 focus:ring-farm-600"
                  >
                    <option value="Karnataka">Karnataka</option>
                    <option value="Kerala">Kerala</option>
                    <option value="Tamil Nadu">Tamil Nadu</option>
                    <option value="Maharashtra">Maharashtra</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-farm-900 uppercase">District</label>
                  <input
                    type="text"
                    value={formData.district}
                    onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                    placeholder="Coorg / Wayanad / Erode"
                    className="w-full mt-1 bg-farm-50 border border-farm-200 rounded-xl px-4 py-2.5 text-sm text-farm-900 focus:ring-2 focus:ring-farm-600"
                    required
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-farm-900 uppercase">Full Farm Address</label>
                  <input
                    type="text"
                    value={formData.fullAddress}
                    onChange={(e) => setFormData({ ...formData, fullAddress: e.target.value })}
                    placeholder="Post Box 12, Abbey Falls Road, Madikeri"
                    className="w-full mt-1 bg-farm-50 border border-farm-200 rounded-xl px-4 py-2.5 text-sm text-farm-900 focus:ring-2 focus:ring-farm-600"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-farm-900 uppercase">Pincode</label>
                  <input
                    type="text"
                    value={formData.pincode}
                    onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                    placeholder="571201"
                    className="w-full mt-1 bg-farm-50 border border-farm-200 rounded-xl px-4 py-2.5 text-sm text-farm-900 focus:ring-2 focus:ring-farm-600"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-farm-900 uppercase">Farming Type</label>
                  <select
                    value={formData.farmingType}
                    onChange={(e) => setFormData({ ...formData, farmingType: e.target.value })}
                    className="w-full mt-1 bg-farm-50 border border-farm-200 rounded-xl px-4 py-2.5 text-sm text-farm-900 focus:ring-2 focus:ring-farm-600"
                  >
                    <option value="Organic Certified">Organic Certified</option>
                    <option value="Natural Farming">Natural Farming (ZBNF / SPNF)</option>
                    <option value="Biodynamic">Biodynamic Agriculture</option>
                    <option value="Traditional Heritage">Traditional Heritage</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-farm-900 uppercase">About the Farmer & Story</label>
                  <textarea
                    value={formData.story}
                    onChange={(e) => setFormData({ ...formData, story: e.target.value })}
                    rows={3}
                    placeholder="Tell customers about your farm history, crops, and values..."
                    className="w-full mt-1 bg-farm-50 border border-farm-200 rounded-xl p-3 text-sm text-farm-900 focus:ring-2 focus:ring-farm-600"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-farm-900 uppercase">Farming Practices</label>
                  <textarea
                    value={formData.farmingPractices}
                    onChange={(e) => setFormData({ ...formData, farmingPractices: e.target.value })}
                    rows={2}
                    placeholder="e.g. Jeevamrutha soil enrichment, Zero chemical pesticides, Rainwater harvesting..."
                    className="w-full mt-1 bg-farm-50 border border-farm-200 rounded-xl p-3 text-sm text-farm-900 focus:ring-2 focus:ring-farm-600"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-harvest-500 hover:bg-harvest-600 text-farm-950 font-bold rounded-full text-base shadow-md transition-all flex items-center justify-center gap-2"
            >
              {loading ? 'Submitting Application...' : 'Submit Farmer Registration'} <ArrowRight className="w-5 h-5" />
            </button>

          </form>

        </div>
      </main>

      <Footer />
    </div>
  );
}
