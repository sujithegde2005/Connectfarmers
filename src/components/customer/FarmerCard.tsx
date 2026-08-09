import React from 'react';
import Link from 'next/link';
import { MapPin, Sprout, ShieldCheck, ArrowRight } from 'lucide-react';

interface FarmerCardProps {
  farmer: {
    id: string;
    farmName: string;
    slug: string;
    story: string;
    farmingType: string;
    locationState: string;
    district: string;
    profileImage?: string | null;
    user?: { fullName: string };
    _count?: { products: number };
  };
}

export default function FarmerCard({ farmer }: FarmerCardProps) {
  const profileImage = farmer.profileImage || 'https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?w=600&q=80';

  return (
    <div className="bg-white rounded-3xl p-6 border border-farm-100 shadow-farm-sm hover:shadow-farm-md hover:border-farm-200 transition-all duration-300 flex flex-col justify-between space-y-5">
      
      {/* Header Profile & Name */}
      <div className="flex items-center gap-4">
        <img
          src={profileImage}
          alt={farmer.farmName}
          className="w-16 h-16 rounded-2xl object-cover border-2 border-farm-200 shadow-sm shrink-0"
        />
        <div>
          <h3 className="font-display font-bold text-lg text-farm-950 leading-tight">
            {farmer.farmName}
          </h3>
          <p className="text-xs text-farm-600 font-medium mt-0.5">
            By {farmer.user?.fullName || 'Verified Farmer'}
          </p>
          <div className="flex items-center gap-1 text-xs text-farm-500 mt-1">
            <MapPin className="w-3.5 h-3.5 text-farm-600 shrink-0" />
            <span>{farmer.district}, {farmer.locationState}</span>
          </div>
        </div>
      </div>

      {/* Farming Practices Badge & Story */}
      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-farm-100 text-farm-800 px-3 py-1 rounded-full border border-farm-200">
            <Sprout className="w-3 h-3 text-farm-600" />
            {farmer.farmingType}
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-harvest-100 text-harvest-800 px-3 py-1 rounded-full">
            <ShieldCheck className="w-3 h-3 text-harvest-600" />
            Verified Producer
          </span>
        </div>

        <p className="text-xs text-farm-700 leading-relaxed line-clamp-3">
          "{farmer.story}"
        </p>
      </div>

      {/* Products count & CTA */}
      <div className="pt-4 border-t border-farm-100 flex items-center justify-between">
        <span className="text-xs font-semibold text-farm-600">
          {farmer._count?.products || 5}+ Harvest Items
        </span>

        <Link
          href={`/farmers/${farmer.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-farm-800 hover:text-farm-600 transition-colors group"
        >
          <span>View Farm Profile</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

    </div>
  );
}
