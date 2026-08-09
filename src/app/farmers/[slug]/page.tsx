'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ProductCard from '@/components/customer/ProductCard';
import { MapPin, Sprout, ShieldCheck, Calendar, ArrowLeft, Award } from 'lucide-react';
import { formatDate } from '@/lib/utils';

export default function FarmerProfilePage() {
  const params = useParams();
  const slug = params.slug as string;

  const [farmer, setFarmer] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) fetchFarmerProfile();
  }, [slug]);

  const fetchFarmerProfile = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/farmers/${slug}`);
      const data = await res.json();
      if (data.farmer) setFarmer(data.farmer);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-[#faf7f2]">
        <Header />
        <div className="flex-1 flex items-center justify-center text-farm-600 font-medium">
          Loading farmer profile...
        </div>
        <Footer />
      </div>
    );
  }

  if (!farmer) {
    return (
      <div className="min-h-screen flex flex-col bg-[#faf7f2]">
        <Header />
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-4">
          <h2 className="font-display font-bold text-2xl text-farm-950">Farmer Profile Not Found</h2>
          <p className="text-sm text-farm-600">The farmer profile page requested does not exist.</p>
        </div>
        <Footer />
      </div>
    );
  }

  const profileImage = farmer.profileImage || 'https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?w=600&q=80';

  return (
    <div className="min-h-screen flex flex-col bg-[#faf7f2]">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        
        {/* Profile Hero Header Card */}
        <div className="bg-white rounded-3xl p-8 border border-farm-100 shadow-farm-sm mb-12">
          <div className="flex flex-col md:flex-row items-start gap-8">
            <img
              src={profileImage}
              alt={farmer.farmName}
              className="w-32 h-32 rounded-3xl object-cover border-4 border-farm-100 shadow-md shrink-0"
            />

            <div className="space-y-4 flex-1">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold bg-farm-100 text-farm-800 px-3 py-1 rounded-full border border-farm-200">
                    <Sprout className="w-3.5 h-3.5 text-farm-600" />
                    {farmer.farmingType}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold bg-harvest-100 text-harvest-800 px-3 py-1 rounded-full">
                    <ShieldCheck className="w-3.5 h-3.5 text-harvest-600" />
                    Verified Farmer
                  </span>
                </div>

                <h1 className="font-display font-bold text-3xl sm:text-4xl text-farm-950">
                  {farmer.farmName}
                </h1>
                <p className="text-sm font-semibold text-farm-600 mt-1">
                  Owner: {farmer.user?.fullName}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-6 text-xs text-farm-600 font-medium">
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-farm-600" />
                  <span>{farmer.fullAddress}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-farm-600" />
                  <span>Joined ConnectFarmer: {formatDate(farmer.joinedAt)}</span>
                </div>
              </div>

              {/* Story */}
              <div className="pt-4 border-t border-farm-100 space-y-2">
                <h3 className="font-display font-bold text-base text-farm-950">About The Farm</h3>
                <p className="text-sm text-farm-700 leading-relaxed">
                  {farmer.story}
                </p>
              </div>

              {/* Farming Practices */}
              <div className="pt-2 space-y-1">
                <h4 className="text-xs font-bold text-farm-900 uppercase tracking-wider">Farming Practices</h4>
                <p className="text-xs text-farm-700 leading-relaxed font-medium">
                  {farmer.farmingPractices}
                </p>
              </div>

            </div>
          </div>
        </div>

        {/* Farm Photo Gallery */}
        {farmer.farmImages && farmer.farmImages.length > 0 && (
          <div className="mb-12 space-y-4">
            <h3 className="font-display font-bold text-xl text-farm-950">Farm Photography</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {farmer.farmImages.map((imgUrl: string, idx: number) => (
                <div key={idx} className="aspect-video bg-farm-100 rounded-2xl overflow-hidden border border-farm-200 shadow-sm">
                  <img src={imgUrl} alt={`Farm Photo ${idx + 1}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Farmer's Available Products Catalog */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-2xl text-farm-950">
              Harvest Products from {farmer.farmName}
            </h2>
            <span className="text-xs font-semibold text-farm-600">
              {farmer.products?.length || 0} Listed Items
            </span>
          </div>

          {farmer.products?.length === 0 ? (
            <div className="bg-white p-8 rounded-3xl border border-farm-100 text-center text-farm-600 text-sm">
              This farmer currently has no active product listings.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {farmer.products.map((prod: any) => (
                <ProductCard
                  key={prod.id}
                  product={{
                    ...prod,
                    farmer: {
                      farmName: farmer.farmName,
                      slug: farmer.slug,
                      locationState: farmer.locationState,
                      district: farmer.district,
                    },
                  }}
                />
              ))}
            </div>
          )}
        </div>

      </main>

      <Footer />
    </div>
  );
}
