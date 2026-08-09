'use client';

import React, { useState, useEffect } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { ShieldCheck, Users, Sprout, Package, ShoppingBag, Check, X, LayoutDashboard, Globe } from 'lucide-react';
import { formatPrice } from '@/lib/utils';

export default function AdminDashboardPage() {
  const [farmers, setFarmers] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    setLoading(true);
    try {
      const [farmRes, prodRes, ordRes, catRes] = await Promise.all([
        fetch('/api/farmers').then((r) => r.json()),
        fetch('/api/products').then((r) => r.json()),
        fetch('/api/orders').then((r) => r.json()),
        fetch('/api/categories').then((r) => r.json()),
      ]);

      if (farmRes.farmers) setFarmers(farmRes.farmers);
      if (prodRes.products) setProducts(prodRes.products);
      if (ordRes.orders) setOrders(ordRes.orders);
      if (catRes.categories) setCategories(catRes.categories);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleApproveFarmer = async (farmerId: string, action: 'APPROVE' | 'REJECT') => {
    try {
      await fetch(`/api/admin/farmers/${farmerId}/approve`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action }),
      });
      fetchAdminData();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-[#faf7f2]">
        <Header />
        <div className="flex-1 flex items-center justify-center text-farm-600 font-medium">
          Loading admin dashboard...
        </div>
        <Footer />
      </div>
    );
  }

  const totalRevenue = orders.reduce((acc, o) => acc + (o.totalAmount || 0), 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#faf7f2]">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <span className="text-xs font-bold text-harvest-600 uppercase tracking-wider">Platform Governance</span>
            <h1 className="font-display font-bold text-3xl text-farm-950 flex items-center gap-2">
              <ShieldCheck className="w-8 h-8 text-farm-700" /> Platform Admin Portal
            </h1>
          </div>

          <div className="bg-farm-900 text-white px-4 py-2 rounded-full text-xs font-mono flex items-center gap-2">
            <Globe className="w-4 h-4 text-harvest-400" />
            <span>Target Production Domain: <strong>connectfarmer.com</strong></span>
          </div>
        </div>

        {/* Dashboard Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <div className="bg-white p-6 rounded-3xl border border-farm-100 shadow-farm-sm space-y-2">
            <span className="text-xs font-semibold text-farm-500 uppercase">Total Farmers</span>
            <h3 className="font-display font-bold text-3xl text-farm-950">{farmers.length}</h3>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-farm-100 shadow-farm-sm space-y-2">
            <span className="text-xs font-semibold text-farm-500 uppercase">Approved Products</span>
            <h3 className="font-display font-bold text-3xl text-farm-950">{products.length}</h3>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-farm-100 shadow-farm-sm space-y-2">
            <span className="text-xs font-semibold text-farm-500 uppercase">Total Marketplace Orders</span>
            <h3 className="font-display font-bold text-3xl text-farm-950">{orders.length}</h3>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-farm-100 shadow-farm-sm space-y-2">
            <span className="text-xs font-semibold text-farm-500 uppercase">Gross Platform Revenue</span>
            <h3 className="font-display font-bold text-3xl text-harvest-600">{formatPrice(totalRevenue)}</h3>
          </div>
        </div>

        {/* Farmer Approvals Management Table */}
        <div className="bg-white rounded-3xl p-6 border border-farm-100 shadow-farm-sm space-y-4 mb-10">
          <h2 className="font-display font-bold text-xl text-farm-950">Farmer Onboarding & Approval Queue</h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-farm-800">
              <thead className="bg-farm-50 text-farm-900 uppercase font-bold text-[10px] tracking-wider border-b border-farm-100">
                <tr>
                  <th className="py-3 px-4">Farm Name</th>
                  <th className="py-3 px-4">Owner</th>
                  <th className="py-3 px-4">Location</th>
                  <th className="py-3 px-4">Type</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-farm-100">
                {farmers.map((f) => (
                  <tr key={f.id} className="hover:bg-farm-50/50">
                    <td className="py-3 px-4 font-semibold text-farm-950">{f.farmName}</td>
                    <td className="py-3 px-4">{f.user?.fullName || 'Farmer'}</td>
                    <td className="py-3 px-4">{f.district}, {f.locationState}</td>
                    <td className="py-3 px-4 font-medium text-farm-700">{f.farmingType}</td>
                    <td className="py-3 px-4">
                      <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase ${
                        f.status === 'APPROVED' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {f.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 flex items-center gap-2">
                      <button
                        onClick={() => handleApproveFarmer(f.id, 'APPROVE')}
                        className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[11px] font-bold flex items-center gap-1"
                      >
                        <Check className="w-3.5 h-3.5" /> Approve
                      </button>
                      <button
                        onClick={() => handleApproveFarmer(f.id, 'REJECT')}
                        className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-[11px] font-bold flex items-center gap-1"
                      >
                        <X className="w-3.5 h-3.5" /> Reject
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Categories Overview */}
        <div className="bg-white rounded-3xl p-6 border border-farm-100 shadow-farm-sm space-y-4">
          <h2 className="font-display font-bold text-xl text-farm-950">Active Marketplace Categories ({categories.length})</h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {categories.map((c) => (
              <div key={c.id} className="p-3 bg-farm-50 rounded-2xl border border-farm-100 flex items-center gap-2 text-xs font-semibold text-farm-900">
                <span className="text-lg">{c.icon || '🌱'}</span>
                <span>{c.name}</span>
              </div>
            ))}
          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
}
