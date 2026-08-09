'use client';

import React, { useState, useEffect } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import FarmerCard from '@/components/customer/FarmerCard';
import Link from 'next/link';
import { Search, MapPin, Sprout, ArrowRight } from 'lucide-react';

export default function FarmersDirectoryPage() {
  const [farmers, setFarmers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedState, setSelectedState] = useState('');

  useEffect(() => {
    fetchFarmers();
  }, [searchQuery, selectedState]);

  const fetchFarmers = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (searchQuery) params.set('q', searchQuery);
      if (selectedState) params.set('state', selectedState);

      const res = await fetch(`/api/farmers?${params.toString()}`);
      const data = await res.json();
      if (data.farmers) setFarmers(data.farmers);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#faf7f2]">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        
        {/* Banner Hero Header */}
        <div className="bg-gradient-to-br from-farm-900 via-farm-800 to-farm-950 text-white rounded-3xl p-8 sm:p-12 mb-12 relative overflow-hidden shadow-farm-lg">
          <div className="max-w-2xl space-y-4 relative z-10">
            <span className="inline-flex items-center gap-2 bg-harvest-500/20 text-harvest-300 border border-harvest-500/40 px-3.5 py-1 rounded-full text-xs font-semibold">
              <Sprout className="w-4 h-4" /> Real Producers, Authentic Farm Stories
            </span>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl leading-tight">
              Meet Our Verified Indian Farmers & Producers
            </h1>
            <p className="text-farm-200 text-sm sm:text-base leading-relaxed">
              Discover local agricultural producers across Karnataka, Kerala, Tamil Nadu, and Maharashtra growing natural crops with passion and integrity.
            </p>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="bg-white p-4 sm:p-6 rounded-3xl border border-farm-100 shadow-farm-sm mb-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="relative w-full md:w-96">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search farmer name, farm, spices, Coorg..."
              className="w-full bg-farm-50 text-farm-900 placeholder-farm-400 pl-10 pr-4 py-2.5 rounded-full border border-farm-200 text-sm focus:outline-none focus:ring-2 focus:ring-farm-600"
            />
            <Search className="w-4 h-4 text-farm-400 absolute left-3.5 top-3.5" />
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="bg-farm-50 border border-farm-200 rounded-full text-xs py-2.5 px-4 text-farm-900 font-medium focus:outline-none focus:ring-2 focus:ring-farm-600"
            >
              <option value="">All Indian States</option>
              <option value="Karnataka">Karnataka</option>
              <option value="Kerala">Kerala</option>
              <option value="Tamil Nadu">Tamil Nadu</option>
              <option value="Maharashtra">Maharashtra</option>
            </select>

            <Link
              href="/farmer-register"
              id="onboard"
              className="px-5 py-2.5 bg-harvest-500 hover:bg-harvest-600 text-farm-950 font-bold rounded-full text-xs transition-colors shrink-0 shadow-sm"
            >
              Sell as a Farmer
            </Link>
          </div>
        </div>

        {/* Farmers Grid */}
        {loading ? (
          <div className="py-20 text-center text-farm-600 font-medium text-sm">
            Loading farmer profiles...
          </div>
        ) : farmers.length === 0 ? (
          <div className="bg-white p-12 rounded-3xl border border-farm-100 text-center text-farm-600 text-sm">
            No farmer profiles match your search criteria.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {farmers.map((farmer) => (
              <FarmerCard key={farmer.id} farmer={farmer} />
            ))}
          </div>
        )}

      </main>

      <Footer />
    </div>
  );
}
